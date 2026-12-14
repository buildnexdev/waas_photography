import React, { useState, useEffect } from 'react';
import './FloatingCTA.css';
import { useSite } from '../context/SiteContext.jsx';
import { studioBookingPhone } from '../data/team';
import { telLink, waLink } from '../lib/siteApi';

const FloatingCTA = () => {
  const { studio } = useSite();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const phone = studioBookingPhone(studio);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="floating-actions-container">
      {showScrollTop ? (
        <button type="button" className="scroll-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll back to top">
          ↑
        </button>
      ) : null}
      {phone ? (
        <>
          <a href={telLink(phone)} className="floating-action-btn floating-call" aria-label={`Call ${studio.name}`}>
            <span className="floating-icon">📞</span>
            <span className="floating-label">Call Now</span>
          </a>
          <a
            href={waLink(phone, `Hi ${studio.name}! I would like to check availability and pricing.`)}
            target="_blank"
            rel="noreferrer"
            className="floating-action-btn floating-whatsapp"
            aria-label={`Chat with ${studio.name} on WhatsApp`}
          >
            <span className="floating-label">WhatsApp</span>
          </a>
        </>
      ) : null}
    </div>
  );
};

export default FloatingCTA;
