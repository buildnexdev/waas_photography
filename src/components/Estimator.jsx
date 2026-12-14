import React, { useState } from 'react';
import './Estimator.css';

const EVENT_TYPES = [
  { id: 'wedding', label: 'Wedding & Muhurtham', base: 45000, icon: '💍' },
  { id: 'ear-piercing', label: 'Ear Piercing (Kadhu Kuthu)', base: 22000, icon: '👂' },
  { id: 'modelling', label: 'Modelling & Fashion Shoot', base: 18000, icon: '📸' },
  { id: 'baby-shoot', label: 'Baby & Newborn Shoot', base: 15000, icon: '👶' },
  { id: 'reception', label: 'Reception & Sangeet Night', base: 30000, icon: '✨' },
  { id: 'puberty-event', label: 'Puberty / Haldi / Birthday Event', base: 20000, icon: '🎉' },
];

const DURATIONS = [
  { id: 'half', label: 'Half Day (4-5 Hours)', mult: 0.8 },
  { id: 'full', label: '1 Full Day (8-10 Hours)', mult: 1.0 },
  { id: 'grand', label: '2 Days Royal Coverage', mult: 1.85 },
];

const ADDONS = [
  { id: 'drone', label: '4K Aerial Drone Cinematography', price: 10000 },
  { id: 'album', label: 'Premium Italian Leather Photobook (40 Pgs)', price: 12000 },
  { id: 'reels', label: '3x Cinematic Instagram Reels (9:16)', price: 6000 },
  { id: 'stream', label: 'Full HD Multi-Cam Live Streaming', price: 8000 },
];

const Estimator = () => {
  const [selectedEvent, setSelectedEvent] = useState(EVENT_TYPES[0]);
  const [selectedDuration, setSelectedDuration] = useState(DURATIONS[1]);
  const [selectedAddons, setSelectedAddons] = useState(['album', 'reels']);
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  // Price calculation
  const basePrice = Math.round(selectedEvent.base * selectedDuration.mult);
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const item = ADDONS.find((a) => a.id === id);
    return sum + (item ? item.price : 0);
  }, 0);
  const totalEstimate = basePrice + addonsTotal;

  // Build WhatsApp text
  const addonNames = selectedAddons
    .map((id) => ADDONS.find((a) => a.id === id)?.label)
    .filter(Boolean)
    .join(', ');

  const whatsappMessage = `Hi WAAS Photography! I calculated an estimate on your website:%0A%0A• Service: ${selectedEvent.label}%0A• Duration: ${selectedDuration.label}%0A• Add-ons: ${addonNames || 'None'}%0A• Approx Estimate: ₹${totalEstimate.toLocaleString('en-IN')}%0A• Date: ${eventDate || 'To be decided'}%0A• Location: ${location || 'Tamil Nadu'}%0A%0APlease check your calendar availability!`;

  return (
    <section id="estimator" className="estimator-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Instant Transparent Pricing</div>
          <h2 className="section-title">
            Custom Package & <span className="gold-text">Price Calculator</span>
          </h2>
          <p className="section-subtitle">
            Configure your photography & film requirements below to get an instant customized price estimate and check date availability directly with our team.
          </p>
        </div>

        <div className="estimator-card">
          <div className="estimator-grid">
            {/* Left Column: Selections */}
            <div className="estimator-controls">
              {/* Step 1: Event Type */}
              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">1</span> Select Ceremony or Shoot Type:
                </label>
                <div className="event-pills-grid">
                  {EVENT_TYPES.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      className={`event-choice-btn ${selectedEvent.id === ev.id ? 'active' : ''}`}
                      onClick={() => setSelectedEvent(ev)}
                    >
                      <span className="event-icon">{ev.icon}</span>
                      <span className="event-label">{ev.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Duration */}
              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">2</span> Coverage Timeline:
                </label>
                <div className="duration-options">
                  {DURATIONS.map((dur) => (
                    <button
                      key={dur.id}
                      type="button"
                      className={`duration-btn ${selectedDuration.id === dur.id ? 'active' : ''}`}
                      onClick={() => setSelectedDuration(dur)}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Add-on Services */}
              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">3</span> Optional Luxury Add-ons:
                </label>
                <div className="addons-list">
                  {ADDONS.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        className={`addon-item ${isChecked ? 'active' : ''}`}
                        onClick={() => toggleAddon(addon.id)}
                      >
                        <div className="addon-checkbox">
                          {isChecked ? '✓' : ''}
                        </div>
                        <div className="addon-info">
                          <span className="addon-title">{addon.label}</span>
                          <span className="addon-cost">+ ₹{addon.price.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Event Date & City */}
              <div className="control-group">
                <label className="control-label">
                  <span className="step-num">4</span> Event Date & City (Optional):
                </label>
                <div className="date-city-inputs">
                  <input
                    type="date"
                    className="est-input"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                  <input
                    type="text"
                    className="est-input"
                    placeholder="City (e.g. Madurai, Chennai, Coimbatore)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Live Summary & WhatsApp CTA */}
            <div className="estimator-summary">
              <div className="summary-box">
                <h3 className="summary-title">Estimate Summary</h3>
                <div className="summary-row">
                  <span>Selected Shoot:</span>
                  <strong>{selectedEvent.label}</strong>
                </div>
                <div className="summary-row">
                  <span>Timeline:</span>
                  <strong>{selectedDuration.label}</strong>
                </div>
                <div className="summary-row">
                  <span>Add-ons Included:</span>
                  <strong>{selectedAddons.length} Selected</strong>
                </div>

                <div className="summary-divider"></div>

                <div className="price-display">
                  <span className="price-tag-label">Approximate Starting Package</span>
                  <div className="price-val">
                    ₹{totalEstimate.toLocaleString('en-IN')}*
                  </div>
                  <span className="price-note">
                    *Custom packages can be tailored to your specific budget and deliverables.
                  </span>
                </div>

                <a
                  href={`https://wa.me/918508236736?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp btn-block"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  <span>Lock Date on WhatsApp</span>
                </a>

                <div className="guarantees">
                  <div className="guarantee-item">
                    <span>⚡</span> <span>Instant Reply within 15 mins</span>
                  </div>
                  <div className="guarantee-item">
                    <span>🛡️</span> <span>Dual Camera Backup on Every Shoot</span>
                  </div>
                  <div className="guarantee-item">
                    <span>📦</span> <span>Private Cloud Delivery & Raw Preserved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
