# mickhuntofficial.com

Static Astro site for Mick Hunt. Every page is prerendered HTML.

- `npm install`, then `npm run dev` to work locally, `npm run build` to build to `dist/`.
- Facts used across the site (stats, credentials, links, video URLs) live in `src/lib/site.js`.
- Keynotes, Q&A, glossary: `src/data/content.js`. Frameworks: `src/data/frameworks.js`. Programs: `src/data/programs.js`. Tools: `src/data/tools.js`.
- Blog posts are in `src/data/blog.json` (exported from the Mick Hunt HQ `blog_posts` table).
- Forms post to the Supabase function `site_submit` in Mick Hunt HQ. The team CRM is at `/crm`.
- To add a video, paste its YouTube or Vimeo link into `VIDEOS` in `src/lib/site.js`. Play buttons appear automatically.
