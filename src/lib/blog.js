import { marked } from 'marked';
import raw from '../data/blog.json';

const CATS = {
  leadership: 'Leadership',
  'emotional-intelligence': 'Emotional intelligence',
  mindset: 'Mindset',
  'team-building': 'Team building',
  sales: 'Sales',
  productivity: 'Productivity',
};

// Plain-text version of markdown, for meta descriptions.
export function plain(md = '') {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clip(s, n = 155) {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '...';
}

// Which framework pages each post should point to, by keyword.
const LINK_RULES = [
  [/\bai\b|artificial intelligence|tool/i, 'the-human-standard'],
  [/\bbed\b|belief|excuse/i, 'the-bed-has-got-to-go'],
  [/decision|certainty|decide/i, 'the-70-percent-rule'],
  [/emotion|emotional intelligence|\beq\b|\bei\b/i, 'the-emotion-of-leadership'],
  [/sales|pipeline|quota|comp(ensation)? plan/i, 'the-emotion-of-sales'],
  [/small things|standard/i, 'small-things-all-things'],
  [/pressure|perform/i, 'performing-when-it-matters-most'],
  [/trust|respect|dependab/i, 'the-dependability-standard'],
];

export const POSTS = raw
  .filter((p) => String(p.published).toLowerCase() === 'true')
  .map((p) => {
    const text = plain(p.content);
    const words = text.split(' ').length;
    const cat = String(p.category || 'leadership').toLowerCase();
    const head = p.title + ' ' + (p.excerpt || '');
    let frameworks = [...new Set(LINK_RULES.filter(([re]) => re.test(head)).map(([, s]) => s))];
    if (!frameworks.length) frameworks = [...new Set(LINK_RULES.filter(([re]) => re.test(text)).map(([, s]) => s))];
    frameworks = frameworks.slice(0, 2);
    return {
      ...p,
      category: CATS[cat] || 'Leadership',
      catSlug: cat,
      description: clip((plain(p.excerpt || '') || text).replace(new RegExp('^' + p.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s:.-]*', 'i'), '')),
      html: marked.parse(p.content),
      minutes: Math.max(1, Math.round(words / 230)),
      words,
      frameworks,
    };
  })
  .sort((a, b) => b.published_at.localeCompare(a.published_at));

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
