import React from 'react';
import './Hero.css';

const Hero = () => {
  const serviceTags = [
    { label: '💍 Wedding & Muhurtham', link: '#services' },
    { label: '✨ Reception & Sangeet', link: '#services' },
    { label: '📸 Modelling & Fashion', link: '#services' },
    { label: '👂 Ear Piercing (Kadhu Kuthu)', link: '#services' },
    { label: '👶 Baby & Newborn Shoot', link: '#services' },
    { label: '🎉 Puberty & All Events', link: '#services' },
    { label: '🎬 4K Cinematography & Drone', link: '#services' },
  ];

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-overlay"></div>
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-sparkle">✨</span>
            <span>Premier Photography & Cinematography Studio</span>
          </div>

          <h1 className="hero-title">
            Capturing Sacred Rituals, <br />
            <span className="gold-text">Fashion Frames</span> & Grand Celebrations
          </h1>

          <p className="hero-lead">
            Whether it is an auspicious <strong>Ear Piercing Ceremony (Kadhu Kuthu)</strong>, an intimate <strong>Baby Shoot</strong>, a high-fashion <strong>Modelling Portfolio</strong>, or a royal <strong>Wedding & Reception</strong> — WAAS Photography crafts every split second into cinematic art.
          </p>

          <div className="hero-tags-ticker">
            {serviceTags.map((tag, i) => (
              <a key={i} href={tag.link} className="hero-tag-pill">
                {tag.label}
              </a>
            ))}
          </div>

          <div className="hero-cta-group">
            <a href="#services" className="btn-primary">
              Explore All Works
            </a>
            <a
              href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20would%20like%20to%20get%20a%20quote%20for%20my%20event!"
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>Instant WhatsApp Quote</span>
            </a>
            <a href="#estimator" className="btn-secondary">
              Calculate Package Price
            </a>
          </div>

          <div className="hero-stats-bar">
            <div className="hero-stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Events & Shoots</span>
            </div>
            <div className="stat-divider"></div>
            <div className="hero-stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years of Artistry</span>
            </div>
            <div className="stat-divider"></div>
            <div className="hero-stat-item">
              <span className="stat-number">4.9 ★</span>
              <span className="stat-label">Google Rating</span>
            </div>
            <div className="stat-divider"></div>
            <div className="hero-stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Client Happiness</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#services" className="hero-scroll-prompt" aria-label="Scroll down to services">
        <span className="scroll-text">Discover All Works</span>
        <div className="scroll-arrow">↓</div>
      </a>
    </section>
  );
};

export default Hero;
