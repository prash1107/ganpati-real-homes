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
  phone: '+91-7892663820',
  whatsapp: '917892663820', // Digits only, with country code.
  email: 'ganpatireal.h@gmail.com', // TODO: switch to a domain email (e.g. info@grhgroup.in)
  address: {
    streetAddress: 'Sumitra Sadan, Beside UCO Bank, Hinoo Main Road',
    addressLocality: 'Ranchi',
    addressRegion: 'Jharkhand',
    postalCode: '834002',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 10:00-19:00', // TODO: confirm office hours (schema.org format)
  openingHoursLabel: 'Monday–Saturday, 10:00–19:00', // TODO: keep in sync with openingHours
  // TODO: replace with the office's Google Maps pin / Google Business Profile link.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sumitra+Sadan+UCO+Bank+Hinoo+Main+Road+Ranchi+834002',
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

export type NearbyGroup = { title: string; items: { time?: string; name: string }[] };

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
  // Short card text for listing pages, so they don't repeat the project page word for word.
  teaser?: string;
  amenities: string[];
  // First image is used as the cover; the rest are shown as construction progress.
  images: ProjectImage[];
  location?: {
    area: string;
    nearby: NearbyGroup[];
    highlights: string[];
    tagline: string;
    note: string;
  };
  faqs?: { q: string; a: string }[];
};

export const formatAddress = (a: Project['address']) =>
  `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;

export const projectPath = (p: Pick<Project, 'slug'>) => `/projects/${p.slug}/`;

// Locality name, e.g. 'Pundag' from 'Mata Vaishno Devi Nagar, Pundag'.
export const projectArea = (p: Pick<Project, 'address'>) =>
  p.address.streetAddress.split(',').pop()?.trim() || p.address.addressLocality;

export const PROJECTS: Project[] = [
  {
    slug: 'nandana-enclave',
    name: 'Nandana Enclave',
    status: 'Ongoing',
    address: {
      streetAddress: 'Mata Vaishno Devi Nagar, Pundag',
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
    teaser:
      'Only two 3 BHK flats per floor, with a lift and the entire ground floor for parking. Just 3 minutes from S.R. DAV Public School.',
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
    location: {
      area: 'Argora–Kathal More Road, Pundag, Ranchi',
      nearby: [
        {
          title: 'Schools & education',
          items: [
            { time: '3 mins', name: 'S.R. DAV Public School' },
            { time: '3 mins', name: 'RKDF University' },
            { time: '4 mins', name: 'Gobind Ram Kataruka School' },
            { time: '5 mins', name: 'DAV Alok Public School' },
            { time: '5–7 mins', name: 'DAV Public School, Hehal' },
          ],
        },
        {
          title: 'Healthcare',
          items: [{ time: '5–7 mins', name: 'Rinchi Trust Hospital' }, { name: 'Nearby clinics and pharmacies' }],
        },
        {
          title: 'Airport & railway',
          items: [
            { time: '20–30 mins', name: 'Hatia Railway Station' },
            { time: '25–35 mins', name: 'Ranchi Railway Station' },
            { time: '25–35 mins', name: 'Birsa Munda Airport' },
          ],
        },
        {
          title: 'Road connectivity',
          items: [
            { name: 'Easy access to Kathal More' },
            { name: 'Well connected to Argora Chowk' },
            { name: 'Convenient connectivity to Ratu Road' },
          ],
        },
        {
          title: 'Everyday convenience',
          items: [
            { name: 'Supermarkets and grocery stores nearby' },
            { name: 'Local markets and shopping centres' },
            { name: 'Banks and ATMs' },
          ],
        },
      ],
      highlights: [
        'Excellent connectivity',
        'Reputed schools and colleges nearby',
        'Convenient access to healthcare',
        'Easy access to daily essentials',
        'An ideal location for families',
      ],
      tagline: 'Everything you need, just minutes away.',
      note: 'Travel times are approximate and depend on traffic and road conditions.',
    },
    faqs: [
      {
        q: 'Where is Nandana Enclave located?',
        a: 'Nandana Enclave is in Mata Vaishno Devi Nagar, Pundag, Ranchi, Jharkhand 834004, off the Argora–Kathal More Road.',
      },
      {
        q: 'What type of flats are available in Nandana Enclave?',
        a: 'Nandana Enclave has spacious 3 BHK flats in a ground + 4 floor building, with only two flats per floor and the entire ground floor reserved for parking.',
      },
      {
        q: 'Which schools are near Nandana Enclave?',
        a: 'S.R. DAV Public School and RKDF University are about 3 minutes away, Gobind Ram Kataruka School about 4 minutes, and DAV Alok Public School about 5 minutes.',
      },
    ],
  },
];

// Builds availability and possession answers from the project data, so they stay in sync with `unitsLeft`.
export const projectStatusFaqs = (p: Project) => [
  ...(p.unitsLeft !== undefined
    ? [
        {
          q: `How many flats are available in ${p.name}?`,
          a: `Only ${p.unitsLeft} of the ${p.units} flats in ${p.name} are still available. Call or WhatsApp us to check availability and book a site visit.`,
        },
      ]
    : []),
  ...(p.possession
    ? [
        {
          q: `When is possession of ${p.name}?`,
          a: `Possession of ${p.name} is planned for ${p.possession}. The structure is complete and finishing work is under way.`,
        },
      ]
    : []),
];

const featured = PROJECTS[0];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Where are Ganpati Real Homes projects located?',
    a: `Our residential projects are located in Ranchi, Jharkhand. Our ongoing project, ${featured.name}, is in ${formatAddress(featured.address)}.`,
  },
  {
    q: 'What types of homes does Ganpati Real Homes offer?',
    a: `${featured.name} offers spacious ${featured.configurations} in a ground + 4 floor building with two flats per floor and possession in ${featured.possession}.`,
  },
  ...projectStatusFaqs(featured).slice(0, 1),
  {
    q: 'How can I book a site visit?',
    a: 'Call or WhatsApp us, or email us using the details on the Contact page, and we will schedule a visit.',
  },
];
