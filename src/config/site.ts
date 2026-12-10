/**
 * Central company settings.
 * Edit this file to change the company name, contact details and default SEO text
 * everywhere on the website. Values in [square brackets] are placeholders.
 */
export const site = {
  name: '[Company Name]',
  legalName: '[Company Name] Pvt. Ltd.',
  tagline: 'Software development & IT solutions in Nepal',

  // Default SEO text — used when a page doesn't set its own.
  defaultTitle: '[Company Name] — Software Development & IT Solutions Company in Nepal',
  defaultDescription:
    'IT company in Nepal offering custom software development, web and mobile app development, IT outsourcing and SaaS products for construction, engineering, real estate, education and more.',
  keywords: [
    'IT company in Nepal',
    'IT solutions Nepal',
    'software development company Nepal',
    'custom software development',
    'web development Nepal',
    'mobile app development Nepal',
    'IT outsourcing Nepal',
    'construction software',
    'engineering and consulting software',
    'real estate software',
    'education software',
    'SaaS Nepal',
  ],
  locale: 'en_NP',
  language: 'en',

  contact: {
    email: 'hello@yourcompany.com', // TODO
    phone: '+977-XX-XXXXXXX', // TODO
    phoneHref: '+977XXXXXXXXX', // TODO: digits only, used for tel: links
    street: '[Street address]', // TODO
    city: 'Kathmandu',
    region: 'Bagmati Province',
    postalCode: '44600',
    country: 'NP',
    countryName: 'Nepal',
    // Optional — fill in to improve local search results.
    geo: { latitude: null as number | null, longitude: null as number | null },
    hours: [] as string[], // e.g. ['Su-Fr 10:00-18:00']
  },

  // Add your profile URLs as they go live; they are linked and added to search data.
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    x: '',
    github: '',
  },

  /**
   * Contact form delivery. No backend is required:
   * create a free form at a service such as Formspree or Web3Forms and paste
   * its POST URL here. While empty, the form opens the visitor's email app instead.
   */
  contactForm: {
    endpoint: '',
  },

  ogImage: '/og-image.png',
  foundingYear: 2026,
} as const;

export type Site = typeof site;
