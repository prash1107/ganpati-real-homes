// Central business details used across pages, structured data, and llms.txt.
// The public domain is set once in astro.config.mjs (`site`).
import type { ImageMetadata } from 'astro';
import nandanaRender from './assets/projects/nandana-enclave/model-render.jpeg';
import nandanaFront from './assets/projects/nandana-enclave/progress-front.png';
import nandanaSide from './assets/projects/nandana-enclave/progress-side.png';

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

export type ProjectImage = { src: ImageMetadata; alt: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  address: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string };
  mapUrl?: string;
  configurations: string;
  units?: number;
  unitsLeft?: number;
  floors?: string;
  possession?: string;
  summary: string;
  amenities: string[];
  // First image is used as the cover; the rest are shown as construction progress.
  images: ProjectImage[];
};

export const formatAddress = (a: Project['address']) =>
  `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;

export const PROJECTS: Project[] = [
  {
    slug: 'nandana-enclave',
    name: 'Nandana Enclave',
    status: 'Ongoing',
    address: {
      streetAddress: 'Mata Vaishno Devi Nagar, Pundang',
      addressLocality: 'Ranchi',
      addressRegion: 'Jharkhand',
      postalCode: '834004',
    },
    mapUrl: 'https://maps.app.goo.gl/2taLheG7pJEC2yY78',
    configurations: '3 BHK flats',
    units: 8,
    unitsLeft: 4,
    floors: 'Ground + 4 floors (2 flats per floor)',
    possession: 'July 2027',
    summary:
      'A boutique residential building with only two spacious 3 BHK flats per floor, offering privacy, natural light and ventilation. The entire ground floor is dedicated to parking.',
    amenities: ['Covered parking (full ground floor)', 'Power backup', 'Lift', '24x7 water supply', 'Gated entry'],
    images: [
      {
        src: nandanaRender,
        alt: 'Artist’s impression of Nandana Enclave, a five-storey residential building with balconies and a gated entrance',
        caption: 'Artist’s impression',
      },
      {
        src: nandanaFront,
        alt: 'Front view of Nandana Enclave under construction, with the structure complete and stilt parking on the ground floor',
        caption: 'Construction progress – front view (December 2026)',
      },
      {
        src: nandanaSide,
        alt: 'Side view of Nandana Enclave under construction, showing the plastered and painted side wall',
        caption: 'Construction progress – side view (December 2026)',
      },
    ],
  },
];

export const FAQS = [
  {
    q: 'Where are Ganpati Real Homes projects located?',
    a: 'Our residential projects are located in Ranchi, Jharkhand. Our ongoing project, Nandana Enclave, is in Mata Vaishno Devi Nagar, Pundang, Ranchi 834004.',
  },
  {
    q: 'What types of homes does Ganpati Real Homes offer?',
    a: 'Nandana Enclave offers spacious 3 BHK flats in a ground + 4 floor building with two flats per floor and possession in July 2027.',
  },
  {
    q: 'How many flats are available in Nandana Enclave?',
    a: 'Only 4 of the 8 flats in Nandana Enclave are still available. Call or WhatsApp us to check availability and book a site visit.',
  },
  {
    q: 'How can I book a site visit?',
    a: 'Call or WhatsApp us, or email us using the details on the Contact page, and we will schedule a visit.',
  },
] as const;
