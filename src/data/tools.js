// Free leadership tools. Quiz-style tools are defined as data and run by QuizTool.astro.

export const TOOLS = [
  { slug: 'pressure-test', name: 'Leadership Pressure Test', short: '10 high-stakes scenarios. Find out how you really lead when everything is on the line.', time: '6 minutes', kind: 'Assessment', framework: 'performing-when-it-matters-most' },
  { slug: 'ei-gap-report', name: 'EI Gap Report', short: '12 real situations. See where your emotional intelligence is serving you and where it is costing you.', time: '8 minutes', kind: 'Assessment', framework: 'the-emotion-of-leadership' },
  { slug: 'leadership-assessment', name: 'The B.E.D. Check', short: 'Is it a belief, an excuse or a decision holding you back? 12 statements, one honest answer.', time: '4 minutes', kind: 'Assessment', framework: 'the-bed-has-got-to-go' },
  { slug: 'standard-calculator', name: 'Dependability Score', short: 'Capacity, capability, clarity, consistency. What is it like to depend on you?', time: '2 minutes', kind: 'Scorecard', framework: 'the-dependability-standard' },
  { slug: 'decision-making', name: 'The 70% Decision Tool', short: 'Stuck on a decision? Find out if you already know enough to make it.', time: '3 minutes', kind: 'Decision tool', framework: 'the-70-percent-rule' },
  { slug: 'time-leak-calculator', name: 'Time Leak Calculator', short: 'What unclear priorities, slow decisions and rework are costing your team in hours and dollars.', time: '2 minutes', kind: 'Calculator', framework: 'lead-loud' },
  { slug: 'sales-comp-calculator', name: 'Sales Comp Calculator', short: 'See what your reps earn at every level of performance, and what it costs you per dollar sold.', time: '3 minutes', kind: 'Calculator', framework: 'the-emotion-of-sales' },
];

export const toolBySlug = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));

