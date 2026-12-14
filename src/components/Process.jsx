import React from 'react';
import './Process.css';
import aboutImage from '../assets/images/gallery-2.png';

const STEPS = [
  {
    step: '01',
    title: 'Vision & Moodboard Consultation',
    description:
      'We discuss your event timeline, auspicious muhurtham hours, bridal outfits, traditional family expectations, and your unique visual style preferences.',
    icon: '📋',
  },
  {
    step: '02',
    title: 'Master DOP-Led Production',
    description:
      'Led by our seasoned Director of Photography (DOP), our crew captures candid emotion, sacred rituals, and candid laughter without intruding on your sacred moments.',
    icon: '🎥',
  },
  {
    step: '03',
    title: 'Color Grading & Editorial Retouching',
    description:
      'Every photograph undergoes magazine-level color calibration, skin-tone preservation, and artistic shadow-highlight balancing for a timeless cinematic finish.',
    icon: '🎨',
  },
  {
    step: '04',
    title: 'Handcrafted Album & 4K Cloud Delivery',
    description:
      'Receive instant mobile preview teasers within days, followed by your ultra-HD 4K video films and heirloom flush-mount leather albums built to last generations.',
    icon: '📦',
  },
];

const Process = () => {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="process-intro-grid">
          <div className="process-intro-content">
            <div className="section-tag">Our Master Craft</div>
            <h2 className="section-title">
              How We Turn Fleeting Moments Into <br />
              <span className="gold-text">Heirloom Cinema</span>
            </h2>
            <p className="process-lead">
              WAAS Photography & Events operates with uncompromising standards. Whether capturing thousands of guests at a royal wedding, the intimate tears of an Ear Piercing ceremony, or high-fashion modelling shoots, our structured workflow guarantees breathtaking consistency.
            </p>

            <div className="process-gear-strip">
              <div className="gear-item">
                <span className="gear-icon">📷</span>
                <div>
                  <strong>Full-Frame Cinema Gear</strong>
                  <p>Sony & Canon flagships with fast f/1.2 & f/1.4 prime optics</p>
                </div>
              </div>
              <div className="gear-item">
                <span className="gear-icon">🚁</span>
                <div>
                  <strong>4K Aerial Drone Coverage</strong>
                  <p>Dramatic panoramic sweeps of temple towers & wedding halls</p>
                </div>
              </div>
              <div className="gear-item">
                <span className="gear-icon">🛡️</span>
                <div>
                  <strong>Dual-Slot Zero Loss Guarantee</strong>
                  <p>Every single frame is recorded onto redundant dual memory cards</p>
                </div>
              </div>
            </div>
          </div>

          <div className="process-image-card">
            <img
              src={aboutImage}
              alt="WAAS Photography Team Behind the Lens"
              className="process-featured-img"
              loading="lazy"
            />
            <div className="process-experience-badge">
              <span className="years">10+</span>
              <span className="text">Years of Visual Excellence</span>
            </div>
          </div>
        </div>

        {/* 4 Steps Grid */}
        <div className="process-steps-container">
          <h3 className="steps-heading">Our 4-Stage Creative Journey</h3>
          <div className="steps-grid">
            {STEPS.map((s, idx) => (
              <div key={idx} className="step-card">
                <div className="step-card-header">
                  <span className="step-badge">{s.step}</span>
                  <span className="step-icon">{s.icon}</span>
                </div>
                <h4 className="step-title">{s.title}</h4>
                <p className="step-desc">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
