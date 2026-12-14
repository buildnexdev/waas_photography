import React, { useState } from 'react';
import './Contact.css';
import { useSite } from '../context/SiteContext.jsx';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, TEAM, studioBookingPhone } from '../data/team';
import { sendContact, telLink, waLink } from '../lib/siteApi';

const Contact = () => {
  const { studio, services } = useSite();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const phone = studioBookingPhone(studio);
  const serviceNames = services.map((s) => s.name);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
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
    setSuccess('');
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please provide your name and email so the studio can reply.');
      return;
    }
    setLoading(true);
    try {
      const details = [
        formData.serviceType && `Service: ${formData.serviceType}`,
        formData.eventDate && `Date: ${formData.eventDate}`,
        formData.eventLocation && `Venue: ${formData.eventLocation}`,
        formData.message,
      ]
        .filter(Boolean)
        .join('\n');
      const res = await sendContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        subject: formData.serviceType || 'Website enquiry',
        message: details || 'I would like to book a photoshoot.',
        website: '',
      });
      setSuccess(res.message || 'Thank you. The studio will contact you shortly.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        serviceType: '',
        eventDate: '',
        eventLocation: '',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit. Please use WhatsApp instead.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Contact</div>
          <h2 className="section-title">
            Book with <span className="gold-text">{studio.name}</span>
          </h2>
          <p className="section-subtitle">
            Enquiries go to the studio inbox in Photo Lab — not a generic form.
          </p>
        </div>

        <div className="contact-main-grid">
          <div className="contact-info-panel">
            <h3 className="panel-title">Speak directly with our crew</h3>
            <p className="panel-desc">
              Date, package, or shoot questions — call any of the team numbers below.
            </p>
            <div className="team-cards-list">
              {TEAM.map((member) => (
                <div key={member.phone} className="team-card">
                  <div className="team-card-icon">{member.icon}</div>
                  <div className="team-card-info">
                    <h4 className="member-name">{member.name}</h4>
                    <span className="member-role">{member.role}</span>
                  </div>
                  <a href={telLink(member.phone)} className="team-call-btn" aria-label={`Call ${member.name}`}>
                    <span>📞 {member.phone}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="social-connect-box">
              <a
                href={waLink(phone, `Hi ${studio.name || 'WAAS Photography'}, I would like to discuss my upcoming photoshoot.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <span>Instant WhatsApp inquiry</span>
              </a>
              <a href={studio.instagram || INSTAGRAM_URL} target="_blank" rel="noreferrer" className="instagram-badge-link">
                <span>📷 Follow on Instagram:</span>
                <strong>{INSTAGRAM_HANDLE}</strong>
              </a>
            </div>
          </div>

          <div className="contact-form-panel">
            <h3 className="panel-title">Send a shoot inquiry</h3>
            {success ? (
              <div className="form-success-banner" role="alert">
                {success}
              </div>
            ) : null}
            {errorMsg ? (
              <div className="form-error-banner" role="alert">
                {errorMsg}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row-2">
                <div className="form-field">
                  <label>Your name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label>Mobile number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-field">
                  <label>Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label>Service</label>
                  <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
                    <option value="">Select</option>
                    {serviceNames.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row-2">
                <div className="form-field">
                  <label>Event date</label>
                  <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} />
                </div>
                <div className="form-field">
                  <label>City / venue</label>
                  <input type="text" name="eventLocation" value={formData.eventLocation} onChange={handleChange} />
                </div>
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea name="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn-primary form-submit-btn" disabled={loading}>
                {loading ? 'Sending…' : 'Send inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
