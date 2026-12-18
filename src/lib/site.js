// Single source of truth for facts used across the site.
// Every claim here is one Mick has confirmed. Change it here, it changes everywhere.

export const SITE = {
  url: 'https://mickhuntofficial.com',
  name: 'Mick Hunt',
  legalName: 'Mick Hunt Official LLC',
  tagline: 'The Voice of Modern Leadership',
  description:
    'Mick Hunt is a keynote speaker, USA TODAY bestselling author and AI founder who helps leaders raise the human standard while AI changes the work.',
  ogImage: '/img/og-default.jpg',
};

export const SUPABASE = {
  url: 'https://yafewdteafgbylqtppqd.supabase.co',
  // Publishable key: safe in the browser. The database only lets it call the
  // site_submit and site_unsubscribe functions. It cannot read any CRM data.
  key: 'sb_publishable__Ke1vVbdsIhix_CeYk1hAg_lzs3ISgy',
};

export const LINKS = {
  book: 'https://howtobeagoodleader.com/',
  apple: 'https://podcasts.apple.com/us/podcast/mick-unplugged/id1731755953',
  spotify: 'https://open.spotify.com/show/2cUp7JRzkVqunYmD2ENe4g',
  youtube: 'https://www.youtube.com/@MickUnpluggedPodcast',
  linkedin: 'https://www.linkedin.com/in/mickhunt',
  instagram: 'https://www.instagram.com/mickunplugged',
  gravity: 'https://gravitygreenville.com',
  robertIrvineFoundation: 'https://www.robertirvinefoundation.org/',
  tia: 'https://theintelligentagent.ai',
};

// Video links. Leave as null until Mick uploads to YouTube or Vimeo.
// When a value is set, every "Watch" button on the site starts playing it.
export const VIDEOS = {
  sizzle: null, // 2026 keynote sizzle reel (Daymond John's team)
  humanStandard: null, // The Human Standard masterclass, 4:46
  gravityTrailer: null, // Gravity Greenville 45-second trailer
  leadLoudRecap: null, // Lead Loud 2025 recap
  firesideIrvine: null, // Fireside with Robert Irvine
};

export const STATS = [
  { value: '25+', label: 'Years leading teams' },
  { value: '1,000+', label: 'People on the largest team he has led' },
  { value: '15,000', label: 'Largest live audience' },
  { value: '1M+', label: 'Monthly podcast listens' },
  { value: 'USA TODAY', label: 'Bestselling author, Wiley' },
];

export const CREDENTIALS = [
  'Forbes Business Council',
  'Forbes Coaches Council',
  'SC 500 Honoree 2025',
  'Robert Irvine Foundation Council',
  'Signal Award Winner',
  'Fortune 500 and government clients',
];

export const NAV = [
  { href: '/speaking', label: 'Speaking' },
  { href: '/ai-leadership', label: 'AI + Leadership' },
  { href: '/programs', label: 'Programs' },
  { href: '/book', label: 'Book' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/about', label: 'About' },
];

export const FOOTER = [
  {
    title: 'Work with Mick',
    links: [
      { href: '/speaking', label: 'Keynotes' },
      { href: '/programs', label: 'Leadership development' },
      { href: '/ai-leadership', label: 'AI + Leadership' },
      { href: '/programs/power-circle', label: 'The Power Circle' },
      { href: '/programs/mentorship', label: 'Mick Factor Mentorship' },
      { href: '/speaker-kit', label: 'Speaker kit' },
    ],
  },
  {
    title: 'Ideas',
    links: [
      { href: '/frameworks', label: 'Frameworks' },
      { href: '/tools', label: 'Free leadership tools' },
      { href: '/blog', label: 'Articles' },
      { href: '/q', label: 'Questions answered' },
      { href: '/glossary', label: 'Glossary' },
    ],
  },
  {
    title: 'Mick',
    links: [
      { href: '/about', label: 'About' },
      { href: '/book', label: 'The book' },
      { href: '/podcast', label: 'Mick Unplugged' },
      { href: '/events', label: 'Events' },
      { href: '/media', label: 'Media' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];
