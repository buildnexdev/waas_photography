import React, { useEffect, useMemo, useRef, useState } from 'react';
import './Gallery.css';

// Import template service images for categories
import modellingDemo from '../assets/images/services/modelling.jpg';
import earPiercingDemo from '../assets/images/services/ear_piercing.jpg';
import babyShootDemo from '../assets/images/services/baby_shoot.jpg';
import gallery1 from '../assets/images/gallery-1.png';
import gallery2 from '../assets/images/gallery-2.png';
import gallery3 from '../assets/images/gallery-3.png';
import gallery4 from '../assets/images/gallery-4.png';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Works' },
  { id: 'wedding', label: 'Weddings & Reception' },
  { id: 'modelling', label: 'Modelling & Fashion' },
  { id: 'ear-piercing', label: 'Ear Piercing (Kadhu Kuthu)' },
  { id: 'baby', label: 'Baby & Kids' },
  { id: 'events', label: 'All Events' },
];

function galleryBasename(filePath) {
  const p = filePath.replace(/\\/g, '/');
  return p.slice(p.lastIndexOf('/') + 1);
}

function isLikelyAlbumCover(filePath) {
  return /^Event\d+\.(jpe?g|png)$/i.test(galleryBasename(filePath));
}

function categoryFromGalleryPath(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  const m = normalized.match(/gallery\/([^/]+)\//i);
  if (!m) return 'wedding';
  const folder = m[1].toLowerCase();

  if (folder === 'event5' || folder === 'solo' || folder === 'modelling') return 'modelling';
  if (folder === 'event4' || folder === 'events') return 'events';
  if (folder === 'event6' || folder.includes('ear') || folder.includes('piercing')) return 'ear-piercing';
  if (folder === 'baby' || folder.includes('kid')) return 'baby';
  return 'wedding';
}

function titleFromPath(path) {
  let base = galleryBasename(path).replace(/\.[^.]+$/, '');
  base = base.replace(/\(\s*\d+\s*[x×]\s*\d+\s*\)/gi, '');
  base = base.replace(/\s*\d+\s*[x×]\s*\d+\s*/gi, ' ');
  base = base.replace(/^\d+\.\s*/, '');
  base = base.replace(/[_-]+/g, ' ');
  base = base.replace(/\s+/g, ' ').trim();
  base = base.replace(/^[\s.]+|[\s.]+$/g, '').trim();
  return base || 'Masterpiece Frame';
}

// Vite dynamic glob imports
const imageModules = import.meta.glob('../assets/gallery/**/*.{jpeg,jpg,png,gif,webp}');

function buildDynamicGalleryItems() {
  const items = [];

  // Seed with curated demo photos so all categories look stunning out of the box
  items.push(
    {
      key: 'modelling-editorial-master',
      kind: 'static',
      src: modellingDemo,
      category: 'modelling',
      title: 'Editorial Fashion Portrait',
      badge: 'Modelling Shoot',
    },
    {
      key: 'ear-piercing-traditional-master',
      kind: 'static',
      src: earPiercingDemo,
      category: 'ear-piercing',
      title: 'Kadhu Kuthu Auspicious Moments',
      badge: 'Ear Piercing Ceremony',
    },
    {
      key: 'baby-newborn-milestone-master',
      kind: 'static',
      src: babyShootDemo,
      category: 'baby',
      title: 'Tender Baby Milestone Portrait',
      badge: 'Baby Shoot',
    },
    {
      key: 'wedding-muhurtham-master',
      kind: 'static',
      src: gallery1,
      category: 'wedding',
      title: 'Royal Muhurtham Couple',
      badge: 'Wedding Photography',
    },
    {
      key: 'reception-stage-master',
      kind: 'static',
      src: gallery3,
      category: 'wedding',
      title: 'Grand Reception Elegance',
      badge: 'Reception Shoot',
    },
    {
      key: 'events-traditional-celebration',
      kind: 'static',
      src: gallery2,
      category: 'events',
      title: 'Traditional Cultural Festivity',
      badge: 'Event Coverage',
    },
    {
      key: 'solo-creative-portrait',
      kind: 'static',
      src: gallery4,
      category: 'modelling',
      title: 'Chiaroscuro Studio Portrait',
      badge: 'Modelling Shoot',
    }
  );

  // Load existing assets from assets/gallery/
  for (const [path, load] of Object.entries(imageModules)) {
    if (isLikelyAlbumCover(path)) continue;
    const category = categoryFromGalleryPath(path);
    items.push({
      key: path,
      kind: 'dynamic',
      load,
      category,
      title: titleFromPath(path),
      badge:
        category === 'ear-piercing'
          ? 'Ear Piercing'
          : category === 'modelling'
          ? 'Modelling & Fashion'
          : category === 'baby'
          ? 'Baby Shoot'
          : category === 'events'
          ? 'All Events'
          : 'Wedding & Reception',
    });
  }

  return items;
}

const allGalleryItems = buildDynamicGalleryItems();

// Helper component for lazy-loaded media
function GalleryItemMedia({ item, onOpenModal }) {
  const [src, setSrc] = useState(item.kind === 'static' ? item.src : null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (item.kind === 'static') return;
    let cancelled = false;

    const loadDynamic = async () => {
      try {
        const mod = await item.load();
        if (!cancelled) setSrc(mod.default);
      } catch (err) {
        console.error('Failed to load image', err);
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      loadDynamic();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            loadDynamic();
          }
        },
        { rootMargin: '300px 0px' }
      );
      if (containerRef.current) observer.observe(containerRef.current);
      return () => {
        cancelled = true;
        observer.disconnect();
      };
    }
  }, [item]);

  return (
    <div
      ref={containerRef}
      className="gallery-tile-card"
      onClick={() => src && onOpenModal(src, item.title, item.badge)}
    >
      {src ? (
        <img
          src={src}
          alt={`${item.title} - WAAS Photography`}
          className="gallery-tile-img"
          loading="lazy"
        />
      ) : (
        <div className="gallery-tile-placeholder" />
      )}
      <div className="gallery-tile-overlay">
        <span className="gallery-tile-badge">{item.badge}</span>
        <h4 className="gallery-tile-title">{item.title}</h4>
        <span className="gallery-tile-zoom-btn">🔍 View Fullscreen</span>
      </div>
    </div>
  );
}

