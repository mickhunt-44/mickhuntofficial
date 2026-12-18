import { allRoutes } from '../lib/routes.js';
export function GET() {
  const urls = allRoutes().map((r) => `<url><loc>https://mickhuntofficial.com${r.path === '/' ? '' : r.path}</loc><lastmod>${r.lastmod}</lastmod><priority>${r.priority}</priority></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
