// Mick's frameworks. Each one gets its own page at /frameworks/<slug>.
// "parts" render as the framework's pillars. "use" is the practical drill.

export const FRAMEWORKS = [
  {
    slug: 'the-human-standard',
    name: 'The Human Standard',
    badge: 'New for 2026',
    short: 'What leaders still owe their people when a machine can do more of the work.',
    def: "The Human Standard is Mick Hunt's framework for leading in the age of AI. It names what leaders still owe each other when a machine can do more of the work: understanding what we say, exercising judgment, caring about the person affected, and owning the consequences.",
    body: [
      'AI raised the floor. A first draft, a summary, a forecast, a polished slide: the machine can hand any of them to anyone in seconds. That is good news. It is also a mirror. When everybody can sound smart, sounding smart stops being the job.',
      'So the question changes. It is no longer "can we use AI?" It is "as technology becomes more capable, what will we demand of ourselves?" The Human Standard is the answer Mick teaches leadership teams to write down and hold each other to.',
      "This is not a talk about checking the robot's homework. That is too small. The promise is a culture where AI raises people's capability, not just their presentation.",
    ],
    parts: [
      { name: 'Understanding', text: 'If your name is on it, you can explain it. No forwarding what you cannot defend.' },
      { name: 'Judgment', text: 'The machine gives options. The leader makes the call and can say why.' },
      { name: 'Care', text: 'Somebody is on the other end of every output. Think about them before you hit send.' },
      { name: 'Ownership', text: 'The consequence is yours, not the tool\'s. "The AI said so" is not an answer.' },
    ],
    use: [
      'Pick one workflow your team now runs through AI.',
      'For each of the four standards, write what "good" looks like in one sentence.',
      'Review the next five outputs against those sentences, together, out loud.',
    ],
    related: ['ai-leadership'],
  },
  {
    slug: 'the-bed-has-got-to-go',
    video: 'https://youtu.be/149onkvOWTM',
    name: 'The B.E.D. Has Got to Go',
    short: 'Rewrite your beliefs. Eliminate your excuses. Make bold decisions.',
    def: "The B.E.D. Has Got to Go is Mick Hunt's framework for personal and organizational change. B.E.D. stands for Beliefs, Excuses and Decisions. It teaches that most people do not get rid of their B.E.D., they just remake it: same mattress, same sheets, pulled tight to look good for visitors.",
    body: [
      'At ten years old, Mick sat on the edge of his bed, watching his mother cry. He was handed a belief (kids do not fix this), he had every excuse available, and he made a decision anyway. He did not ask for leadership. It was handed to him.',
      'Most organizations "transform" by remaking the bed. New system, same beliefs. New comp plan, same excuses. New org chart or AI tool, same indecision. Nothing changes because nothing underneath changed.',
      'A belief says "we\'re fine." An excuse says "not right now." A decision says "here is what we are doing, and by when." The B.E.D. framework works through all three in that order, and it ends with receipts, not intentions.',
    ],
    parts: [
      { name: 'Beliefs', text: 'Every outdated belief was true once. That is why nobody questions it. An outdated belief is an expired truth, not a lie.' },
      { name: 'Excuses', text: 'We make excuses when nothing feels like it is on the line. The cost is invisible: the opportunity you did not work never sends you an email.' },
      { name: 'Decisions', text: 'Indecision is a decision. Somebody is always watching, so the moment you do not decide, you have told them that you did.' },
    ],
    use: [
      'Write one belief your team holds that used to be true.',
      'Write the excuse you hear most when that belief gets challenged.',
      'Make one decision, with a number and a date. Bring the receipt next week.',
    ],
    quote: 'You cannot lead forward while lying in the bed of your past.',
  },
  {
    slug: 'lead-loud',
    name: 'Lead Loud',
    short: 'Decide Loud. Say It Loud. Prove It Loud.',
    def: "Lead Loud is Mick Hunt's framework for visible, accountable leadership. It has three moves: Decide Loud, Say It Loud and Prove It Loud. Leading loud is not about volume. It is about leaving no doubt about where you stand and what you will deliver.",
    body: [
      'Quiet leadership has a cost nobody budgets for. When a leader decides in private, explains in fragments and delivers without showing the work, the team fills the silence with guesses. Guesses turn into politics.',
      'Lead Loud is the opposite. Make the call where people can see it. Say it so plainly it cannot be misquoted. Then prove it in public, on a timeline people can check.',
    ],
    parts: [
      { name: 'Decide Loud', text: 'Make the call in the open. A decision nobody heard is a rumor.' },
      { name: 'Say It Loud', text: 'One sentence your newest hire could repeat. If it needs a slide deck, it is not clear yet.' },
      { name: 'Prove It Loud', text: 'Show the receipts on a date the team can hold you to. Credibility is built in public.' },
    ],
    use: [
      'Name one decision you have been carrying privately.',
      'Write it as one sentence with a date attached.',
      'Say it to your team this week, and put the follow-up on the calendar while you are in the room.',
    ],
  },
  {
    slug: 'the-dependability-standard',
    name: 'The Dependability Standard',
    short: 'Capacity. Capability. Clarity. Consistency. What is it like to depend on you?',
    def: "The Dependability Standard is Mick Hunt's framework for building people and teams others can count on. It asks one question, 'What is it like to depend on you?', and answers it with four measures: Capacity, Capability, Clarity and Consistency. It anchors his Built to Win keynote.",
    body: [
      'Talent gets you noticed. Dependability gets you trusted with more. The best teams in sports and business are not built on the most gifted people. They are built on the people everyone else can count on when it matters.',
      'The Dependability Standard turns that into something you can measure. Score yourself on the four Cs, then ask the people who depend on you to score you too. The gap is your development plan.',
    ],
    parts: [
      { name: 'Capacity', text: 'Can you take on the load without dropping something else? Capacity is energy, time and margin.' },
      { name: 'Capability', text: 'Do you have the skill to do it well, or are you hoping effort covers the gap?' },
      { name: 'Clarity', text: 'Do the people around you know what you will do, by when, and what done looks like?' },
      { name: 'Consistency', text: 'Do they get the same you on Monday morning and Friday afternoon, in the win and in the loss?' },
    ],
    use: [
      'Score yourself 1 to 10 on each of the four Cs.',
      'Ask two people who depend on you to score you, privately.',
      'Work on the C with the biggest gap for the next 30 days.',
    ],
    tool: 'standard-calculator',
  },
  {
    slug: 'the-70-percent-rule',
    name: 'The 70% Rule',
    short: 'You only ever need 70% of the information to make a decision.',
    def: "The 70% Rule is Mick Hunt's decision principle: you only ever need about 70% of the information to make a responsible decision. Waiting for 100% means you never decide. 70% is enough to be responsible, not enough to be comfortable, and that gap is the job.",
    body: [
      'Leaders rarely fail from deciding wrong. They fail from deciding late. Every week you wait for certainty, somebody on your team is stuck waiting for you, and the market does not wait at all.',
      'The 70% Rule gives you a line. When you have enough to be responsible, you decide. The remaining 30% is what you learn by moving. If it turns out wrong, you correct it fast, in the open.',
    ],
    parts: [
      { name: 'Enough to be responsible', text: 'You know the goal, the main risks and who is affected. That is the 70%.' },
      { name: 'Not enough to be comfortable', text: 'The discomfort is not a warning sign. It is what deciding feels like.' },
      { name: 'Correct in public', text: 'Set a checkpoint when you decide. If the new 30% changes the answer, change it out loud.' },
    ],
    use: [
      'List what you know and what you are still waiting on.',
      'If you have the goal, the risks and the people covered, decide today.',
      'Put a checkpoint on the calendar to review the call.',
    ],
    tool: 'decision-making',
  },
  {
    slug: 'the-mick-factor',
    name: 'The MICK Factor',
    short: 'Mindset to dominate. Invest in yourself. Character. Keep going.',
    def: "The MICK Factor is Mick Hunt's foundational mindset framework, a name coined by Les Brown. It stands for a Mindset to dominate, Investing in yourself, Character that holds under pressure, and the discipline to Keep going when most people quit.",
    body: [
      'Les Brown gave it the name. Mick built it into a daily filter: four non-negotiables that decide whether you take the harder right or the easier wrong.',
      'None of the four are talents. All four are choices you make again every morning. That is the point.',
    ],
    parts: [
      { name: 'Mindset to dominate', text: 'Not to compete. To set the standard others measure against.' },
      { name: 'Invest in yourself', text: 'Your skills compound or they decay. There is no neutral.' },
      { name: 'Character', text: 'Who you are when the pressure is on and nobody is clapping.' },
      { name: 'Keep going', text: 'Most people quit right before it works. Do not be most people.' },
    ],
    use: ['Pick the letter you are weakest at this month.', 'Write one daily behavior that proves it.', 'Track it for 30 days without missing two in a row.'],
  },
  {
    slug: 'the-power-of-because',
    name: 'The Power of BECAUSE',
    short: 'Replace "why" with BECAUSE. "Why" invites doubt. BECAUSE forces a stand.',
    def: "The Power of BECAUSE is Mick Hunt's framework for purpose-driven performance. It replaces the question 'why' with the word BECAUSE. 'Why' invites doubt, while BECAUSE forces a stand. Leaders, sellers and teams anchor every decision and sacrifice to a BECAUSE that is bigger than the moment.",
    body: [
      'Everybody has heard "find your why." The problem is that "why" is a question, and questions can be argued with at 5 a.m. when the alarm goes off.',
      'BECAUSE is an answer. "I do this BECAUSE my mother cried on the edge of a bed and I promised her." You cannot argue with that. It runs deeper than why, and it is the spine of How to Be a Good Leader When You\'ve Never Had One.',
    ],
    parts: [
      { name: 'Name it', text: 'Finish the sentence "I do this BECAUSE..." with something specific, not a slogan.' },
      { name: 'Attach it', text: 'Tie your hardest recurring task to it. The BECAUSE is for the hard days, not the easy ones.' },
      { name: 'Share it', text: 'A team that knows each other\'s BECAUSE stops judging and starts covering for each other.' },
    ],
    use: ['Write your BECAUSE in one sentence.', 'Put it where you will see it before your hardest task.', 'Ask each person on your team for theirs.'],
  },
  {
    slug: 'equip-360',
    name: 'E.Q.U.I.P. 360',
    short: 'Emotional Quotient Under Intelligent Pressure. 4 leadership families, 20 identity types.',
    def: 'E.Q.U.I.P. 360 is the leadership assessment Mick Hunt built from the ground up. The name stands for Emotional Quotient Under Intelligent Pressure. It sorts leaders into four families (Regulators, Connectors, Drivers and Strategists), each with five Leadership Identity Types, for 20 in all, and produces Individual, Team Leader and Team Overview reports.',
    body: [
      'Most assessments tell you who you are on a calm Tuesday. E.Q.U.I.P. 360 is built to show who you become under pressure, because that is the version of you your team actually experiences.',
      'It is the foundation of Mick\'s company-exclusive leadership programs, and the B.E.D. framework comes out of it.',
    ],
    parts: [
      { name: 'Regulators', text: 'Leaders who steady the room. Composure is their currency.' },
      { name: 'Connectors', text: 'Leaders who move people through relationships and trust.' },
      { name: 'Drivers', text: 'Leaders who move people through pace, standards and results.' },
      { name: 'Strategists', text: 'Leaders who move people through clarity, systems and foresight.' },
    ],
    use: ['Take the assessment as a team, not as individuals in isolation.', 'Review the Team Overview together.', 'Pair opposite families on your next hard project.'],
    cta: { href: '/programs/team-development', label: 'Bring E.Q.U.I.P. 360 to your team' },
  },
  {
    slug: 'four-leadership-traits',
    name: 'The Four Leadership Traits',
    short: 'Always present. Speak less but say more. Know your team. Know when to move the stool.',
    def: "The Four Leadership Traits are Mick Hunt's core behaviors of leaders people follow: Always Present, Speak Less but Say More, Know Your Team Better Than They Know Themselves, and Know When to Move the Stool.",
    body: [
      'These four traits run underneath Mick\'s keynotes and leadership programs. They are simple to say and hard to live, which is why most leaders skip them.',
    ],
    parts: [
      { name: 'Always present', text: 'Presence is not attendance. People know when you are in the room and somewhere else.' },
      { name: 'Speak less but say more', text: 'Every extra word dilutes the one that matters.' },
      { name: 'Know your team better than they know themselves', text: 'See the potential before they do, and name it.' },
      { name: 'Know when to move the stool', text: 'Growth needs a little discomfort. Great leaders know when to take away the support.' },
    ],
    use: ['Pick one trait for this week.', 'Ask one person on your team how you are doing on it.', 'Listen without defending.'],
  },
  {
    slug: 'the-emotion-of-leadership',
    video: 'https://youtu.be/Ulo5-5pAg1A',
    name: 'The Emotion of Leadership',
    short: 'Lead yourself before you lead anyone else.',
    def: "The Emotion of Leadership is Mick Hunt's framework for leading through emotional self-mastery. It teaches that performance, trust and culture flow from the emotions a leader regulates in themselves first. Leaders learn to recognize triggers, choose response over reaction, and use composure as a tool.",
    body: [
      'Your team does not take its cues from your words. It takes them from your face in the first ten seconds of bad news.',
      'The Emotion of Leadership treats composure as a skill you train, not a personality you were born with.',
    ],
    parts: [
      { name: 'Recognize', text: 'Know your triggers before they show up in a meeting.' },
      { name: 'Regulate', text: 'Breath, tone and pace, in that order.' },
      { name: 'Respond', text: 'Choose the response that serves the team, not the one that relieves you.' },
    ],
    use: ['List your top three triggers at work.', 'Script your first sentence for each.', 'Practice it before you need it.'],
  },
  {
    slug: 'the-emotion-of-sales',
    name: 'The Emotion of Sales',
    short: 'Win on connection. Stop closing on pressure.',
    def: "The Emotion of Sales is Mick Hunt's sales framework that teaches sellers to win on connection rather than pressure. Reps learn to diagnose the emotion driving the buyer (fear, ambition, fatigue, pride), reflect it back without manipulation, and tie the close to the buyer's truth.",
    body: ['People buy with emotion and defend with logic. Sellers who only bring logic lose to sellers who understand what the buyer is feeling and why.'],
    parts: [
      { name: 'Diagnose', text: 'Fear, ambition, fatigue or pride. Name what is driving the buyer.' },
      { name: "Surface the buyer's truth", text: 'The real reason behind the deal is rarely said on the first call.' },
      { name: 'Close with conviction', text: 'Sell from your BECAUSE, not a script.' },
    ],
    use: ['On your next three calls, write down the emotion you heard.', 'Ask one question that surfaces it directly.', 'Tie your next step to it.'],
  },
  {
    slug: 'performing-when-it-matters-most',
    name: 'Performing Optimally When It Matters Most',
    short: 'Engineer the moments that decide the quarter, the deal and the season.',
    def: "Performing Optimally When It Matters Most is Mick Hunt's framework for high-stakes execution. Leaders engineer their preparation, regulate their physiology, and rehearse the exact behaviors needed under pressure, replacing hope with a repeatable routine.",
    body: ['Pressure does not create character. It reveals preparation. The leaders who look calm in the big moment rehearsed it long before it arrived.'],
    parts: [
      { name: 'Prepare', text: 'Know the moments that decide the outcome and prepare for those, not for everything.' },
      { name: 'Regulate', text: 'Have a physical routine for when your heart rate climbs.' },
      { name: 'Rehearse', text: 'Practice the exact words and actions, out loud, before game day.' },
    ],
    use: ['Name the next moment that will decide your quarter.', 'Write the first two minutes of it.', 'Rehearse it twice before it happens.'],
    tool: 'pressure-test',
  },
  {
    slug: 'small-things-all-things',
    name: 'How You Do Small Things Is How You Do All Things',
    short: 'Standards are not set in big moments. They are exposed by them.',
    def: "How You Do Small Things Is How You Do All Things is Mick Hunt's framework for building elite standards through everyday behavior. The way a person handles inboxes, handoffs, eye contact and follow-through is the way they will handle a board seat, a million-dollar deal or a crisis.",
    body: [
      'Mick learned this watching mentors handle the things nobody was watching: the unanswered email, the handoff, the thank-you note, the eye contact in the elevator. The way they did the small stuff was identical to the way they ran their companies.',
      'There is no separate version of you that shows up in the boardroom. There is only the version you have been practicing all day.',
    ],
    parts: [
      { name: 'Audit', text: 'List the small behaviors your team sees from you every day.' },
      { name: 'Raise', text: 'Pick the one that is below the standard you expect from others.' },
      { name: 'Repeat', text: 'Standards are habits. Make it automatic before you ask it of anyone else.' },
    ],
    use: ['Audit your last ten emails for response time and tone.', 'Fix the one pattern you would not accept from your team.', 'Hold it for 30 days.'],
  },
];

export const bySlug = Object.fromEntries(FRAMEWORKS.map((f) => [f.slug, f]));