const PREVIEW_LIMIT = 8;

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expanded, setExpanded] = useState(false);

  // Lightbox Modal state
  const [activeModal, setActiveModal] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return allGalleryItems;
    return allGalleryItems.filter((it) => it.category === activeCategory);
  }, [activeCategory]);

  const displayedItems = expanded ? filteredItems : filteredItems.slice(0, PREVIEW_LIMIT);
  const hasMore = filteredItems.length > PREVIEW_LIMIT;

  const openModal = (src, title, badge) => {
    const currentIndex = filteredItems.findIndex(
      (item) => (item.kind === 'static' ? item.src === src : item.title === title)
    );
    setActiveModal({ src, title, badge, index: currentIndex >= 0 ? currentIndex : 0 });
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'auto';
  };

  const nextModal = () => {
    if (!activeModal) return;
    const nextIdx = (activeModal.index + 1) % filteredItems.length;
    const nextItem = filteredItems[nextIdx];
    if (nextItem.kind === 'static') {
      setActiveModal({
        src: nextItem.src,
        title: nextItem.title,
        badge: nextItem.badge,
        index: nextIdx,
      });
    } else {
      nextItem.load().then((m) => {
        setActiveModal({
          src: m.default,
          title: nextItem.title,
          badge: nextItem.badge,
          index: nextIdx,
        });
      });
    }
  };

  const prevModal = () => {
    if (!activeModal) return;
    const prevIdx = (activeModal.index - 1 + filteredItems.length) % filteredItems.length;
    const prevItem = filteredItems[prevIdx];
    if (prevItem.kind === 'static') {
      setActiveModal({
        src: prevItem.src,
        title: prevItem.title,
        badge: prevItem.badge,
        index: prevIdx,
      });
    } else {
      prevItem.load().then((m) => {
        setActiveModal({
          src: m.default,
          title: prevItem.title,
          badge: prevItem.badge,
          index: prevIdx,
        });
      });
    }
  };

  // Keyboard controls for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeModal) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextModal();
      if (e.key === 'ArrowLeft') prevModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  return (
    <section id="portfolio" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Interactive Portfolio & Albums</div>
          <h2 className="section-title">
            Moments Frozen In <span className="gold-text">Perfection</span>
          </h2>
          <p className="section-subtitle">
            Explore our curated showcase spanning royal weddings, emotional Kadhu Kuthu rituals, intimate baby milestones, high-fashion modelling shoots, and grand event galas.
          </p>

          <div className="gallery-filter-bar" role="tablist" aria-label="Portfolio filters">
            {CATEGORY_TABS.map((tab) => (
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
        </div>

        <div className="gallery-grid">
          {displayedItems.map((item) => (
            <GalleryItemMedia key={item.key} item={item} onOpenModal={openModal} />
          ))}
        </div>

        {hasMore && !expanded && (
          <div className="gallery-load-more">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setExpanded(true)}
            >
              View All {filteredItems.length} Photographs &darr;
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Fullscreen Modal */}
      {activeModal && (
        <div className="lightbox-modal" role="dialog" aria-modal="true">
          <div className="lightbox-backdrop" onClick={closeModal}></div>
          <div className="lightbox-container">
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={closeModal}
              aria-label="Close fullscreen view"
            >
              ✕
            </button>
            <button
              type="button"
              className="lightbox-nav-btn prev"
              onClick={prevModal}
              aria-label="Previous photograph"
            >
              ‹
            </button>
            <div className="lightbox-content">
              <img
                src={activeModal.src}
                alt={activeModal.title}
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                <span className="lightbox-badge">{activeModal.badge}</span>
                <h3 className="lightbox-title">{activeModal.title}</h3>
                <span className="lightbox-count">
                  {activeModal.index + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="lightbox-nav-btn next"
              onClick={nextModal}
              aria-label="Next photograph"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
