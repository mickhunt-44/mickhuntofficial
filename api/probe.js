// Temporary, preview only: what the show's YouTube feeds hold and how long each video runs.
import { FEED } from '../src/lib/episodes.js';
const read = (x) => [...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({ id: (e.match(/<yt:videoId>([^<]*)/) || [])[1], t: (e.match(/<title>([^<]*)/) || [])[1], p: (e.match(/<published>([^<]*)/) || [])[1] }));
const H = (r) => ['date', 'expires', 'cache-control', 'age', 'last-modified'].map((k) => `${k}=${r.headers.get(k)}`).join('; ');
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === 'production') return res.status(404).end();
  const a = await fetch(FEED), ax = await a.text();
  const ch = (ax.match(/<yt:channelId>([^<]*)/) || [])[1] || '';
  const full = 'UULF' + ch.replace(/^UC/, '');
  const b = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${full}`), bx = await b.text();
  const list = read(bx), pl = read(ax);
  await Promise.all(list.map(async (v) => {
    const s = Date.now();
    try { const r = await fetch(`https://www.youtube.com/watch?v=${v.id}&hl=en`, { signal: AbortSignal.timeout(6000) }); const h = await r.text(); v.w = r.status; v.len = +((h.match(/"lengthSeconds":"(\d+)"/) || [])[1] || 0); v.iso = (h.match(/itemprop="duration" content="([^"]+)"/) || [])[1]; v.up = /"isUpcoming":true/.test(h); v.kb = Math.round(h.length / 1024); } catch (e) { v.w = String(e); }
    v.ms = Date.now() - s;
  }));
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ch, a: a.status, ah: H(a), b: b.status, bh: H(b), pl, list });
}
