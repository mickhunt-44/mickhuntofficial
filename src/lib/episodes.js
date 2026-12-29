// Recent episodes for the podcast page, read from the show's own full-episode playlist on YouTube.
// No key and no upkeep: when a full episode goes into the playlist, it shows up on the page.
// The page is built with a list in it, then asks /api/episodes for anything newer.
export const PLAYLIST = 'PLdLD8VrQMLodikfMIXNfvLLF8NptCbVhk';
export const FEED = `https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST}`;
export const SHOW = 6;

// Full episodes that went up on the channel but not into the playlist. Safe to leave here: doubles are dropped.
const ALSO = [
  { id: 'X3o9NAhrtq0', date: '2026-12-24', title: 'His Own Team Told Him Why He Never Got Promoted | Keith Wyche' },
];
// Shown only when YouTube can't be reached.
const LAST_KNOWN = [
  { id: '-3BnqXewGls', date: '2026-12-28', title: 'Les Brown: The MICK Factor and Why Average Is Over | Mick Unplugged' },
  { id: 'kFkw4jKDiFs', date: '2026-12-21', title: 'Morgan Housel: Would You Still Want It If Nobody Could See It? | Mick Unplugged Re-Release' },
  { id: 'J_OaQL48DMk', date: '2026-12-17', title: 'Tom Maas: He Turned Down $25 Million, Then Built RumChata Into a Legend | Mick Unplugged' },
  { id: 'aKZpwWlmILY', date: '2026-12-14', title: 'Iyanla Vanzant: Unlocking Inner Peace | Mick Unplugged' },
  { id: 'sfq025GZL1I', date: '2026-12-10', title: 'Alok Chanani: Built for the Trades | Mick Unplugged' },
];

const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// "Les Brown: Why Average Is Over | Mick Unplugged" and "Why He Never Got Promoted | Keith Wyche" both give a guest and a topic.
export function split(title) {
  const parts = title.split('|').map((p) => p.trim()).filter((p) => p && !/^(the )?mick unplugged\b/i.test(p));
  const head = parts[0] || title;
  if (parts.length > 1) return { guest: parts[1], topic: head };
  const m = head.match(/^([^:]{2,40}):\s+(.+)$/);
  return m ? { guest: m[1], topic: m[2] } : { guest: '', topic: head };
}

export function parse(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const get = (tag) => (e.match(new RegExp(`<${tag}>([^<]*)<`)) || [])[1] || '';
    return { id: get('yt:videoId'), date: get('published').slice(0, 10), title: unescape(get('title')) };
  }).filter((e) => /^[\w-]{11}$/.test(e.id) && e.title && !/#shorts|\btrailer\b/i.test(e.title));
}

const finish = (list) => {
  const seen = new Set();
  return [...list, ...ALSO]
    .filter((e) => !seen.has(e.id) && seen.add(e.id))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, SHOW)
    .map((e) => ({ id: e.id, date: e.date, ...split(e.title) }));
};

export async function latestEpisodes() {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(String(res.status));
    const list = parse(await res.text());
    if (list.length < 3) throw new Error('short feed');
    return { live: true, episodes: finish(list) };
  } catch {
    return { live: false, episodes: finish(LAST_KNOWN) };
  }
}
