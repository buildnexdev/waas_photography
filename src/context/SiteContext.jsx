import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SERVICES } from '../data/websiteDefaults';
import { fetchSite } from '../lib/siteApi';

const SiteContext = createContext(null);

const EMPTY = {
  studio: {
    name: 'Waas Photography',
    tagline: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    city: '',
    mapUrl: '',
    hours: '',
    about: '',
    gstin: '',
    instagram: '',
    facebook: '',
    youtube: '',
  },
  website: {
    bannerActive: false,
    bannerDiscount: '',
    bannerText: '',
    couponCode: '',
    heroSubtitle: '',
    historyText: '',
    whyChooseUs: [],
    slides: [],
    products: [],
    siteServices: [],
  },
  services: [],
  packages: [],
  portfolio: [],
  testimonials: [],
  stats: { events: 0, customers: 0, photos: 0 },
};

export function SiteProvider({ children }) {
  const [data, setData] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchSite()
      .then((site) => {
        if (cancelled) return;
        setData({
          ...EMPTY,
          ...site,
          studio: { ...EMPTY.studio, ...(site.studio || {}) },
          website: {
            ...EMPTY.website,
            ...(site.website || {}),
            slides: site.website?.slides || [],
            siteServices: Array.isArray(site.website?.siteServices) ? site.website.siteServices : [],
          },
          services:
            Array.isArray(site.website?.siteServices) && site.website.siteServices.length
              ? site.website.siteServices
              : DEFAULT_SERVICES,
          packages: [],
          portfolio: Array.isArray(site.portfolio) ? site.portfolio : [],
          testimonials: Array.isArray(site.testimonials) ? site.testimonials : [],
          stats: site.stats || EMPTY.stats,
        });
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not load studio content');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ({ ...data, loading, error }), [data, loading, error]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
