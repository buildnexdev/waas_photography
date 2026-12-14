import React, { useState } from 'react';
import './Contact.css';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mnjzgzoo';

const TEAM = [
  { name: 'Wasim', role: 'Director of Photography (DOP)', phone: '95005 44922', icon: '🎥' },
  { name: 'Anand', role: 'Head of Sales & Bookings', phone: '85082 36736', icon: '📞' },
  { name: 'Shankar', role: 'Event & Client Relations', phone: '90035 50703', icon: '🤝' },
  { name: 'Hari', role: 'Production & Marketing', phone: '95978 11966', icon: '⚡' },
  { name: 'Kumaran', role: 'Studio & Client Relations', phone: '96290 06033', icon: '✨' },
];

const SERVICE_OPTIONS = [
  'Wedding Photography & Cinematography',
  'Ear Piercing Ceremony (Kadhu Kuthu)',
  'Modelling & Fashion Portfolio Shoot',
  'Baby & Newborn Photoshoot',
  'Reception & Sangeet Night',
  'Puberty Ceremony (Manjal Neerattu Vizha)',
  'Birthday & Family Anniversary',
  'Corporate & Commercial Event',
  '4K Drone & Cinematography Only',
  'Other Custom Shoot',
];

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: SERVICE_OPTIONS[0],
    eventDate: '',
    eventLocation: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Please provide your name and phone number so we can reach you.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email,
          'Service Requested': formData.serviceType,
          'Event Date': formData.eventDate || 'Not specified',
          'Event Location': formData.eventLocation || 'Not specified',
          Message: formData.message,
        }),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          serviceType: SERVICE_OPTIONS[0],
          eventDate: '',
          eventLocation: '',
          message: '',
        });
        setTimeout(() => setSuccess(false), 6000);
      } else {
        throw new Error('Submission error');
      }
    } catch {
      setErrorMsg('Could not submit form online. Please click the WhatsApp button below to message us directly!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Direct Team Connect</div>
          <h2 className="section-title">
            Book Your Date With <span className="gold-text">Our Artists</span>
          </h2>
          <p className="section-subtitle">
            Whether inquiring about wedding cinematography, a baby shoot, or an ear piercing ceremony, our team is ready to assist you immediately.
          </p>
        </div>

        <div className="contact-main-grid">
          {/* Left: Team Members & Direct Calling */}
          <div className="contact-info-panel">
            <h3 className="panel-title">Speak Directly With Our Crew</h3>
            <p className="panel-desc">
              Have urgent questions about date availability or package customization? Call any of our dedicated production and sales leads directly:
            </p>

            <div className="team-cards-list">
              {TEAM.map((member, i) => (
                <div key={i} className="team-card">
                  <div className="team-card-icon">{member.icon}</div>
                  <div className="team-card-info">
                    <h4 className="member-name">{member.name}</h4>
                    <span className="member-role">{member.role}</span>
                  </div>
                  <a
                    href={`tel:${member.phone.replace(/\s/g, '')}`}
                    className="team-call-btn"
                    aria-label={`Call ${member.name} at ${member.phone}`}
                  >
                    <span>📞 {member.phone}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="social-connect-box">
              <a
                href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20would%20like%20to%20discuss%20my%20upcoming%20photoshoot!"
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Instant WhatsApp Inquiry</span>
              </a>

              <a
                href="https://instagram.com/waas_photography_"
                target="_blank"
                rel="noreferrer"
                className="instagram-badge-link"
              >
                <span>📷 Follow on Instagram:</span>
                <strong>@waas_photography_</strong>
              </a>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="contact-form-panel">
            <h3 className="panel-title">Send a Shoot Inquiry</h3>

            {success && (
              <div className="form-success-banner" role="alert">
                ✨ Thank you! Your shoot details have been received. Our team will reach out to you within 2 hours.
              </div>
            )}

            {errorMsg && (
              <div className="form-error-banner" role="alert">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row-2">
                <div className="form-field">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Arun Kumar"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="e.g. 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label>Service / Shoot Type</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                  >
                    {SERVICE_OPTIONS.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label>Expected Event Date</label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label>Event City / Venue</label>
                  <input
                    type="text"
                    name="eventLocation"
                    placeholder="e.g. Madurai, Chennai, etc."
                    value={formData.eventLocation}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Tell Us About Your Vision & Requirements</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Share details like ceremony rituals, coverage hours, estimated guests, or album preferences..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary form-submit-btn"
                disabled={loading}
              >
                {loading ? 'Submitting Details...' : 'Send Inquiry to Studio Team →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
