import React, { useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { studioBookingPhone } from '../data/team';
import { apiAsset, waLink } from '../lib/siteApi';
import './Hero.css';

const Hero = () => {
  const { studio, website, services, stats, loading } = useSite();
  const slides = website.slides?.filter((slide) => slide.image || slide.imageUrl) || [];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = setInterval(() => setIdx((n) => (n + 1) % slides.length), 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[idx];
  const title = slide?.title || studio.tagline || studio.name;
  const highlight = slide?.highlightText || '';
  const lead = website.heroSubtitle || slide?.subtitle || studio.about;
  const tags = (slide?.tag ? [slide.tag] : []).concat(services.slice(0, 8).map((s) => s.name));
  const uniqueTags = [...new Set(tags.filter(Boolean))];
  const phone = studioBookingPhone(studio);

  return (
    <section id="home" className="hero-section">
      {slides.map((item, i) => (
        <div
          key={item.id || item.image || i}
          className={`hero-live-bg ${i === idx ? 'is-active' : ''}`}
          aria-hidden={i !== idx}
        >
          <img src={apiAsset(item.image || item.imageUrl)} alt="" />
        </div>
      ))}
      <div className="hero-bg-overlay"></div>
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-sparkle">✨</span>
            <span>{studio.name}</span>
          </div>

          <h1 className="hero-title">
            {title} {highlight ? <span className="gold-text">{highlight}</span> : null}
          </h1>

          {lead ? <p className="hero-lead">{lead}</p> : null}

          {uniqueTags.length ? (
            <div className="hero-tags-ticker">
              {uniqueTags.map((tag) => (
                <a key={tag} href="#services" className="hero-tag-pill">
                  {tag}
                </a>
              ))}
            </div>
          ) : null}

          <div className="hero-cta-group">
            <a href={services.length ? '#services' : '#contact'} className="btn-primary">
              Explore All Works
            </a>
            {phone ? (
              <a
                href={waLink(phone, `Hi WAAS Photography, I would like to get a quote for my event.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <span>Instant WhatsApp Quote</span>
              </a>
            ) : null}
            <a href="#contact" className="btn-secondary">
              Book a date
            </a>
          </div>

          {!loading && (stats.events || stats.customers || stats.photos) ? (
            <div className="hero-stats-bar">
              {stats.events ? (
                <div className="hero-stat-item">
                  <span className="stat-number">{stats.events}+</span>
                  <span className="stat-label">Events</span>
                </div>
              ) : null}
              {stats.customers ? (
                <>
                  {stats.events ? <div className="stat-divider"></div> : null}
                  <div className="hero-stat-item">
                    <span className="stat-number">{stats.customers}+</span>
                    <span className="stat-label">Families</span>
                  </div>
                </>
              ) : null}
              {stats.photos ? (
                <>
                  <div className="stat-divider"></div>
                  <div className="hero-stat-item">
                    <span className="stat-number">{stats.photos}+</span>
                    <span className="stat-label">Photographs</span>
                  </div>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default Hero;
