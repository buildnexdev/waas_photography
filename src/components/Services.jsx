import React from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { studioBookingPhone } from '../data/team';
import { apiAsset, waLink } from '../lib/siteApi';
import './Services.css';

const serviceAnchor = (service) =>
  `service-${String(service.id || service.name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')}`;

const Services = () => {
  const { studio, services, website, loading } = useSite();
  const phone = studioBookingPhone(studio);

  if (loading) {
    return (
      <section id="services" className="services-section">
        <div className="container">
          <p className="site-empty">Loading services…</p>
        </div>
      </section>
    );
  }

  if (!services.length) return null;

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{studio.name}</div>
          <h2 className="section-title">
            Our <span className="gold-text">Services</span>
          </h2>
          <p className="section-subtitle">
            {website.historyText || 'Services published from the studio Website content page.'}
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card" id={serviceAnchor(service)}>
              {service.image ? (
                <div className="service-image-box">
                  <img src={apiAsset(service.image)} alt={service.name} className="service-img" loading="lazy" />
                  <div className="service-badge">{service.name}</div>
                  <div className="service-img-overlay"></div>
                </div>
              ) : null}
              <div className="service-content">
                {service.summary ? <span className="service-subtitle">{service.summary}</span> : null}
                <h3 className="service-title">{service.name}</h3>
                {service.description ? <p className="service-description">{service.description}</p> : null}
                <p className="service-description">For packages and pricing, contact WAAS Photography.</p>
                <div className="service-actions">
                  {phone ? (
                    <a
                      href={waLink(phone, `Hi WAAS Photography, I would like to inquire about ${service.name}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="service-btn-inquire"
                    >
                      <span>Ask for package</span>
                      <span className="arrow">→</span>
                    </a>
                  ) : null}
                  <a href="#contact" className="service-btn-price">
                    Contact WAAS
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
