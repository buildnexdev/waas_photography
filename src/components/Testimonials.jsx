import React from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { waLink } from '../lib/siteApi';
import './Testimonials.css';

const Testimonials = () => {
  const { studio, testimonials, loading } = useSite();
  const phone = studio.whatsapp || studio.phone;
  const avg =
    testimonials.length > 0
      ? (testimonials.reduce((sum, row) => sum + Number(row.rating || 0), 0) / testimonials.length).toFixed(1)
      : null;

  if (loading) {
    return (
      <section id="reviews" className="testimonials-section">
        <div className="container">
          <p className="site-empty">Loading reviews…</p>
        </div>
      </section>
    );
  }

  if (!testimonials.length) return null;

  return (
    <section id="reviews" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Client voices</div>
          <h2 className="section-title">
            Words from <span className="gold-text">our clients</span>
          </h2>
          <p className="section-subtitle">Reviews published from the studio dashboard.</p>
        </div>

        <div className="reviews-grid">
          {testimonials.map((rev) => (
            <div key={rev.id} className="review-card">
              <div className="review-top">
                <div className="stars">{'★'.repeat(Math.max(1, Number(rev.rating) || 5))}</div>
                <span className="verified-badge">✓ Client</span>
              </div>
              <p className="review-text">“{rev.quote}”</p>
              <div className="review-footer">
                <div className="client-avatar">{rev.name?.charAt(0)}</div>
                <div className="client-meta">
                  <h4 className="client-name">{rev.name}</h4>
                  <span className="client-event">{rev.event_label || studio.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="google-rating-banner">
          <div className="rating-score">
            <span className="big-score">{avg}</span>
            <div className="stars-cluster">
              <span className="stars-gold">★★★★★</span>
              <span className="based-on">Based on {testimonials.length} published review{testimonials.length === 1 ? '' : 's'}</span>
            </div>
          </div>
          {phone ? (
            <a
              href={waLink(phone, `Hi ${studio.name}, I saw your reviews and would like to book a shoot.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Create your memories with us
            </a>
          ) : (
            <a href="#contact" className="btn-primary">
              Create your memories with us
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
