// The newest full episodes, as JSON. Vercel keeps the answer for half an hour and
// serves the last good one while it checks YouTube again, so visitors never wait on YouTube.
import { latestEpisodes } from '../src/lib/episodes.js';

export default async function handler(req, res) {
  const { live, episodes } = await latestEpisodes();
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  // A failed look is kept for one minute only, so a hiccup never sticks.
  res.setHeader('Vercel-CDN-Cache-Control', live ? 's-maxage=1800, stale-while-revalidate=86400, stale-if-error=604800' : 's-maxage=60');
  res.status(200).json({ live, episodes });
}
