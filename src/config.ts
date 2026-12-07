// Central business details used across pages, structured data, and llms.txt.
// The public domain is set once in astro.config.mjs (`site`).
// TODO: Replace every placeholder value below before going live.

export const SITE = {
  name: 'Ganpati Real Homes',
  shortName: 'Ganpati Real Homes',
  tagline: 'Quality homes in Ranchi, Jharkhand',
  slogan: 'Building dreams',
  description:
    'Ganpati Real Homes is a real estate developer in Ranchi, Jharkhand, offering quality construction, modern flats and thoughtfully designed residential spaces.',
  locale: 'en_IN',
  lang: 'en-IN',
  ogImage: '/og-image.png',
  // Generated from brand/logo-source.jpeg by `npm run brand`.
  logo: '/logo.png',
  logoMark: { src: '/logo-mark.png', width: 131, height: 170 },
} as const;

export const CONTACT = {
  phone: '+91-7892663820', // TODO: real phone in international format
  whatsapp: '917892663820', // TODO: digits only, with country code
  email: 'prash.1107@gmail.com', // TODO: domain email
  address: {
    streetAddress: 'Ganpati Real Homes, Hawai nagar, Road no 2', // TODO
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    postalCode: '834003', // TODO: confirm PIN code
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 10:00-19:00', // TODO: confirm office hours (schema.org format)
  openingHoursLabel: 'Monday–Saturday, 10:00–19:00', // TODO: keep in sync with openingHours
  mapUrl: 'https://maps.app.goo.gl/zdfGRjgjQoy3xRBU6', // TODO: link to your Google Business Profile
} as const;

// Add profile URLs (Facebook, Instagram, YouTube, LinkedIn, Google Business Profile).
export const SOCIAL: string[] = [];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type Project = {
  slug: string;
  name: string;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  location: string;
  configurations: string;
  summary: string;
  amenities: string[];
};

// TODO: Replace these sample projects with your real projects.
export const PROJECTS: Project[] = [
  {
    slug: 'sample-residency',
    name: 'Ganpati Residency (sample)',
    status: 'Ongoing',
    location: 'Ranchi, Jharkhand',
    configurations: '2 BHK and 3 BHK flats',
    summary:
      'Modern apartments with efficient layouts, natural light and ventilation, close to schools, hospitals and markets.',
    amenities: ['Covered parking', 'Power backup', 'Lift', 'CCTV security', '24x7 water supply'],
  },
  {
    slug: 'sample-enclave',
    name: 'Ganpati Enclave (sample)',
    status: 'Completed',
    location: 'Ranchi, Jharkhand',
    configurations: '2 BHK flats',
    summary: 'A completed residential project delivered with quality construction and ready-to-move-in homes.',
    amenities: ['Parking', 'Power backup', 'Gated entry', 'Children’s play area'],
  },
];

export const FAQS = [
  {
    q: 'Where are Ganpati Real Homes projects located?',
    a: 'Our residential projects are located in Ranchi, Jharkhand.',
  },
  {
    q: 'What types of homes does Ganpati Real Homes offer?',
    a: 'We build modern flats and residential spaces. See the Projects page for current configurations.',
  },
  {
    q: 'How can I book a site visit?',
    a: 'Call or WhatsApp us, or email us using the details on the Contact page, and we will schedule a visit.',
  },
] as const;
