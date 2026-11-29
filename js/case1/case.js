// @ts-check
// Case 1: The Rodeo Drive Sighting. Everything the engine needs to run this case.
import { CLUES } from './clues.js';
import { SCENES } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'The Rodeo Drive Sighting',
  title: 'Case 1 · The Rodeo Drive Sighting',
  nextText: 'Next: Chapter 2, "The Restaurant Visit." Two weeks later. {angela} is gone, a Malibu beach house has been torn apart, and {wayman} has stopped answering his door.',
  summary:
    'Marcus Bell, a jewelry courier, was found dead in the service stairwell of the Hotel Belcourt at 9:40 PM. Downtown calls it a fall. {sunny} doesn\'t. The same night, on the same block: {angela}, back in town after years gone. Find out what really happened to Marcus, then call {sunny} with a theory you can prove.',
  firstBark: "Two grand, a dead courier, and my ex in a white hat. Let's go to work. *(Click things to look closer. The door takes you around town.)*",
  computerIntro: "PEACHES-NET v2.1\n\n{peaches}: Don't touch my keyboard. Tell me what you need and I'll find it. Every search takes a while, so pick smart.",

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant' },
    sunny: { name: '{sunny}', title: 'Your old captain · on the phone' },
    pruitt: { name: 'Gil Pruitt', title: 'Head of security, Hotel Belcourt' },
    nico: { name: 'Nico Barros', title: 'Night concierge' },
    celeste: { name: 'Celeste Valentin', title: 'Valentin & Co., Rodeo Drive' },
    dez: { name: 'Dez', title: 'Valet. Actor.' },
    wayman: { name: '{wayman}', title: 'Knows things' },
    daniels: { name: 'Officer Daniels', title: 'Beverly Hills PD' },
    angela: { name: '{angela}' },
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
    { id: 'hotel', name: 'Hotel Belcourt', scene: 'lobby', x: 1194, y: 234, blurb: 'Where Marcus died', open: () => true },
    { id: 'valentin', name: 'Valentin & Co.', scene: 'showroom', x: 1072, y: 652, blurb: 'Jeweler · Rodeo Drive', closedText: 'Open afternoons and evenings', open: (g, t) => t === 1 || t === 2 },
    { id: 'wayman', name: "Wayman's spot", scene: 'wayman', x: 280, y: 662, blurb: 'Laundromat back room', closedText: 'Only around at night', open: (g, t) => t === 3 },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'Did Marcus really fall?',
      hint: 'The scene and the time. What does the body say?',
      pairs: [['C1', 'C2']],
      result: 'No. He was killed around 9:12 and dragged to where he was found.',
    },
    D2: {
      question: 'Who was Marcus delivering to?',
      hint: 'Where was he going, and who was waiting?',
      pairs: [['C4', 'C5']],
      result: '"A. Fleur" in Room 1114. He had her key card and her diamond.',
    },
    D3: {
      question: 'Who is "A. Fleur"?',
      hint: 'Something she left behind, and someone who saw her leave.',
      visible: (g) => g.deduced('D2'),
      pairs: [['C6', 'C8'], ['C6', 'T_registry']],
      result: '{angela}. And she checked out before Marcus died.',
    },
    D4: {
      question: 'Who could kill him without being seen?',
      hint: 'Who controls what the cameras see, and who opened that door?',
      pairs: [['C3', 'C7'], ['S_pruitt', 'C7']],
      result: 'Gil Pruitt. He shut off the cameras and opened the stairwell door at 9:08.',
    },
    D5: {
      question: 'Who is Pruitt working for?',
      hint: 'Follow the money.',
      visible: (g) => g.deduced('D4'),
      pairs: [['C9', 'T_wayman'], ['C9', 'T_nico'], ['T_nico', 'T_mirage'], ['T_wayman', 'T_mirage'], ['C9', 'T_mirage']],
      result: "Club Mirage. Which means {mendoza}'s people.",
    },
  },

  theory: {
    labels: { who: 'Who did it', how: 'How', why: 'Why' },
    who: [
      { id: 'pruitt', label: 'Gil Pruitt, head of security' },
      { id: 'nico', label: 'Nico Barros, night concierge' },
      { id: 'celeste', label: 'Celeste Valentin, the jeweler' },
      { id: 'angela', label: '{angela}' },
      { id: 'nobody', label: 'Nobody. It really was an accident.' },
    ],
    how: [
      { id: 'staged', label: 'Shut off the cameras, used his key card on the stairwell door at 9:08, killed Marcus around 9:12 and staged a fall' },
      { id: 'slipped', label: 'Marcus slipped on the stairs in the dark' },
      { id: 'argued', label: 'An argument in Room 1114 that ended on the stairs' },
      { id: 'lobby', label: 'Robbed in the lobby, then dumped in the stairwell' },
    ],
    why: [
      { id: 'mirage', label: "Paid by Club Mirage ({mendoza}) to find whoever had the diamond" },
      { id: 'insurance', label: 'An insurance scam on the stone' },
      { id: 'love', label: 'Jealousy. A love triangle' },
      { id: 'robbery', label: 'A plain robbery for the stone' },
    ],
    answer: { who: 'pruitt', how: 'staged', why: 'mirage' },
    support: { who: ['D4'], how: ['D1', 'D4'], why: ['D5'] },
    replies: {
      win: [
        "Pruitt. A hotel cop on {mendoza}'s payroll. Yeah. That'll stick.",
        "I'll have him picked up tonight. Two grand, like I said. Don't spend it all on that suit.",
      ],
      wrong: "That's not a theory, Shame. That's a guess with a nice haircut.",
      partial: "You're close. But close gets lawyers paid, not killers locked up.",
      unbacked: "You might be right. But 'might' doesn't hold up. Get it on the board first. Prove every piece.",
    },
    hints: {
      who: 'Who could get into that stairwell with nobody seeing? Think about who controls what people see.',
      how: 'The scene tells you how. Look at those stairs again, and look at the time.',
      why: 'Somebody paid for this. Follow the money back to whoever wanted that diamond.',
    },
  },

  /** Peaches' computer searches. Each takes one time block. */
  searches: [
    {
      id: 'marcus', label: 'Marcus Bell', desc: 'Background on the victim',
      result: () => [
        'Marcus Bell, 41. Courier, Valentin & Co., six years.',
        'No record. Married, two kids. Coaches Little League.',
        'Bonded and insured. Carried high-value stones for Rodeo Drive shops.',
        '',
        '{peaches}: He was a good guy. His family deserves an answer.',
      ],
    },
    {
      id: 'keycards', label: 'Belcourt staff key card logs', desc: "Who opened which door, and when",
      if: (g) => g.has('C3'),
      give: 'C7',
      result: () => [
        "Accessing Belcourt building system... (don't ask)",
        'SERVICE STAIRWELL DOOR, LOBBY LEVEL:',
        '  20:55  HOUSEKEEPING-07',
        '  21:08  MASTER CARD: G. PRUITT',
        '  21:47  BHPD (temporary)',
        '',
        '{peaches}: Nine-oh-eight. Mister "I never left my chair."',
      ],
    },
    {
      id: 'fleur', label: 'A. Fleur', desc: 'Who is the guest in Room 1114?',
      if: (g) => g.has('C5') || g.has('T_registry'),
      give: 'T_fleur',
      result: () => [
        'Searching DMV, credit, utilities...',
        "A. FLEUR: driver's license issued 3 weeks ago.",
        'No credit history. No address history. No past.',
        'Good paper. Expensive paper.',
        '',
        '{peaches}: Fake ID, a real good one. "Fleur" means flower, by the way. She is NOT subtle.',
      ],
    },
    {
      id: 'mirage', label: 'Club Mirage', desc: 'Who owns it?',
      if: (g) => g.has('C9') || g.has('T_wayman'),
      give: 'T_mirage',
      result: () => [
        'Club Mirage, 9400 block of Sunset.',
        'Owner of record: Palisade Leisure Group.',
        'Palisade Leisure Group: registered agent is a lawyer who also represents...',
        '  ...{mendoza}.',
        '',
        '{peaches}: So the club is his. Whoever paid Nico works for him.',
      ],
    },
  ],

  objectives(g) {
    return [
      { text: 'Look at the stairwell where Marcus died.', done: !!g.flag('visited:stairwell') },
      { text: 'Find out what Marcus was carrying.', done: g.has('C5') },
      { text: 'Find out who was staying in Room 1114.', done: g.deduced('D3') },
      { text: 'Work out who could have killed Marcus without being seen.', done: g.deduced('D4') },
      { text: 'Find out who is paying for all this.', done: g.deduced('D5') },
      { text: 'Call {sunny} from the office phone with a theory you can prove.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.flag('visited:lobby')) return "The courier died at the Belcourt. Maybe go look where it happened? Door's right there. It opens. That's how doors work.";
    if (!g.has('C1')) return 'Did you look at those stairs? Like, LOOK look? Get close.';
    if (!g.flag('bag_open')) return "That cop won't let you near the evidence? Call {sunny}. That's what he's for. Phone's on your desk.";
    if (!g.has('C2') || !g.has('C4')) return 'You got into the evidence bag and came back without checking everything? Go back. Check his socks. I\'m serious.';
    if (!g.has('C3')) return 'Hotel security keeps a log. Security guys go on rounds in the afternoon. Just saying.';
    if (!g.has('C5')) return 'That jeweler on Rodeo knows exactly what Marcus was carrying. Make her say it. Show her something she can\'t explain.';
    if (!g.has('G1')) return "You've got a room key. Use it, genius. Elevators are in the lobby.";
    if (!g.has('C6')) return "You found a glass with lipstick on it? Bring it here. Let a woman look at it.";
    if (!g.has('C8') || !g.has('T_dez')) return 'Valets see everything, and they work evenings. Go talk to the kid out front.';
    if (!g.has('C7')) return "Want me to pull the hotel's key card logs? Use my computer. Carefully.";
    if (!g.has('C9')) return 'Somebody paid somebody. That concierge was sweating, right? Catch him in his lie.';
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `Go to the board. Start with: "${open[1].question}"`;
    return "That's everything. Call {sunny}. Tell him what we got. And don't get cute.";
  },
};
