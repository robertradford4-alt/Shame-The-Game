// @ts-check
// Chapter 3: Cantina El Faro. Everything the engine needs to run this chapter. Script: story/Chapter-2-3-Script.md.
import { CLUES } from './clues.js';
import { SCENES, readyToGo } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'Cantina El Faro',
  title: 'Chapter 3 · Cantina El Faro',
  closedTitle: 'Chapter closed',
  boardDone: "That's every question. Tijuana. The office door, and don't look back.",
  summary:
    "Two of {mendoza}'s men walked into Peaches and gave you until Sunday to hand over \"all twelve pieces.\" {angela} stole {mendoza}'s diamonds, {wayman} stole them from her, and everybody is heading for the same bar in Tijuana. Find out where they'll be, and get there before {mendoza} does.",
  firstBark: "Twelve diamonds and a deadline. Let's go to work. *(The back exit leads to the alley. Sunday is the deadline.)*",
  computerIntro: 'PEACHES-NET v2.3\n\n{peaches}: Every search costs time. We do not HAVE time. Pick smart.',
  nextText: "Next: Chapter 4, \"The Exchange.\" {angela}, {wayman} and eleven diamonds in a car with a stuck horn, and every gun {mendoza} owns right behind them.",

  /** Same night Chapter 2 ended: Peaches, Night, Day 1 (a Thursday). */
  start: { scene: 'peaches', money: 1500, heat: 3, time: 3 },
  economy: { rentDay: null },
  /** Silk's deadline: Sunday is day 4. Waking up on day 5 loses. */
  deadline: { day: 4, title: "{mendoza}'s deadline: Sunday", label: 'to Sunday', lose: 'deadline' },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant' },
    lorraine: { name: 'Lorraine', title: 'Owns Peaches · the bar' },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery' },
    ricky: { name: 'Ricky', title: 'On a pay phone, somewhere' },
    silk: { name: 'Silk', title: "{mendoza}'s collections" },
    deacon: { name: 'Deacon', title: "{mendoza}'s muscle" },
    operator: { name: 'Servicios Faro', title: 'Recorded message' },
    angela: { name: '{angela}', title: 'A. Fleur' },
    wayman: { name: '{wayman}' },
    mendoza: { name: '{mendoza}' },
    narr: { name: '' },
  },

  clues: CLUES,
  scenes: SCENES,
  closeups: CLOSEUPS,
  conversations: CONVERSATIONS,
  cutscenes: CUTSCENES,
  audio: AUDIO,

  locations: [
    { id: 'office', name: 'Shame Investigations', scene: 'office', x: 266, y: 244, blurb: 'Wilshire Blvd · the office', open: () => true },
    { id: 'grill', name: 'The Pelican Grill', scene: 'grill', x: 1194, y: 234, tag: { x: 24, y: 0, w: 240, h: 52, size: 20 },
      blurb: 'Waterfront diner · Miller mornings and afternoons', closedText: 'Miller only eats breakfast and lunch here', open: (g, t) => t === 0 || t === 1 },
    { id: 'peaches', name: 'Peaches', scene: 'peaches', x: 1072, y: 652, tag: { x: 32, y: -2, w: 250, h: 56, size: 22 },
      blurb: 'Bar on the waterfront · Lorraine', closedText: 'Opens in the evening', open: (g, t) => t === 2 || t === 3 },
    { id: 'pier', name: 'Pier 9', scene: 'pier', x: 280, y: 662, tag: { x: 26, y: -2, w: 230, h: 56, size: 22 },
      blurb: "San Pedro marina · slip 9", closedText: (g) => (g.has('C_slip') ? 'Closed at that hour' : 'Just a marina. No reason to go.'),
      open: (g) => g.has('C_slip') },
    { id: 'mirage', name: 'Club Mirage', scene: 'mirage', x: 700, y: 470, pin: '#c0267a', tag: { x: 26, y: -28, w: 230, h: 52, size: 21 },
      blurb: "{mendoza}'s club · the staff door", closedText: (g) => (g.has('C_match') ? 'Staff door opens at night. Leave in the evening.' : "{mendoza}'s club. Not without a reason."),
      open: (g, t) => g.has('C_match') && t === 3 },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'How many stones did {mendoza} lose?',
      hint: 'Silk said a number. Look up what he was counting.',
      pairs: [['S_silk', 'C_marisol']],
      result: 'Twelve. The Marisol stones, stolen in Cartagena in 1989. {angela} took them from {mendoza}.',
    },
    D2: {
      question: "Who set the beach house safe's combination?",
      hint: 'Who changed the lock, and who did they trust with it?',
      pairs: [['C_lock', 'C_note'], ['C_lock', 'S_ricky']],
      result: '{angela}. She changed it three months ago and gave it to {wayman}. He was her inside man, and he kept the stones.',
    },
    D3: {
      question: 'Why is {mendoza} letting Shame live?',
      hint: 'What does {mendoza} still not have, and who can find it?',
      pairs: [['S_lead', 'S_ricky'], ['S_lead', 'C_pickup']],
      result: '{wayman} has eleven stones and {angela} has the twelfth. {mendoza} needs both, and Shame is the only one who can find her.',
    },
    D4: {
      question: 'Where will they all be on Sunday?',
      hint: "{wayman} left word. Where does it point?",
      visible: (g) => g.has('C_note'),
      pairs: [['C_note', 'C_faro'], ['C_note', 'C_ticket']],
      result: 'Cantina El Faro, Tijuana. Sunday. {wayman} is bringing the stones to {angela}.',
    },
  },

  /** Peaches' computer searches. Each takes one time block. */
  searches: [
    {
      id: 'marisol', label: 'Twelve stones', desc: 'Matched diamonds, old European cut',
      if: (g) => g.has('S_silk'),
      give: 'C_marisol',
      result: () => [
        'Searching stolen gems: "twelve" + "old European cut"...',
        '1989. CARTAGENA, COLOMBIA.',
        'THE MARISOL STONES: twelve matched diamonds,',
        '  approx. 4 carats each. Stolen from the Marisol family.',
        '  NEVER RECOVERED.',
        '',
        "{peaches}: One of your old-European-cut diamonds walked into Valentin & Co. two weeks ago. And the beach house belongs to the MARISOL Trust. I'm good at this. Say it.",
      ],
    },
    {
      id: 'bay9', label: '"Bay 9"', desc: "From Ricky's matchbook",
      if: (g) => g.has('C_match'),
      give: 'C_slip',
      result: () => [
        'Searching "Bay 9" / "Slip 9", Los Angeles harbor...',
        'PIER 9 MARINA, SAN PEDRO.',
        'SLIP 9: leased monthly, cash, to "W. SATO."',
        '  vessel: LUCKY STATIC, 28 ft cabin cruiser',
        '',
        "{peaches}: W. Sato. That is exactly the kind of dumb alias {wayman} would pick.",
      ],
    },
    {
      id: 'faro', label: 'Servicios Faro', desc: 'The answering service',
      if: (g) => g.has('C_faro'),
      result: () => [
        'SERVICIOS FARO, Av. Revolución 1120, Tijuana.',
        'Same building as CANTINA EL FARO.',
        'One client on the books: P.O. BOX 77.',
        '',
        "{peaches}: That's the A. Fleur box. Your ex has an answering machine in a bar. I have voicemail I'm afraid of.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: 'Find out what Ricky dropped in the alley behind Peaches.', done: g.has('C_match') },
      { text: 'Call the number on the Room 1114 mirror (the Polaroid at the office).', done: g.has('C_faro') },
      { text: 'Hear Miller out at the Pelican Grill.', done: g.has('S_lead') && g.has('C_lock') },
      { text: "Find {wayman}'s boat.", done: g.has('C_note') },
      { text: 'Work out where everyone will be on Sunday (the board).', done: readyToGo(g) },
      { text: 'Get to Tijuana by Sunday night.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.has('C_match')) return "Ricky ran out the back of that bar like his pants were on fire. Men like that drop things. Go look in the alley behind Peaches.";
    if (!g.has('C_marisol')) return 'Twelve pieces. Let me look that up. My computer. Hands off.';
    if (!g.has('C_faro')) return "You've had that woman's phone number on a Polaroid for two weeks. CALL IT. It's on your desk. I dusted around it.";
    if (!g.has('C_slip')) return 'Bay 9. Let me run it. Something tells me it isn\'t a parking spot.';
    if (!g.has('S_lead') || !g.has('C_lock')) return "Miller eats at the Pelican Grill mornings and afternoons. Ask him about the safe. Ask him about Sunday.";
    if (!g.has('C_note')) return "Go see that boat. Pier 9. And take a flashlight. And a better attitude.";
    if (g.flag('ricky_will_call') && !g.flag('ricky_called')) return "Ricky's going to call this office tonight. Be here. Evenings, Shame. Not at the bar.";
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `Go to the board. Start with: "${open[1].question}"`;
    return "You know where they'll be. Tijuana. The office door, Shame. Go. Before I change my mind and chain you to the radiator.";
  },
};