// ---------- Pressure Test ----------
// Each option maps to one pressure style. Owner is the target.
export const PRESSURE = {
  styles: {
    owner: { name: 'The Owner', text: 'You decide with enough information, say it plainly and take the consequence. Under pressure, people move toward you. Your risk: carrying too much yourself. Keep building leaders who can make these calls without you.' },
    controller: { name: 'The Controller', text: 'Under pressure you grab the wheel. Things get done, fast, but your team learns to wait for you and stops thinking. Your growth move: decide the outcome, then let someone else own the how.' },
    pleaser: { name: 'The Protector', text: 'Under pressure you protect relationships first. People feel cared for, but hard truths arrive late and standards slip. Your growth move: say the last 10%, kindly and early.' },
    waiter: { name: 'The Waiter', text: 'Under pressure you wait for more information. You are rarely wrong, but you are often late, and late is its own kind of wrong. Your growth move: the 70% Rule. Decide when you have enough to be responsible.' },
  },
  questions: [
    { q: 'Your top performer tells you, two hours before a board presentation, that the numbers in your deck are wrong.', o: [['Pull the slide, tell the board plainly what changed and when you will have the right number.', 'owner'], ['Rebuild the numbers yourself in the next two hours. Nobody else will get it right.', 'controller'], ['Thank them and present it anyway. You can clarify later without embarrassing the team.', 'pleaser'], ['Ask the board to move the meeting so you can verify everything.', 'waiter']] },
    { q: 'A client threatens to leave unless you fire the account manager they are frustrated with.', o: [['Take over the account personally until it is stable.', 'controller'], ['Hear the client out, find the real issue, and tell them what you will change and what you will not.', 'owner'], ['Move the account manager quietly to keep everyone happy.', 'pleaser'], ['Ask for a few weeks to review the relationship before responding.', 'waiter']] },
    { q: 'Two of your senior leaders disagree publicly in a team meeting. The room goes silent.', o: [['Shut it down and tell them to take it offline.', 'controller'], ['Smooth it over with a joke and move to the next topic.', 'pleaser'], ['Name the disagreement, decide who owns the call, and set a time to close it.', 'owner'], ['Table it until you can gather more input.', 'waiter']] },
    { q: 'A new AI tool could cut a process from two days to two hours. Your team is nervous about it.', o: [['Roll it out now. They will adapt.', 'controller'], ['Wait until the team feels ready.', 'pleaser'], ['Commission a full evaluation before deciding anything.', 'waiter'], ['Pilot it with one team, set the standard for checking the work, and decide in 30 days.', 'owner']] },
    { q: 'You are 20% behind target with six weeks left in the quarter.', o: [['Tell the team exactly where you are, pick the three moves that matter, and assign owners today.', 'owner'], ['Take the biggest deals yourself.', 'controller'], ['Avoid adding stress. Encourage the team and hope for a strong finish.', 'pleaser'], ['Run a deeper analysis of why you are behind first.', 'waiter']] },
    { q: 'A loyal long-time employee is no longer performing at the level the role needs.', o: [['Keep giving it time. They have earned some grace.', 'pleaser'], ['Have the honest conversation this week, with the standard, the gap and a clear timeline.', 'owner'], ['Quietly move their work to someone else.', 'controller'], ['Document everything for a few more months before acting.', 'waiter']] },
    { q: 'Your boss makes a decision you believe is wrong, and your team is looking at you.', o: [['Disagree with your boss privately and directly, then commit to the decision in front of the team.', 'owner'], ['Tell your team you disagree too.', 'pleaser'], ['Do it your own way and let the results speak.', 'controller'], ['Say nothing until you see how it plays out.', 'waiter']] },
    { q: 'A mistake from your team made it to a customer. Nobody has told you who made it.', o: [['Find out who did it.', 'controller'], ['Own it with the customer, fix it, then fix the process with the team.', 'owner'], ['Apologize and move on. Nobody needs to feel worse.', 'pleaser'], ['Investigate fully before saying anything to the customer.', 'waiter']] },
    { q: 'You have a big opportunity on the table, but only about 70% of the information you want.', o: [['Wait for the rest. You do not like gambling.', 'waiter'], ['Decide, set a checkpoint, and adjust if the rest of the information changes the answer.', 'owner'], ['Go all in immediately. Speed wins.', 'controller'], ['Ask the team to vote so nobody feels left out.', 'pleaser']] },
    { q: 'It is 9 p.m. A team member texts that they are overwhelmed and thinking about quitting.', o: [['Tell them to sleep on it and talk tomorrow.', 'waiter'], ['Take work off their plate tonight so they feel better.', 'pleaser'], ['Call them, listen first, and agree on one concrete change before tomorrow.', 'owner'], ['Remind them what is due this week and that you are counting on them.', 'controller']] },
  ],
};

