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
  fortune: 'https://fortune.com/2025/09/06/podcast-mick-hunt-top-insurance-salesman-no-one-apple-podcasts-millions-a-year-gen-z-need-a-phone-find-your-because-mick-unplugged/', // Fortune feature on Mick, Sept 6, 2025
};

// Video links. Leave as null until Mick uploads to YouTube or Vimeo.
// When a value is set, every "Watch" button on the site starts playing it.
export const VIDEOS = {
  sizzle: 'https://youtu.be/AF9OEUiQRE8', // 2026 Q1 sizzle reel (Daymond John's team). Must be Public or Unlisted to play.
  humanStandard: 'https://youtu.be/TwbL5DMYaVc', // The Human Standard masterclass. Must be Public or Unlisted to play.
  gravityTrailer: 'https://youtube.com/shorts/QLXpE7ohBzw', // Gravity Greenville: Greenville has pull.
  leadLoudRecap: 'https://youtu.be/bqJJJ0gzCN8', // Inside Lead Loud: Event Highlights
  firesideIrvine: 'https://youtu.be/-QRUNLg4uRc', // Lead Loud Fireside Conversations
  speakerReel: 'https://youtu.be/lZd8ravuf4k', // Speaker & Media Reel (2026)
  podcastTrailer: 'https://youtu.be/28pbwLbnY7k', // Mick Unplugged website trailer (Unlisted)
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

// Organizations Mick has worked with, spoken for, or partnered with as a brand or podcast sponsor (from Mick, Dec 20, 2026).
export const ORGS = ['Nationwide', "McDonald's", 'Chase', 'AT&T', 'BNY Mellon', 'Chime', 'MasterClass', 'University of North Carolina', 'Applied Client Network', 'SIAA', 'City of Greenville', 'Greater Easley Chamber', 'Carolina Public Gas Association', 'Robert Irvine Foundation'];

export const NAV = [
  { href: '/speaking', label: 'Speaking' },
  { href: '/frameworks/the-mick-factor', label: 'The MICK Factor' },
  { href: '/ai-leadership', label: 'AI + Leadership' },
  { href: '/programs', label: 'Work with Mick' },
  { href: '/book', label: 'Book' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/about', label: 'About' },
];

export const FOOTER = [
  {
    title: 'Work with Mick',
    links: [
      { href: '/speaking', label: 'Keynotes' },
      { href: '/programs/ai-consulting', label: 'AI consulting and engineering' },
      { href: '/programs/team-development', label: 'Leadership development' },
      { href: '/programs/brand-building', label: 'Brand building' },
      { href: '/programs/keynote-coaching', label: 'Keynote coaching' },
      { href: '/programs/power-circle', label: 'The Power Circle' },
      { href: '/speaker-kit', label: 'Speaker kit' },
    ],
  },
  {
    title: 'Ideas',
    links: [
      { href: '/frameworks/the-mick-factor', label: 'The MICK Factor' },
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

// Articles Mick wrote. Title, outlet and date as each page shows them (opened December 28, 2026).
export const PRINT = [
  { title: 'The Layoff Is Over, So Why Is Everyone Still Doing The Same Work?', outlet: 'Forbes Business Council', date: 'December 17, 2026', url: 'https://www.forbes.com/councils/forbesbusinesscouncil/2026/12/17/the-layoff-is-over-so-why-is-everyone-still-doing-the-same-work/' },
  { title: 'Are You Still Neglecting This Key Leadership Metric?', outlet: 'Forbes Business Council', date: 'March 3, 2026', url: 'https://www.forbes.com/councils/forbesbusinesscouncil/2026/03/03/are-you-still-neglecting-this-key-leadership-metric/' },
  { title: 'Why The Emotion Of Leadership Matters Just As Much As Strategy', outlet: 'Forbes Business Council', date: 'June 13, 2025', url: 'https://www.forbes.com/councils/forbesbusinesscouncil/2025/06/13/why-the-emotion-of-leadership-matters-just-as-much-as-strategy/' },
  { title: 'A Winning Playbook For Leading The Return To Office', outlet: 'Forbes Coaches Council', date: 'March 11, 2025', url: 'https://www.forbes.com/councils/forbescoachescouncil/2025/03/11/a-winning-playbook-for-leading-the-return-to-office/' },
  { title: 'To Be A Great Leader, First Focus On Being Good', outlet: 'Forbes Business Council', date: 'September 30, 2024', url: 'https://www.forbes.com/councils/forbesbusinesscouncil/2024/09/30/to-be-a-great-leader-first-focus-on-being-good/' },
];
