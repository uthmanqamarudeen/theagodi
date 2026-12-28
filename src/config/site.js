const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

const normalizeDigits = (value, fallback) => {
  if (typeof value !== 'string') return fallback;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 ? digits : fallback;
};

const normalizeText = (value, fallback) => {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
};

export const siteConfig = {
  hotelName: 'The Agodi Grand',
  fullTitle: 'The Agodi Grand Hotel & Spa',
  tagline: 'Where Ibadan Finds Its Finest Rest.',
  siteUrl: normalizeText(env.VITE_SITE_URL, 'https://theagodi.vercel.app'),
  whatsappNumber: normalizeDigits(env.VITE_WHATSAPP_NUMBER, '2349053344572'),
  reservationsEmail: normalizeText(env.VITE_RESERVATIONS_EMAIL, 'reservations@agodigrand.ng'),
  infoEmail: normalizeText(env.VITE_INFO_EMAIL, 'info@agodigrand.ng'),
  phones: [
    { display: '+234 805 678 9012', href: 'tel:+2348056789012' },
    { display: '+234 703 456 7890', href: 'tel:+2347034567890' },
  ],
  addressLines: [
    '3 Agodi Gardens Road,',
    'Adjacent to Agodi Botanical Gardens,',
    'Agodi GRA, Ibadan, Oyo State, Nigeria',
  ],
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15828.618037302636!2d3.882194149999999!3d7.4042299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398d5a1bdf509f%3A0xc3f98cbf12eb2ec0!2sAgodi%20Gardens!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng',
};
