export const TEAM = [
  { name: 'Wasim', role: 'Director of Photography (DOP)', phone: '95005 44922', icon: '🎥' },
  { name: 'Anand', role: 'Head of Sales & Bookings', phone: '85082 36736', icon: '📞' },
  { name: 'Shankar', role: 'Event & Client Relations', phone: '90035 50703', icon: '🤝' },
  { name: 'Hari', role: 'Production & Marketing', phone: '95978 11966', icon: '⚡' },
  { name: 'Kumaran', role: 'Studio & Client Relations', phone: '96290 06033', icon: '✨' },
];

export const BOOKING_PHONE = '85082 36736';
export const DOP_PHONE = '95005 44922';
export const INSTAGRAM_URL = 'https://instagram.com/waas_photography_';
export const INSTAGRAM_HANDLE = '@waas_photography_';

export function studioBookingPhone(studio) {
  const fromApi = String(studio?.whatsapp || studio?.phone || '').trim();
  if (!fromApi || /98765\s*43210/.test(fromApi) || /flashlight/i.test(fromApi)) return BOOKING_PHONE;
  return fromApi;
}
