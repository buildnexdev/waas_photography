import React, { useState } from 'react';
import './Services.css';

// Import curated imagery for all service disciplines
import modellingImg from '../assets/images/services/modelling.jpg';
import earPiercingImg from '../assets/images/services/ear_piercing.jpg';
import babyShootImg from '../assets/images/services/baby_shoot.jpg';
import weddingImg from '../assets/images/gallery-1.png';
import receptionImg from '../assets/images/gallery-3.png';
import eventImg from '../assets/images/gallery-2.png';
import portraitImg from '../assets/images/gallery-4.png';
import heroBgImg from '../assets/images/hero-bg.png';

const SERVICES_DATA = [
  {
    id: 'wedding',
    badge: '👑 Royal Signature',
    title: 'Wedding & Muhurtham Photography',
    subtitle: 'Sacred Rituals & Timeless Love Stories',
    description:
      'From the emotional Muhurtham and traditional rituals to spontaneous candid laughter, our multi-camera team captures every sacred detail with royal elegance and cinematic perfection.',
    image: weddingImg,
    category: 'wedding',
    features: [
      'Dual-team Candid & Traditional Coverage',
      '4K Cinematic Teaser Film & Full Feature',
      'Master Bridal & Groom Creative Portraits',
      'Handcrafted Luxury Flush-Mount Album',
    ],
    whatsappMsg: 'Hi WAAS Photography, I would like to inquire about Wedding Photography & Cinematography packages!',
  },
  {
    id: 'modelling',
    badge: '✨ High Fashion',
    title: 'Modelling & Fashion Portfolios',
    subtitle: 'Studio Editorial & Agency Lookbooks',
    description:
      'Elevate your modelling career with world-class editorial photography. We deliver high-concept lighting, direction on poses, chiaroscuro studio setups, and magazine-quality retouching.',
    image: modellingImg,
    category: 'modelling',
    features: [
      'Studio & Outdoor Lighting Setups',
      'Styling & Pose Direction by Expert DOP',
      'High-End Skin & Editorial Retouching',
      'Comp-Card & Agency Portfolio Ready',
    ],
    whatsappMsg: 'Hi WAAS Photography, I am interested in booking a Modelling / Fashion Portfolio Shoot!',
  },
  {
    id: 'ear-piercing',
    badge: '🌸 Sacred Tradition',
    title: 'Ear Piercing Ceremony (Kadhu Kuthu)',
    subtitle: 'Preserving Sacred Family Milestones',
    description:
      'South India’s auspicious Kadhu Kuthu ceremony carries deep family emotion. We document the maternal uncle (thaimaman) customs, temple blessings, toddler smiles, and joyous kin gatherings.',
    image: earPiercingImg,
    category: 'traditional',
    features: [
      'Auspicious Ritual & Thaimaman Customs',
      'Candid Baby Emotions & Family Blessings',
      'Vibrant Cultural Color Grading',
      'Special Keepsake Mini Photobook',
    ],
    whatsappMsg: 'Hi WAAS Photography, I want to book coverage for our upcoming Ear Piercing (Kadhu Kuthu) ceremony!',
  },
  {
    id: 'baby-shoot',
    badge: '🍼 Tender Moments',
    title: 'Baby & Newborn Photography',
    subtitle: 'Newborn, 6-Month & Cake Smash',
    description:
      'Capture your baby’s precious early days before they grow up. We create warm, safe, hygienic, and whimsical sets for newborns, milestone months, and joyous cake smash celebrations.',
    image: babyShootImg,
    category: 'baby',
    features: [
      'Safe, Sanitized & Cozy Studio Setup',
      'Adorable Props, Costumes & Floral Themes',
      'Milestone & 1st Birthday Cake Smash',
      'High-Res Digital Gallery & Canvas Prints',
    ],
    whatsappMsg: 'Hi WAAS Photography, I would like to inquire about a Baby / Newborn Photoshoot session!',
  },
  {
    id: 'reception',
    badge: '🥂 Grand Glamour',
    title: 'Reception & Sangeet Nights',
    subtitle: 'Glitz, Dance & Romantic Spectacles',
    description:
      'Turn your evening reception and sangeet into a Bollywood-style celebration. Dynamic stage lighting mastery, cinematic couple entries, high-energy dance sequences, and guest portraits.',
    image: receptionImg,
    category: 'wedding',
    features: [
      'Low-Light & Stage Lighting Mastery',
      'High-Energy Dance Floor Cinematography',
      'Viral Instagram Reels & Short Teasers',
      'Drone & Multi-Angle Stage Coverage',
    ],
    whatsappMsg: 'Hi WAAS Photography, I need photography and cinematography for a Wedding Reception / Sangeet event!',
  },
  {
    id: 'puberty-traditional',
    badge: '🌺 Heritage Festivities',
    title: 'Puberty Ceremony & Traditional Events',
    subtitle: 'Manjal Neerattu Vizha & Half Saree',
    description:
      'Cherish the auspicious Manjal Neerattu Vizha (Puberty Ceremony), Half Saree functions, Seemantham (Baby Shower), and Grihapravesham (Housewarming) with dignified cultural coverage.',
    image: eventImg,
    category: 'traditional',
    features: [
      'Traditional Rituals & Seer Documentation',
      'Cinematic Traditional Silk Portraits',
      'Family Grouping & Candid Guest Moments',
      'Fast Turnaround for Family Sharing',
    ],
    whatsappMsg: 'Hi WAAS Photography, I would like to book photography for a Puberty / Traditional Family Function!',
  },
  {
    id: 'all-events',
    badge: '🎉 Every Celebration',
    title: 'Birthdays, Anniversaries & Corporate',
    subtitle: 'From Family Parties to Grand Galas',
    description:
      'No event is too small or too grand. We bring the same artistic precision and top-tier gear to birthday celebrations, 25th/50th anniversaries, corporate brand launches, and conferences.',
    image: portraitImg,
    category: 'events',
    features: [
      'Comprehensive Candid Event Coverage',
      'Stage, Speaker & Guest Interaction',
      'Same-Day Social Media Preview Images',
      'Full Digital Cloud Archive',
    ],
    whatsappMsg: 'Hi WAAS Photography, I am inquiring about photography for a Birthday / Corporate / Anniversary event!',
  },
  {
    id: 'cinematography',
    badge: '🎬 4K Film Studio',
    title: 'Cinematography, Reels & Drone Films',
    subtitle: 'Hollywood-Grade Storytelling',
    description:
      'Cinematic love stories filmed with Sony Cine & Canon cinema lenses, 4K drones, stabilized gimbals, and bespoke musical scores that make your memories look like a theatrical movie.',
    image: heroBgImg,
    category: 'films',
    features: [
      'Licensed 4K Aerial Drone Perspectives',
      'Gimbal Stabilized Cinema Sequences',
      'Professional Audio & Vows Recording',
      'Vertical Instagram Viral Reels (9:16)',
    ],
    whatsappMsg: 'Hi WAAS Photography, I want to book 4K Cinematography, Drone coverage, and Reels!',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'wedding', label: 'Weddings & Receptions' },
  { id: 'modelling', label: 'Modelling & Fashion' },
  { id: 'traditional', label: 'Ear Piercing & Rituals' },
  { id: 'baby', label: 'Baby & Kids' },
  { id: 'events', label: 'All Other Events' },
];

