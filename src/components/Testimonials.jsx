import React from 'react';
import './Testimonials.css';

const REVIEWS = [
  {
    name: 'Karthik & Priyadarshini',
    location: 'Madurai',
    event: 'Royal Wedding & Reception',
    rating: 5,
    date: 'February 2026',
    review:
      'WAAS Photography made our wedding look straight out of a royal fairy tale. Wasim and the entire crew were so calm and captured all the intimate muhurtham tears and reception dance energy without disturbing us. The handcrafted album and 4K teaser reels are priceless!',
  },
  {
    name: 'Senthil Nathan & Gomathi',
    location: 'Coimbatore',
    event: 'Ear Piercing Ceremony (Kadhu Kuthu)',
    rating: 5,
    date: 'January 2026',
    review:
      'Capturing an ear piercing ceremony with a crying toddler is so difficult, but the WAAS team was extraordinarily patient. They timed the exact split second when our baby smiled at the thaimaman and family. The emotional photos brought tears to my parents’ eyes.',
  },
  {
    name: 'Ananya R.',
    location: 'Chennai',
    event: 'Fashion & Modelling Portfolio',
    rating: 5,
    date: 'March 2026',
    review:
      'As an aspiring model, I needed an editorial portfolio that could stand out to top fashion agencies. The lighting direction and posing guidance from the DOP was world-class. Two agencies signed me within two weeks of sending the pictures!',
  },
  {
    name: 'Vignesh & Divya',
    location: 'Trichy',
    event: '6-Month Baby Milestone & Cake Smash',
    rating: 5,
    date: 'December 2025',
    review:
      'Their studio setup was warm, cozy, and spotlessly hygienic for our baby. The cake smash theme was so colorful and our little boy had so much fun. The quality of the wooden framed prints is exceptional.',
  },
  {
    name: 'Dr. Meenakshi & Sundaram',
    location: 'Salem',
    event: 'Puberty Ceremony (Manjal Neerattu Vizha)',
    rating: 5,
    date: 'November 2025',
    review:
      'They covered our daughter’s Manjal Neerattu Vizha with tremendous respect for tradition. All the seer thamboolam items, floral decor, and family elders’ blessings were documented so vibrantly. Highly recommended!',
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Loved By Over 500+ Families & Creators</div>
          <h2 className="section-title">
            Words From Our <span className="gold-text">Cherished Clients</span>
          </h2>
          <p className="section-subtitle">
            Read real stories from families and models across Tamil Nadu who trusted WAAS Photography with their most unforgettable life milestones.
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((rev, i) => (
            <div key={i} className="review-card">
              <div className="review-top">
                <div className="stars">
                  {'★'.repeat(rev.rating)}
                </div>
                <span className="verified-badge">✓ Verified Client</span>
              </div>

              <p className="review-text">“{rev.review}”</p>

              <div className="review-footer">
                <div className="client-avatar">
                  {rev.name.charAt(0)}
                </div>
                <div className="client-meta">
                  <h4 className="client-name">{rev.name}</h4>
                  <span className="client-event">{rev.event} • {rev.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="google-rating-banner">
          <div className="rating-score">
            <span className="big-score">4.9</span>
            <div className="stars-cluster">
              <span className="stars-gold">★★★★★</span>
              <span className="based-on">Based on 180+ Google Reviews</span>
            </div>
          </div>
          <a
            href="https://wa.me/918508236736?text=Hi%20WAAS%20Photography,%20I%20saw%20your%20amazing%20reviews%20and%20would%20like%20to%20book%20a%20shoot!"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Create Your Memories With Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