// ---------- EI Gap Report ----------
// Each option is scored 0 to 3. Three questions per dimension.
export const EI = {
  dims: {
    aware: { name: 'Self-awareness', tip: 'Before your next hard meeting, name the emotion you walked in with. Out loud if you can. You cannot regulate what you have not noticed.' },
    regulate: { name: 'Emotional regulation', tip: 'Build a ten-second routine: breath, tone, pace. Practice it in easy moments so it is there in the hard ones.' },
    empathy: { name: 'Empathy under stress', tip: 'When pressure rises, ask one more question than feels comfortable before you respond. People tell you what they need when you leave room for it.' },
    social: { name: 'Social navigation', tip: 'Map who influences the decision, not just who makes it. Then talk to them before the meeting, not during it.' },
  },
  questions: [
    { d: 'aware', q: 'A colleague says your feedback in a meeting came across as harsh. You did not mean it that way.', o: [['Explain what you actually meant.', 1], ['Ask what specifically landed that way, and listen.', 3], ['Decide they are being too sensitive.', 0], ['Apologize but privately think it was fine.', 1]] },
    { d: 'aware', q: 'You notice you have been short with your team all week.', o: [['Assume it is stress and push through.', 1], ['Figure out what is driving it and tell the team you have noticed.', 3], ['You probably have not been. They would have said something.', 0], ['Try to be nicer next week.', 2]] },
    { d: 'aware', q: 'You get defensive when a peer questions your numbers.', o: [['Recognize the trigger, pause, and ask what they are seeing.', 3], ['Defend your numbers harder. You know they are right.', 0], ['Let it go and fix it quietly later.', 1], ['Bring in data to prove your point.', 1]] },
    { d: 'regulate', q: 'Your largest client sends an angry email copying your CEO.', o: [['Reply immediately to set the record straight.', 0], ['Wait, call the client first, then send a short written follow-up.', 3], ['Forward it to your team asking who caused this.', 0], ['Draft a reply and have someone else review it first.', 2]] },
    { d: 'regulate', q: 'In a meeting, someone takes credit for your idea.', o: [['Call it out right there.', 1], ['Stay calm, build on the idea in the meeting, and address it with them one-on-one after.', 3], ['Say nothing and resent it.', 0], ['Complain to a colleague afterwards.', 0]] },
    { d: 'regulate', q: 'A project you championed fails publicly.', o: [['Own it, share what you learned, and propose what is next.', 3], ['Explain the factors that were outside your control.', 1], ['Avoid talking about it and hope it fades.', 0], ['Take it personally and pull back for a while.', 0]] },
    { d: 'empathy', q: 'A usually strong performer misses two deadlines in a row.', o: [['Remind them of the deadlines and the impact.', 1], ['Ask how they are doing before you talk about the work.', 3], ['Give the work to someone else.', 0], ['Wait to see if it happens a third time.', 0]] },
    { d: 'empathy', q: 'During layoffs, a remaining team member asks if they are next.', o: [['Tell them not to worry about it.', 0], ['Tell them what you know, what you do not, and when you will know more.', 3], ['Change the subject to the work ahead.', 0], ['Say you cannot discuss it.', 1]] },
    { d: 'empathy', q: 'A customer is rude to one of your frontline people in front of you.', o: [['Step in, take over the conversation, and check on your team member after.', 3], ['Let your team member handle it. It is their job.', 0], ['Side with the customer to calm things down.', 0], ['Talk to your team member about it next week.', 1]] },
    { d: 'social', q: 'You need buy-in from a department head who does not report to you.', o: [['Escalate to their boss.', 0], ['Understand what they are measured on and show how this helps them win.', 3], ['Send a detailed email with your proposal.', 1], ['Go ahead without them and ask forgiveness later.', 0]] },
    { d: 'social', q: 'A new leader joins your peer group and seems guarded.', o: [['Give them time. They will open up.', 1], ['Invite them to lunch and ask what they need to be successful.', 3], ['Focus on your own team.', 0], ['Tell them how things really work around here.', 1]] },
    { d: 'social', q: 'Your team and another team blame each other for a missed launch.', o: [['Defend your team. They did their part.', 0], ['Bring both teams together around what happened, not who did it.', 3], ['Let the executives sort it out.', 0], ['Talk privately with the other team lead to agree on one story.', 2]] },
  ],
};

// ---------- The B.E.D. Check ----------
// Agreement 1 to 5. Higher means that letter is holding you back.
export const BED = {
  letters: {
    B: { name: 'Beliefs', text: 'Your biggest drag is an expired truth: something that used to be true and still runs your decisions. Ask: "When did we last test this?"' },
    E: { name: 'Excuses', text: 'Your biggest drag is "not right now." You know what needs to happen, but nothing feels like it is on the line. Make the cost visible: what does waiting cost this month?' },
    D: { name: 'Decisions', text: 'Your biggest drag is indecision. Remember, indecision is a decision, and somebody is watching. Use the 70% Rule and decide this week.' },
  },
  questions: [
    ['B', 'Our way of doing things has worked for years, so there is no real reason to change it.'],
    ['E', 'I know what needs to change, but now is not the right time.'],
    ['D', 'I wait until I am certain before I make important calls.'],
    ['B', 'People in my role are not really expected to lead.'],
    ['E', 'That decision is above my pay grade.'],
    ['D', 'There are decisions on my plate that have been there for more than a month.'],
    ['B', 'Our retention or results are good enough that we do not need to worry.'],
    ['E', 'We would move faster if we had more budget, more people or better tools.'],
    ['D', 'I often ask for more data when I already know what I would do.'],
    ['B', 'AI is something we can wait on until it settles down.'],
    ['E', 'I have a good reason every time something important slips.'],
    ['D', 'My team sometimes does not know where I stand until it is too late.'],
  ],
};
