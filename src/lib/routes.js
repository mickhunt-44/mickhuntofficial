import { FRAMEWORKS } from '../data/frameworks.js';
import { QUESTIONS } from '../data/content.js';
import { TOOLS } from '../data/tools.js';
import { POSTS } from './blog.js';

const BUILT = '2026-12-18';
export const STATIC = [
  ['/', 1.0], ['/speaking', 0.9], ['/ai-leadership', 0.9], ['/programs', 0.8], ['/programs/team-development', 0.8],
  ['/programs/power-circle', 0.7], ['/programs/ai-consulting', 0.8], ['/programs/brand-building', 0.7], ['/programs/keynote-coaching', 0.7], ['/book', 0.8], ['/podcast', 0.7], ['/about', 0.8],
  ['/events', 0.6], ['/speaker-kit', 0.6], ['/media', 0.5], ['/contact', 0.5], ['/frameworks', 0.7], ['/glossary', 0.5],
  ['/q', 0.6], ['/blog', 0.7], ['/tools', 0.7], ['/privacy', 0.2], ['/terms', 0.2],
];
export function allRoutes() {
  return [
    ...STATIC.map(([p, pr]) => ({ path: p, lastmod: BUILT, priority: pr })),
    ...FRAMEWORKS.map((f) => ({ path: `/frameworks/${f.slug}`, lastmod: BUILT, priority: 0.6 })),
    ...QUESTIONS.map((q) => ({ path: `/q/${q.slug}`, lastmod: BUILT, priority: 0.6 })),
    ...TOOLS.map((t) => ({ path: `/tools/${t.slug}`, lastmod: BUILT, priority: 0.6 })),
    ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, lastmod: (p.updated_at || p.published_at).slice(0, 10), priority: 0.5 })),
  ];
}
