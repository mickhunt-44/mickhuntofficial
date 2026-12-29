// Recent full episodes for the podcast page, read live from the show's YouTube. No key, no upkeep.
// Two lists are read together: the full-episode playlist, and the channel's own long uploads (YouTube keeps Shorts out of that one).
// So an episode shows even when nobody adds it to the playlist. Clips and trailers are left out by how long they run.
// New episodes drop Monday and Thursday, 6 AM Eastern. keepFor() below makes sure no saved answer outlives a drop.
const CHANNEL = 'UCqYod2zZV6mRkJ06jFHLQzg';
const FEEDS = ['PLdLD8VrQMLodikfMIXNfvLLF8NptCbVhk', 'UULF' + CHANNEL.slice(2)]
  .map((id) => `https://www.youtube.com/feeds/videos.xml?playlist_id=${id}`);
export const SHOW = 6;
const FULL = 15 * 60;            // seconds: anything shorter is a clip
const DROP = { days: ['Mon', 'Thu'], at: 6 * 3600, watch: 3 * 3600 };

// Shown only when YouTube can't be reached while the site is being built.
const LAST_KNOWN = [
  { id: '-3BnqXewGls', date: '2026-12-28', title: 'Les Brown: The MICK Factor and Why Average Is Over | Mick Unplugged' },
  { id: 'X3o9NAhrtq0', date: '2026-12-24', title: 'His Own Team Told Him Why He Never Got Promoted | Keith Wyche' },
  { id: 'kFkw4jKDiFs', date: '2026-12-21', title: 'Morgan Housel: Would You Still Want It If Nobody Could See It? | Mick Unplugged Re-Release' },
  { id: 'J_OaQL48DMk', date: '2026-12-17', title: 'Tom Maas: He Turned Down $25 Million, Then Built RumChata Into a Legend | Mick Unplugged' },
  { id: 'aKZpwWlmILY', date: '2026-12-14', title: 'Iyanla Vanzant: Unlocking Inner Peace | Mick Unplugged' },
  { id: 'sfq025GZL1I', date: '2026-12-10', title: 'Alok Chanani: Built for the Trades | Mick Unplugged' },
];

const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

// The clock in New York, daylight saving included.
const clock = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
export function eastern(when) {
  const p = Object.fromEntries(clock.formatToParts(when).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, day: p.weekday.slice(0, 3), sec: +p.hour * 3600 + +p.minute * 60 + +p.second };
}

// How many seconds an answer may be kept. Ten minutes as a rule, never past the next 6 AM drop,
// and one minute at a time on a drop morning until that day's episode is in.
export function keepFor(now, newest) {
  const e = eastern(now);
  if (!DROP.days.includes(e.day)) return 600;
  if (e.sec < DROP.at) return Math.min(600, DROP.at - e.sec);
  return e.sec < DROP.at + DROP.watch && newest !== e.date ? 60 : 600;
}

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
    const up = new Date(get('published'));
    return { id: get('yt:videoId'), up, date: isNaN(up) ? '' : eastern(up).date, title: unescape(get('title')) };
  }).filter((e) => /^[\w-]{11}$/.test(e.id) && e.date && e.title && !/#shorts|\btrailer\b/i.test(e.title));
}

// What a video's own page says: how long it runs, its title and when it went up. Remembered, since none of it changes.
const known = new Map();
async function look(id) {
  if (known.has(id)) return known.get(id);
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${id}&hl=en`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const html = await res.text();
    if (/"isUpcoming":true/.test(html)) return { sec: 0 };   // a premiere that has not aired yet
    const get = (re) => (html.match(re) || [])[1] || '';
    const sec = +get(/"lengthSeconds":"(\d+)"/);
    if (!sec) return null;
    const up = new Date(get(/itemprop="datePublished" content="([^"]+)"/));
    const v = { sec, up, title: unescape(get(/<meta name="title" content="([^"]*)"/)) };
    known.set(id, v);
    return v;
  } catch { return null; }
}
// YouTube's feeds can run up to fifteen minutes behind. The channel page doesn't, so on a drop morning
// the newest videos there are checked too, until that day's episode is in.
export async function fromChannel(have) {
  try {
    const res = await fetch('https://www.youtube.com/@MickUnpluggedPodcast/videos?hl=en', { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const ids = [...new Set([...(await res.text()).matchAll(/"videoId":"([\w-]{11})"/g)].map((m) => m[1]))].slice(0, 4).filter((id) => !have.has(id));
    const seen = await Promise.all(ids.map(async (id) => ({ id, ...(await look(id)) })));
    return seen.filter((v) => v.sec >= FULL && v.title && !isNaN(v.up)).map((v) => ({ id: v.id, up: v.up, date: eastern(v.up).date, title: v.title }));
  } catch { return []; }
}
// Went up in the 6 AM hour on a drop day: the tie-breaker when YouTube won't say how long a video runs.
const onDrop = (up) => { const e = eastern(up); return DROP.days.includes(e.day) && e.sec >= DROP.at && e.sec < DROP.at + 3600; };

const read = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if (!res.ok) throw new Error(String(res.status));
  const list = parse(await res.text());
  if (!list.length) throw new Error('empty feed');
  return list;
};
const byDate = (a, b) => (b.up || 0) - (a.up || 0) || b.date.localeCompare(a.date);
const finish = (list) => list.sort(byDate).slice(0, SHOW).map((e) => ({ id: e.id, date: e.date, ...split(e.title) }));

export async function latestEpisodes(now = new Date()) {
  const [listed, uploads] = (await Promise.allSettled(FEEDS.map(read))).map((r) => r.value || []);
  const have = new Set(listed.map((e) => e.id));
  // Only uploads newer than the sixth listed episode can make the page, so only those are looked up.
  const floor = [...listed].sort(byDate)[SHOW - 1]?.up || 0;
  const extra = await Promise.all(uploads.filter((e) => !have.has(e.id) && e.up > floor).map(async (e) => {
    const v = await look(e.id);
    return (v ? v.sec >= FULL : onDrop(e.up)) ? e : null;
  }));
  const all = [...listed, ...extra.filter(Boolean)];
  // keepFor() says one minute only while a drop is due and not in yet.
  if (all.length && keepFor(now, all.sort(byDate)[0].date) === 60) all.push(...await fromChannel(new Set([...listed, ...uploads].map((e) => e.id))));
  if (all.length < SHOW) return { live: false, episodes: finish([...LAST_KNOWN]) };
  return { live: true, episodes: finish(all) };
}
