import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logoImg from '../assets/images/Waaslogo.png';
import { useSite } from '../context/SiteContext.jsx';
import { studioBookingPhone } from '../data/team';
import { telLink, waLink } from '../lib/siteApi';

const Navbar = () => {
  const { studio, services, portfolio, testimonials } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const phone = studioBookingPhone(studio);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const brand = studio.name || 'Waas Photography';

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#home" className="logo" onClick={closeMobileMenu}>
            <img src={logoImg} alt={`${brand} logo`} className="logo-img" />
            <div className="logo-text">
              <span className="logo-waas">{brand.split(' ')[0]}</span>
              <span className="logo-sub">{brand.split(' ').slice(1).join(' ') || 'Photography'}</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              {services.length ? <li><a href="#services">Services</a></li> : null}
              {portfolio.length ? <li><a href="#portfolio">Portfolio</a></li> : null}
              <li><a href="#contact">Packages</a></li>
              <li><a href="#process">Our Process</a></li>
              {testimonials.length ? <li><a href="#reviews">Reviews</a></li> : null}
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            {phone ? (
              <a
                href={waLink(phone, `Hi ${brand}, I would like to inquire about booking a photoshoot.`)}
                target="_blank"
                rel="noreferrer"
                className="nav-whatsapp-btn"
                aria-label="Chat on WhatsApp"
              >
                <span>Book Date</span>
              </a>
            ) : (
              <a href="#contact" className="nav-whatsapp-btn">Book Date</a>
            )}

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

      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="logo">
            <span className="logo-waas">{brand.split(' ')[0]}</span>
            <span className="logo-sub">{brand.split(' ').slice(1).join(' ') || 'Photography'}</span>
          </div>
          <button type="button" className="mobile-close" onClick={closeMobileMenu} aria-label="Close menu">
            ✕
          </button>
        </div>
        <ul className="mobile-links">
          <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
          {services.length ? <li><a href="#services" onClick={closeMobileMenu}>Services</a></li> : null}
          {portfolio.length ? <li><a href="#portfolio" onClick={closeMobileMenu}>Portfolio</a></li> : null}
          <li><a href="#contact" onClick={closeMobileMenu}>Packages — contact us</a></li>
          <li><a href="#process" onClick={closeMobileMenu}>How We Work</a></li>
          {testimonials.length ? <li><a href="#reviews" onClick={closeMobileMenu}>Reviews</a></li> : null}
          <li><a href="#faq" onClick={closeMobileMenu}>FAQ</a></li>
          <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
        </ul>
        <div className="mobile-drawer-footer">
          {phone ? (
            <>
              <a href={waLink(phone, `Hi ${brand}, I would like to inquire about a photoshoot.`)} className="btn-whatsapp" target="_blank" rel="noreferrer">
                WhatsApp inquiry
              </a>
              <a href={telLink(phone)} className="mobile-phone-link">
                Call {studio.phone || phone}
              </a>
            </>
          ) : null}
        </div>
      </div>
      {mobileMenuOpen ? <div className="mobile-backdrop" onClick={closeMobileMenu} /> : null}
    </>
  );
};

export default Navbar;
