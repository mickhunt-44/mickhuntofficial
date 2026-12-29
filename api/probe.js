// Temporary, preview only: does the channel page alone give the newest episode, as if the feeds had not caught up?
import { fromChannel } from '../src/lib/episodes.js';
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === 'production') return res.status(404).end();
  const s = Date.now(), found = await fromChannel(new Set());
  res.setHeader('Cache-Control', 'no-store'); res.status(200).json({ ms: Date.now() - s, found });
}
