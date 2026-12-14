import React, { useState } from 'react';
import './FAQ.css';

const FAQS = [
  {
    q: 'What types of photography and video works does WAAS Photography offer?',
    a: 'WAAS Photography is a full-service visual studio covering all types of works. We specialize in Wedding Photography & Muhurtham, Evening Receptions & Sangeet, High-Fashion & Modelling Portfolios, Traditional Ear Piercing Ceremonies (Kadhu Kuthu), Baby & Newborn Shoots, Puberty Ceremonies (Manjal Neerattu Vizha), Housewarming (Grihapravesham), Birthday Celebrations, and Corporate Events. We also provide licensed 4K aerial drone coverage and cinematic reels.',
  },
  {
    q: 'Do you specialize in traditional Ear Piercing Ceremony (Kadhu Kuthu) photography?',
    a: 'Yes, absolutely! The Ear Piercing ceremony (Kadhu Kuthu) is a sacred milestone in South Indian culture. We excel in capturing the heartfelt emotions, maternal uncle (thaimaman) customs, gold ear-studding moment, baby expressions, and grand family feasts with deep cultural respect and vibrant cinematic color fidelity.',
  },
  {
    q: 'What is included in a Modelling & Fashion Portfolio shoot?',
    a: 'Our Modelling sessions are led by experienced Directors of Photography (DOP). We include studio chiaroscuro lighting setups, outdoor natural light editorial sets, posing and expression direction, magazine-grade skin retouching, high-resolution digital files, and industry-standard comp-card layouts for agency submissions.',
  },
  {
    q: 'Do you travel across Tamil Nadu and destination venues for events?',
    a: 'Yes, our team regularly travels throughout Tamil Nadu (including Madurai, Chennai, Coimbatore, Tiruchirappalli, Salem, Erode, Tirunelveli) and across India for destination weddings, royal shoots, and private ceremonies. Travel and accommodation details are transparently discussed prior to booking.',
  },
  {
    q: 'When and how will we receive our photos, cinematic films, and albums?',
    a: 'We know how excited families are to see their memories! We deliver sneak-peek highlight photos within 48 to 72 hours for social sharing. Your complete high-resolution cloud gallery is delivered within 7-10 days. 4K cinematic teasers and reels are ready in 2 weeks, and bespoke leather flush-mount albums are handcrafted once you approve your photo selection.',
  },
  {
    q: 'How do we check calendar availability and book our shoot date?',
    a: 'Because we limit the number of bookings per auspicious date to maintain master-level quality, dates are reserved on a first-come, first-served basis. You can click any WhatsApp button or call our team directly at +91 85082 36736 to confirm your date.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Helpful Questions & Answers</div>
          <h2 className="section-title">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="section-subtitle">
            Find quick answers to common questions about our photography packages, traditional ceremony coverage, delivery timelines, and booking process.
          </p>
        </div>

        <div className="faq-accordion">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-q-text">{faq.q}</span>
                  <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="faq-answer-content">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="faq-help-box">
          <p>Have a special custom shoot requirement not listed here?</p>
          <a
            href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20have%20a%20question%20regarding%20a%20custom%20photoshoot!"
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
          >
            Chat with Our Creative Director
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
