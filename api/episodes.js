// The newest full episodes, as JSON. Vercel keeps each answer for as long as keepFor() allows and no longer:
// nothing saved before a Monday or Thursday 6 AM Eastern drop is ever served after it.
import { keepFor, latestEpisodes } from '../src/lib/episodes.js';

export default async function handler(req, res) {
  const { live, episodes } = await latestEpisodes();
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  // A failed look is kept for one minute only, so a hiccup never sticks.
  res.setHeader('Vercel-CDN-Cache-Control', `s-maxage=${live ? keepFor(new Date(), episodes[0].date) : 60}`);
  res.status(200).json({ live, episodes });
}
