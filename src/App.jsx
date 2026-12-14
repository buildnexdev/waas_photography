import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import { useSite } from './context/SiteContext.jsx';
import './App.css';

function App() {
  const { website, services, portfolio, testimonials, loading } = useSite();

  return (
    <div className="App">
      {website.bannerActive && website.bannerText ? (
        <div className="site-promo-bar">
          {website.bannerDiscount ? <strong>{website.bannerDiscount}</strong> : null}
          <span>{website.bannerText}</span>
          {website.couponCode ? <em>Use {website.couponCode}</em> : null}
        </div>
      ) : null}
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Process />
        {loading || testimonials.length ? <Testimonials /> : null}
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
