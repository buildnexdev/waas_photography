import React, { useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext.jsx';
import { formatInr, packageFeatures, waLink } from '../lib/siteApi';
import './Estimator.css';

const Estimator = () => {
  const { studio, packages, loading } = useSite();
  const [selectedId, setSelectedId] = useState(null);
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (!selectedId && packages[0]) setSelectedId(packages[0].id);
  }, [packages, selectedId]);

  if (loading) {
    return (
      <section id="estimator" className="estimator-section">
        <div className="container">
          <p className="site-empty">Loading packages…</p>
        </div>
      </section>
    );
  }

  if (!packages.length) return null;

  const selected = packages.find((pkg) => pkg.id === selectedId) || packages[0];
  const features = packageFeatures(selected);
  const phone = studio.whatsapp || studio.phone;
  const message = `Hi ${studio.name}! I am looking at the ${selected.name} package (₹${formatInr(selected.price)}). Date: ${eventDate || 'to be decided'}. Location: ${location || 'to be decided'}. Please check availability.`;

  return (
    <section id="estimator" className="estimator-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Packages</div>
          <h2 className="section-title">
            Packages from <span className="gold-text">the studio</span>
          </h2>
          <p className="section-subtitle">Prices and inclusions come from Photo Lab — only what this studio published.</p>
        </div>

        <div className="estimator-card">
          <div className="estimator-grid">
            <div className="estimator-controls">
              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">1</span> Choose a package
                </label>
                <div className="event-pills-grid">
                  {packages.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      className={`event-choice-btn ${selected.id === pkg.id ? 'active' : ''}`}
                      onClick={() => setSelectedId(pkg.id)}
                    >
                      <span className="event-label">{pkg.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">2</span> Event date & city
                </label>
                <div className="date-city-inputs">
                  <input type="date" className="est-input" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                  <input
                    type="text"
                    className="est-input"
                    placeholder="City / venue"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="estimator-summary">
              <div className="summary-box">
                <h3 className="summary-title">{selected.name}</h3>
                {selected.service_name ? (
                  <div className="summary-row">
                    <span>Service</span>
                    <strong>{selected.service_name}</strong>
                  </div>
                ) : null}
                {selected.duration_hours ? (
                  <div className="summary-row">
                    <span>Coverage</span>
                    <strong>{selected.duration_hours} hours</strong>
                  </div>
                ) : null}
                {features.map((feat) => (
                  <div className="summary-row" key={feat}>
                    <span>{feat}</span>
                  </div>
                ))}
                <div className="summary-divider"></div>
                <div className="price-display">
                  <span className="price-tag-label">Package price</span>
                  <div className="price-val">₹{formatInr(selected.price)}</div>
                </div>
                {phone ? (
                  <a href={waLink(phone, message)} target="_blank" rel="noreferrer" className="btn-whatsapp btn-block">
                    <span>Lock date on WhatsApp</span>
                  </a>
                ) : (
                  <a href="#contact" className="btn-whatsapp btn-block">
                    <span>Send an enquiry</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
