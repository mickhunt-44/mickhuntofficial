import { SITE, LINKS } from './site.js';

const ID = SITE.url + '/#mick-hunt';

export const personSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ID,
  name: 'Mick Hunt',
  alternateName: 'Michael Hunt',
  url: SITE.url,
  image: SITE.url + '/img/hero-mick-speaking.webp',
  jobTitle: 'Keynote speaker, author and AI founder',
  description: SITE.description,
  sameAs: [LINKS.linkedin, LINKS.instagram, LINKS.youtube, LINKS.apple, LINKS.spotify, LINKS.book],
  memberOf: [
    { '@type': 'Organization', name: 'Forbes Business Council' },
    { '@type': 'Organization', name: 'Forbes Coaches Council' },
  ],
  founder: { '@type': 'Organization', name: 'The Intelligent Agent', url: LINKS.tia },
  knowsAbout: ['Leadership', 'Emotional intelligence', 'AI adoption', 'Team performance', 'Sales leadership', 'Keynote speaking'],
  homeLocation: { '@type': 'Place', name: 'South Carolina, United States' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of North Carolina at Chapel Hill' },
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE.url + '/#website',
  url: SITE.url,
  name: 'Mick Hunt',
  publisher: { '@id': ID },
});

export const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: SITE.url + (c.href === '/' ? '' : c.href),
  })),
});

export const bookSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Book',
  name: "How to Be a Good Leader When You've Never Had One",
  alternativeHeadline: 'The Blueprint for Modern Leadership',
  author: { '@id': ID },
  publisher: { '@type': 'Organization', name: 'Wiley' },
  datePublished: '2025',
  image: SITE.url + '/img/book-cover.webp',
  url: SITE.url + '/book',
  sameAs: [LINKS.book],
  contributor: { '@type': 'Person', name: 'Les Brown', roleName: 'Foreword' },
});

export const podcastSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'PodcastSeries',
  name: 'Mick Unplugged',
  url: SITE.url + '/podcast',
  image: SITE.url + '/img/podcast-cover.webp',
  author: { '@id': ID },
  webFeed: LINKS.apple,
  sameAs: [LINKS.apple, LINKS.spotify, LINKS.youtube],
});

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.q,
    acceptedAnswer: { '@type': 'Answer', text: q.a },
  })),
});

export const articleSchema = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: p.title,
  description: p.description,
  datePublished: p.published_at,
  dateModified: p.updated_at || p.published_at,
  author: { '@id': ID, '@type': 'Person', name: 'Mick Hunt' },
  publisher: { '@id': ID },
  mainEntityOfPage: SITE.url + '/blog/' + p.slug,
  image: SITE.url + '/img/og-default.jpg',
});

export const definedTermSchema = (t) => ({
  '@context': 'https://schema.org',
  '@type': 'DefinedTerm',
  name: t.name,
  description: t.short,
  url: SITE.url + '/frameworks/' + t.slug,
  inDefinedTermSet: SITE.url + '/glossary',
});

export const serviceSchema = (name, description, path) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  provider: { '@id': ID },
  areaServed: 'United States',
  url: SITE.url + path,
});

export const eventSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Gravity Greenville',
  startDate: '2027-03-18',
  endDate: '2027-03-19',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: { '@type': 'Place', name: 'Greenville, South Carolina', address: { '@type': 'PostalAddress', addressLocality: 'Greenville', addressRegion: 'SC', addressCountry: 'US' } },
  organizer: { '@type': 'Organization', name: 'Gravity Greenville Corp', url: LINKS.gravity },
  performer: [{ '@id': ID }, { '@type': 'Person', name: 'Daymond John' }, { '@type': 'Person', name: 'Robert Irvine' }, { '@type': 'Person', name: 'Chris Voss' }],
  url: LINKS.gravity,
  image: SITE.url + '/img/gravity-still.webp',
});