const Services = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeFilter);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">All-Inclusive Photography & Films</div>
          <h2 className="section-title">
            Every Milestone Captured With <br />
            <span className="gold-text">Exquisite Artistry</span>
          </h2>
          <p className="section-subtitle">
            The client specializes in all types of photography and cinematography — from sacred Tamil rituals and infant baby shoots to high-fashion modelling and royal wedding celebrations.
          </p>

          <div className="services-filter-tabs" role="tablist" aria-label="Services filter">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`service-filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="services-grid">
          {filteredServices.map((service) => (
            <article key={service.id} className="service-card" id={service.id}>
              <div className="service-image-box">
                <img
                  src={service.image}
                  alt={`${service.title} by WAAS Photography`}
                  className="service-img"
                  loading="lazy"
                />
                <div className="service-badge">{service.badge}</div>
                <div className="service-img-overlay"></div>
              </div>

              <div className="service-content">
                <span className="service-subtitle">{service.subtitle}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                <ul className="service-feature-list">
                  {service.features.map((feat, i) => (
                    <li key={i}>
                      <span className="feat-check">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-actions">
                  <a
                    href={`https://wa.me/918508236736?text=${encodeURIComponent(service.whatsappMsg)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="service-btn-inquire"
                  >
                    <span>Book on WhatsApp</span>
                    <span className="arrow">→</span>
                  </a>
                  <a href="#estimator" className="service-btn-price">
                    Estimate Price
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
