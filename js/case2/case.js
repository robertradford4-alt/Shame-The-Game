// @ts-check
// Chapter 2: The Restaurant Visit. Everything the engine needs to run this chapter.
import { CLUES } from './clues.js';
import { SCENES } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'The Restaurant Visit',
  title: 'Chapter 2 · The Restaurant Visit',
  closedTitle: 'Chapter closed',
  summary:
    "Two weeks after the Belcourt, {angela} is gone. Detective Miller has a beach house in Malibu that was tossed top to bottom, a neighbor who saw {mendoza}, a missing {wayman}, and a photo from Tijuana. Work out what really happened at that beach house, then find Ricky at Peaches before {mendoza}'s people do.",
  firstBark: "Miller's buying, I'm listening. *(Click Miller to talk. The door takes you around town.)*",
  computerIntro: "PEACHES-NET v2.2\n\n{peaches}: New version. Same rules. Don't touch my keyboard.",
  nextText: 'Next: Chapter 3. {angela} is south of the border, {wayman} is in the wind, and two of {mendoza}\'s men are standing between you and the back door.',

  /** Shame starts at the Pelican Grill with Case 1's fee in the bank and the rent paid. */
  start: { scene: 'grill', money: 1540, heat: 2 },
  economy: { rentDay: null },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant' },
    sunny: { name: '{sunny}', title: 'Your old captain · on the phone' },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery' },
    ricky: { name: 'Ricky', title: "{mendoza}'s man" },
    bartender: { name: 'Bartender', title: 'Peaches' },
    wayman: { name: '{wayman}' },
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
    // the Belcourt's and Valentin's painted tags are relabeled for this chapter
    { id: 'grill', name: 'The Pelican Grill', scene: 'grill', x: 1194, y: 234, tag: { x: 24, y: 0, w: 240, h: 52, size: 20 },
      blurb: 'Waterfront diner · Miller mornings and afternoons', open: () => true },
    { id: 'wayman', name: "{wayman}'s spot", scene: 'wayman', x: 280, y: 662, blurb: 'Laundromat back room · nobody home', open: () => true },
    { id: 'peaches', name: 'Peaches', scene: 'peaches', x: 1072, y: 652, tag: { x: 32, y: -2, w: 250, h: 56, size: 22 },
      blurb: 'Bar on the waterfront', closedText: (g) => (g.has('T_ricky') ? 'Opens in the evening' : 'A waterfront bar. No reason to go yet.'),
      open: (g, t) => g.has('T_ricky') && (t === 2 || t === 3) },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'Was the beach house really a robbery?',
      hint: 'What did they take, and who was looking around first?',
      pairs: [['F1', 'S_neighbors']],
      result: "No. A search. {mendoza}'s people were hunting for something specific, and they didn't find it.",
    },
    D2: {
      question: 'Whose beach house is it?',
      hint: 'Follow the shells, and look at where they end.',
      pairs: [['T_shell', 'P1'], ['T_shell', 'W1']],
      result: '{angela}\'s. The shells end at a Tijuana P.O. box rented to "A. Fleur." She owned it under her Belcourt alias.',
    },
    D3: {
      question: "Who got there before {mendoza}?",
      hint: 'Somebody had a key, and the safe was opened by combination.',
      pairs: [['W1', 'F1'], ['W1', 'T_gone']],
      result: "{wayman}. He had a key to the place. Whatever {mendoza} wanted out of that safe, {wayman} took it first. Then he vanished.",
    },
    D4: {
      question: 'Why is Ricky looking for {wayman}?',
      hint: 'Who was {wayman} supposed to meet, and where?',
      visible: (g) => g.has('W2'),
      pairs: [['W2', 'T_ricky'], ['W2', 'T_salas']],
      result: "{wayman} set up a meeting with Ricky at Peaches. Thursday, ten o'clock. He never showed. Ricky's hunting him for {mendoza}.",
    },
  },

  /** Peaches' computer searches. Each takes one time block. */
  searches: [
    {
      id: 'beachhouse', label: 'Beach house owner', desc: 'Who owns 2214 Pelican Way?',
      if: (g) => g.has('F1'),
      give: 'T_shell',
      result: () => [
        'County assessor... 2214 PELICAN WAY, MALIBU',
        'OWNER OF RECORD: SEAVIEW HOLDINGS LLC',
        'SEAVIEW HOLDINGS: owned by THE MARISOL TRUST',
        'MARISOL TRUST: taxes paid by money order from',
        '  P.O. BOX 77, TIJUANA, B.C.',
        '  box rented to: "A. FLEUR"',
        '',
        '{peaches}: A. Fleur. Your ex has a beach house, Shame. I have a hot plate.',
      ],
    },
    {
      id: 'ricky', label: 'Ricky', desc: "{mendoza}'s man from the waterfront",
      if: (g) => g.has('T_ricky'),
      give: 'T_salas',
      result: () => [
        'Searching "Ricky" + waterfront + known associates...',
        'RICARDO "RICKY" SALAS, 29',
        '  priors: assault (dropped), assault (dropped)',
        '  employment: door staff, CLUB MIRAGE',
        '',
        "{peaches}: Club Mirage again. Everything bad in this city has a VIP list.",
      ],
    },
    {
      id: 'cantina', label: 'Cantina El Faro', desc: 'The bar in the Tijuana photo',
      if: (g) => g.has('P1'),
      result: () => [
        'CANTINA EL FARO, Avenida Revolución, Tijuana.',
        'Two blocks from the San Ysidro crossing.',
        'Rooms upstairs. Cash only. No questions.',
        '',
        "{peaches}: A bar with rooms upstairs two blocks from the border. She's not drinking there. She's waiting there.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: 'Hear Miller out at the Pelican Grill.', done: !!g.flag('miller_done') },
      { text: 'Work out what really happened at the beach house.', done: g.deduced('D1') },
      { text: "Search {wayman}'s spot. Miller only checked his apartment.", done: g.has('W1') && g.has('W2') },
      { text: 'Find out who got to the beach house before {mendoza}.', done: g.deduced('D3') },
      { text: 'Find Ricky at Peaches (evenings) and make him talk.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.flag('miller_done')) return "Miller came all the way down to the water to talk to you. Go finish listening. The Pelican Grill, mornings and afternoons. Order the pie.";
    if (!g.has('W1') || !g.has('W2')) return "Miller checked {wayman}'s apartment. Nobody checked the laundromat. That man kept his whole life between the washers and the tinfoil.";
    if (!g.has('T_shell')) return 'A beach house with no owner? Let me pull the property records. My computer. Carefully.';
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `Go to the board. Start with: "${open[1].question}"`;
    if (!g.flag('met_ricky')) return "Peaches opens in the evening. Order something cheap, sit two stools down from the leather jacket, and DON'T start a fight. I'm serious.";
    return "Ricky's scared of {mendoza}. So use that. Tell him what you know about the beach house. All of it.";
  },
};
