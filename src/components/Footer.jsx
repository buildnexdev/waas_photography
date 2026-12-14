import React from 'react';
import './Footer.css';
import logoImg from '../assets/images/Waaslogo.png';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Top Footer: 4 Columns */}
        <div className="footer-grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <img src={logoImg} alt="WAAS Photography Logo" className="footer-logo-img" />
              <div>
                <span className="logo-waas">WAAS</span>
                <span className="logo-sub">Photography & Events</span>
              </div>
            </div>
            <p className="footer-bio">
              Tamil Nadu’s premier photography and cinematography studio. Transforming weddings, modelling portfolios, sacred ear piercing ceremonies (Kadhu Kuthu), baby milestones, and grand events into timeless cinema.
            </p>
            <div className="footer-social-links">
              <a
                href="https://instagram.com/waas_photography_"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Follow WAAS Photography on Instagram"
              >
                📸 Instagram (@waas_photography_)
              </a>
            </div>
          </div>

          {/* Col 2: Services / Works */}
          <div className="footer-col">
            <h4 className="footer-heading">All Services & Works</h4>
            <ul className="footer-links">
              <li><a href="#wedding">Wedding & Muhurtham Photography</a></li>
              <li><a href="#modelling">Modelling & Fashion Shoot</a></li>
              <li><a href="#ear-piercing">Ear Piercing Ceremony (Kadhu Kuthu)</a></li>
              <li><a href="#baby-shoot">Baby & Newborn Shoots</a></li>
              <li><a href="#reception">Reception & Sangeet Nights</a></li>
              <li><a href="#puberty-traditional">Puberty Ceremony (Manjal Neerattu Vizha)</a></li>
              <li><a href="#all-events">Birthday & All Event Celebrations</a></li>
              <li><a href="#cinematography">4K Drone & Cinematic Films</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#portfolio">Portfolio & Albums</a></li>
              <li><a href="#estimator">Estimate Package Price</a></li>
              <li><a href="#process">How We Work (Process)</a></li>
              <li><a href="#reviews">Client Testimonials</a></li>
              <li><a href="#faq">FAQ & Booking Info</a></li>
              <li><a href="#contact">Contact Team</a></li>
            </ul>
          </div>

          {/* Col 4: Studio Connect & Service Areas */}
          <div className="footer-col">
            <h4 className="footer-heading">Studio Connect</h4>
            <p className="footer-contact-item">
              <strong>Direct Phone:</strong> <a href="tel:918508236736">+91 85082 36736</a>
            </p>
            <p className="footer-contact-item">
              <strong>DOP Direct:</strong> <a href="tel:919500544922">+91 95005 44922</a>
            </p>
            <p className="footer-contact-item">
              <strong>WhatsApp:</strong> <a href="https://wa.me/918508236736" target="_blank" rel="noreferrer">+91 85082 36736</a>
            </p>
            <div className="service-areas-box">
              <span className="service-areas-title">Coverage Locations:</span>
              <p className="service-areas-text">
                Madurai • Chennai • Coimbatore • Trichy • Salem • Erode • Tirunelveli • Dindigul • All Tamil Nadu & Destination Venues Worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="copyright">
            &copy; {new Date().getFullYear()} WAAS Photography & Events. All rights reserved.
          </div>
          <div className="credits">
            Crafted & Engineered for Peak Performance by <strong>BuildNex</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
