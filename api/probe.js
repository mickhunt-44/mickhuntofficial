// Temporary, preview only.
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === 'production') return res.status(404).end();
  const out = {};
  for (const [k, u] of Object.entries({ videos: 'https://www.youtube.com/@MickUnpluggedPodcast/videos?hl=en', feed: 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFqYod2zZV6mRkJ06jFHLQzg' })) {
    const s = Date.now(), r = await fetch(u), h = await r.text();
    out[k] = { status: r.status, ms: Date.now() - s, kb: Math.round(h.length / 1024), headers: Object.fromEntries([...r.headers].filter(([n]) => /cache|age|date|expires|modified/i.test(n))), ids: [...new Set([...h.matchAll(/(?:"videoId":"|<yt:videoId>)([\w-]{11})/g)].map((m) => m[1]))].slice(0, 6), lens: [...h.matchAll(/"(?:simpleText|text)":"(\d+:\d\d(?::\d\d)?)"/g)].map((m) => m[1]).slice(0, 6) };
  }
  res.setHeader('Cache-Control', 'no-store'); res.status(200).json(out);
}
