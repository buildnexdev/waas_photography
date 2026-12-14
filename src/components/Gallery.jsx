import React, { useEffect, useMemo, useState } from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { STARTER_VIDEOS } from '../data/websiteDefaults';
import { apiAsset } from '../lib/siteApi';
import './Gallery.css';

const PREVIEW_LIMIT = 8;

const Gallery = () => {
  const { studio, portfolio, loading } = useSite();
  const [activeCategory, setActiveCategory] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const photos = useMemo(
    () =>
      (portfolio || []).map((item) => ({
        ...item,
        kind: 'photo',
        badge: item.category,
      })),
    [portfolio],
  );

  const categories = useMemo(() => {
    const names = [...new Set([...STARTER_VIDEOS, ...photos].map((item) => item.category).filter(Boolean))];
    return [{ id: 'all', label: 'All works' }, ...names.map((name) => ({ id: name, label: name }))];
  }, [photos]);

  const videos = useMemo(() => {
    if (activeCategory === 'all') return STARTER_VIDEOS;
    return STARTER_VIDEOS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const photoItems = useMemo(() => {
    if (activeCategory === 'all') return photos;
    return photos.filter((item) => item.category === activeCategory);
  }, [photos, activeCategory]);

  const displayedPhotos = expanded ? photoItems : photoItems.slice(0, PREVIEW_LIMIT);
  const hasMore = photoItems.length > PREVIEW_LIMIT;

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'auto';
  };

  const openModal = (index) => {
    setActiveModal({ index });
    document.body.style.overflow = 'hidden';
  };

  const step = (dir) => {
    if (!activeModal || !photoItems.length) return;
    const next = (activeModal.index + dir + photoItems.length) % photoItems.length;
    setActiveModal({ index: next });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (!activeModal) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal, photoItems]);

  if (loading) {
    return (
      <section id="portfolio" className="gallery-section">
        <div className="container">
          <p className="site-empty">Loading recent work…</p>
        </div>
      </section>
    );
  }

  const modalItem = activeModal ? photoItems[activeModal.index] : null;

  return (
    <section id="portfolio" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Recent work</div>
          <h2 className="section-title">
            Recent work from <span className="gold-text">{studio.name}</span>
          </h2>
          <p className="section-subtitle">Candid films and reels. Photographs added in Website content appear here too.</p>
          {categories.length > 2 ? (
            <div className="gallery-filter-bar" role="tablist" aria-label="Portfolio filters">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  className={`gallery-filter-pill ${activeCategory === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setExpanded(false);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {videos.length ? (
          <div className="video-grid">
            {videos.map((item) => (
              <figure key={item.id} className="video-tile">
                <div className="video-tile__player">
                  <iframe
                    src={item.previewUrl}
                    title={item.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="gallery-tile-badge">{item.badge}</span>
                  <h4>{item.title}</h4>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {displayedPhotos.length ? (
          <div className="gallery-grid">
            {displayedPhotos.map((item) => (
              <div
                key={item.id}
                className="gallery-tile-card"
                onClick={() => openModal(photoItems.indexOf(item))}
              >
                <img src={apiAsset(item.image_url)} alt={item.title} className="gallery-tile-img" loading="lazy" />
                <div className="gallery-tile-overlay">
                  {item.category ? <span className="gallery-tile-badge">{item.category}</span> : null}
                  <h4 className="gallery-tile-title">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {hasMore && !expanded ? (
          <div className="gallery-load-more">
            <button type="button" className="btn-secondary" onClick={() => setExpanded(true)}>
              View all {photoItems.length} photographs
            </button>
          </div>
        ) : null}
      </div>

      {modalItem ? (
        <div className="lightbox-modal" role="dialog" aria-modal="true">
          <div className="lightbox-backdrop" onClick={closeModal}></div>
          <div className="lightbox-container">
            <button type="button" className="lightbox-close-btn" onClick={closeModal} aria-label="Close">
              ✕
            </button>
            <button type="button" className="lightbox-nav-btn prev" onClick={() => step(-1)} aria-label="Previous">
              ‹
            </button>
            <div className="lightbox-content">
              <img src={apiAsset(modalItem.image_url)} alt={modalItem.title} className="lightbox-img" />
              <div className="lightbox-caption">
                {modalItem.category ? <span className="lightbox-badge">{modalItem.category}</span> : null}
                <h3 className="lightbox-title">{modalItem.title}</h3>
                <span className="lightbox-count">
                  {activeModal.index + 1} / {photoItems.length}
                </span>
              </div>
            </div>
            <button type="button" className="lightbox-nav-btn next" onClick={() => step(1)} aria-label="Next">
              ›
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default Gallery;
