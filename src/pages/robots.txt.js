// Search engines and AI answer engines are welcome: being cited is the goal.
export function GET() {
  const body = `User-agent: *
Allow: /
Disallow: /crm

Sitemap: https://mickhuntofficial.com/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
