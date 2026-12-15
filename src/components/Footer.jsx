import React from 'react';
import './Footer.css';
import logoImg from '../assets/images/Waaslogo.png';
import { useSite } from '../context/SiteContext.jsx';
import { BOOKING_PHONE, DOP_PHONE, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/team';
import { telLink, waLink } from '../lib/siteApi';

const Footer = () => {
  const { studio, services } = useSite();
  const brand = studio.name || 'Waas Photography';

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <img src={logoImg} alt={`${brand} logo`} className="footer-logo-img" />
              <div>
                <span className="logo-waas">{brand.split(' ')[0]}</span>
                <span className="logo-sub">{brand.split(' ').slice(1).join(' ') || 'Photography'}</span>
              </div>
            </div>
            {studio.about || studio.tagline ? (
              <p className="footer-bio">{studio.about || studio.tagline}</p>
            ) : null}
            <div className="footer-social-links">
              <a href={studio.instagram || INSTAGRAM_URL} target="_blank" rel="noreferrer" className="social-btn">
                📸 Instagram ({INSTAGRAM_HANDLE})
              </a>
            </div>
          </div>

          <div className="footer-col footer-col-services">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links footer-links-services">
              {services.length
                ? services.map((service) => (
                    <li key={service.id}>
                      <a href={`#service-${String(service.id || service.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`}>{service.name}</a>
                    </li>
                  ))
                : <li><a href="#contact">Enquire</a></li>}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#process">How we work</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Studio</h4>
            <p className="footer-contact-item">
              <strong>Direct phone:</strong> <a href={telLink(BOOKING_PHONE)}>+91 {BOOKING_PHONE}</a>
            </p>
            <p className="footer-contact-item">
              <strong>DOP direct:</strong> <a href={telLink(DOP_PHONE)}>+91 {DOP_PHONE}</a>
            </p>
            <p className="footer-contact-item">
              <strong>WhatsApp:</strong> <a href={waLink(BOOKING_PHONE)} target="_blank" rel="noreferrer">+91 {BOOKING_PHONE}</a>
            </p>
            {studio.email ? (
              <p className="footer-contact-item">
                <strong>Email:</strong> <a href={`mailto:${studio.email}`}>{studio.email}</a>
              </p>
            ) : null}
            {studio.address || studio.city ? (
              <p className="footer-contact-item">
                {[studio.address, studio.city].filter(Boolean).join(', ')}
              </p>
            ) : null}
            {studio.hours ? <p className="footer-contact-item">{studio.hours}</p> : null}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            &copy; {new Date().getFullYear()} {brand}. All rights reserved.
          </div>
          <div className="credits">
            Crafted by <strong>BuildNex</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
