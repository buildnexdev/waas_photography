import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logoImg from '../assets/images/Waaslogo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" className="logo" onClick={closeMobileMenu}>
            <img src={logoImg} alt="WAAS Photography Logo" className="logo-img" />
            <div className="logo-text">
              <span className="logo-waas">WAAS</span>
              <span className="logo-sub">Photography & Events</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#estimator">Estimate Quote</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20photoshoot!"
              target="_blank"
              rel="noreferrer"
              className="nav-whatsapp-btn"
              aria-label="Chat on WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>Book Date</span>
            </a>

            <button
              type="button"
              className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="logo">
            <span className="logo-waas">WAAS</span>
            <span className="logo-sub">Photography & Events</span>
          </div>
          <button
            type="button"
            className="mobile-close"
            onClick={closeMobileMenu}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <ul className="mobile-links">
          <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
          <li><a href="#services" onClick={closeMobileMenu}>Our Services (All Works)</a></li>
          <li><a href="#portfolio" onClick={closeMobileMenu}>Portfolio & Gallery</a></li>
          <li><a href="#estimator" onClick={closeMobileMenu}>Price & Package Estimator</a></li>
          <li><a href="#process" onClick={closeMobileMenu}>How We Work</a></li>
          <li><a href="#reviews" onClick={closeMobileMenu}>Client Reviews</a></li>
          <li><a href="#faq" onClick={closeMobileMenu}>Frequently Asked Questions</a></li>
          <li><a href="#contact" onClick={closeMobileMenu}>Contact Team</a></li>
        </ul>
        <div className="mobile-drawer-footer">
          <a
            href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20photoshoot!"
            className="btn-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Instant Inquiry
          </a>
          <a href="tel:918508236736" className="mobile-phone-link">
            📞 Direct Call: +91 85082 36736
          </a>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="mobile-backdrop" onClick={closeMobileMenu} />
      )}
    </>
  );
};

export default Navbar;
