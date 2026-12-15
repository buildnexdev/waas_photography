const API_BASE = (import.meta.env.VITE_API_URL || 'https://studio-api.buildnexdev.in').replace(/\/$/, '');
const STUDIO_SLUG = (import.meta.env.VITE_STUDIO_SLUG || 'waas-photography').trim().toLowerCase();

export { API_BASE, STUDIO_SLUG };

export function apiAsset(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    try {
      const url = new URL(path);
      if (url.pathname.includes('/api/public/site-media') && STUDIO_SLUG && !url.searchParams.get('studio')) {
        url.searchParams.set('studio', STUDIO_SLUG);
        return url.toString();
      }
    } catch {
      return path;
    }
    return path;
  }
  if (path.startsWith('/images/') || path.startsWith('/assets/')) return path;
  const next = `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`;
  if (next.includes('/api/public/site-media') && STUDIO_SLUG && !next.includes('studio=')) {
    return `${next}${next.includes('?') ? '&' : '?'}studio=${encodeURIComponent(STUDIO_SLUG)}`;
  }
  return next;
}

export function digits(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.length === 10) return `91${d}`;
  return d;
}

export function waLink(phone, text) {
  const n = digits(phone);
  if (!n) return '#contact';
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function telLink(phone) {
  const n = digits(phone);
  return n ? `tel:+${n}` : '#contact';
}

/** Catalog money is stored in paise when the value is 10000 or more. */
export function rupees(amount) {
  const n = Number(amount) || 0;
  return n >= 10000 ? Math.round(n / 100) : n;
}

export function formatInr(amount) {
  return rupees(amount).toLocaleString('en-IN');
}

export function packageFeatures(pkg) {
  if (!pkg?.features) return [];
  if (Array.isArray(pkg.features)) return pkg.features;
  try {
    const parsed = JSON.parse(pkg.features);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function request(method, path, body) {
  const headers = {
    Accept: 'application/json',
    'X-Studio-Slug': STUDIO_SLUG,
  };
  const init = { method, headers };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  const url = `${API_BASE}${path}${path.includes('?') ? '&' : '?'}studio=${encodeURIComponent(STUDIO_SLUG)}`;
  const res = await fetch(url, init);
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Request failed (${res.status})`);
  }
  return json;
}

export function fetchSite() {
  return request('GET', '/api/public/site').then((json) => json.data);
}

export function sendContact(payload) {
  return request('POST', '/api/public/contact', payload);
}
