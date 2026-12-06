// @ts-check
// Chapter 5: The Twelfth Stone. Everything the engine needs to run this chapter. Script: story/Chapter-5-Script.md.
import { CLUES } from './clues.js';
import { SCENES, boardDone, setUp } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'The Twelfth Stone',
  title: 'Chapter 5 · The Twelfth Stone',
  closedTitle: 'Case closed',
  boardDone: "He's going to Diane's house, with her kids asleep upstairs. No. He's going where I tell him to go.",
  summary:
    "{mendoza} made bail on one piece of glass. The real twelfth Marisol stone is in the office fridge, in {peaches}' yogurt. Get it into Miller's evidence room before Thursday's 9 AM hearing, get Marcus Bell's family what {angela} meant them to have, and catch {mendoza} holding it.",
  firstBark: "Four carats in a yogurt cup and three days to the hearing. *(The board is on the wall. {peaches}' computer is hers again.)*",
  computerIntro: "PEACHES-NET v2.2 (now with a lock on the fridge)\n\n{peaches}: Every search takes a while. Don't hover.",
  nextText: "Mendoza is held without bail, Diane Bell has the reward, and a postcard from Cartagena is on your desk. Chapter 6 is coming.",
  /** Losses this chapter adds to the game-over screen. */
  loseText: {
    deadline: 'Thursday, 9:14 AM. The court agreed: a fairy tale. {mendoza} walked.',
    sold: 'You took the money. {mendoza} walked, and {peaches} went home.',
    escaped: 'He got in his car with the stone.',
  },

  /** Monday morning, five days after Rodeo Drive. The office is home again. */
  start: { scene: 'office', money: 2000, heat: 2, time: 0, clues: ['C_card'] },
  home: 'office',
  homeText: 'Morning at the office.',
  economy: { rentDay: null },
  /** The hearing is Thursday 9 AM: waking up on day 4 loses. */
  deadline: { day: 3, title: 'The hearing: Thursday, 9 AM', label: 'to the hearing', lose: 'deadline' },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant · owed a yogurt' },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery' },
    mendoza: { name: '{mendoza}', title: 'Out on bail' },
    mendozaSeated: { name: '{mendoza}', title: 'Out on bail' },
    ricky: { name: 'Ricky Salas', title: "{mendoza}'s last man" },
    celeste: { name: 'Celeste Valentin', title: 'Valentin & Co. · under subpoena' },
    lorraine: { name: 'Lorraine', title: 'Owns Peaches · the bar' },
    deacon: { name: 'Deacon', title: 'Works the door now' },
    wayman: { name: '{wayman}', title: 'The Castle · runs plates' },
    diane: { name: 'Diane Bell', title: "Marcus Bell's widow" },
    voss: { name: 'Harlan Voss', title: "{mendoza}'s lawyer · on TV" },
    anchor: { name: 'Channel 12 News', title: 'On TV' },
    narr: { name: '' },
  },

  clues: CLUES,
  scenes: SCENES,
  closeups: CLOSEUPS,
  conversations: CONVERSATIONS,
  cutscenes: CUTSCENES,
  audio: AUDIO,
  /** The Chapter 4 map. The Club Mirage and Pier 9 pins are relabeled for the Bell house and the ballfield. */
  map: 'assets/ui/map-ch4.webp',

  locations: [
    { id: 'office', name: 'Shame Investigations', scene: 'office', x: 260, y: 247, blurb: 'Wilshire Blvd · the office', open: () => true },
    { id: 'grill', name: 'The Pelican Grill', scene: 'grill', x: 1191, y: 234,
      blurb: 'Waterfront diner · Miller mornings and afternoons', closedText: 'Miller only eats breakfast and lunch here', open: (g, t) => t === 0 || t === 1 },
    { id: 'bell', name: 'The Bell house', scene: 'bell', x: 622, y: 390, tag: { x: 26, y: -44, w: 210, h: 48, size: 20 },
      blurb: 'South of Wilshire · Diane Bell', closedText: 'She teaches mornings. Go in the afternoon or evening.', open: (g, t) => t === 1 || t === 2 },
    { id: 'valentin', name: 'Valentin & Co.', scene: 'valentin', x: 1072, y: 652,
      blurb: 'Jeweler · Rodeo Drive · Celeste', closedText: 'Open afternoons and evenings', open: (g, t) => t === 1 || t === 2 },
    { id: 'peaches', name: 'Peaches', scene: 'peaches', x: 504, y: 811, statusX: 40, statusY: 44,
      blurb: 'Bar on the waterfront · Lorraine', closedText: 'Opens in the evening', open: (g, t) => t === 2 || t === 3 },
    { id: 'laundromat', name: "{wayman}'s Laundromat", scene: 'laundromat', x: 279, y: 662, blurb: 'The Castle · {wayman} runs plates', open: () => true },
    { id: 'field', name: 'Roxbury field', scene: 'field', x: 277, y: 799, statusX: -262, statusY: 56, tag: { x: 24, y: -14, w: 190, h: 44, size: 17 },
      blurb: 'Little League · midnight', closedText: (g) => (setUp(g) && g.flag('stone') ? 'At night. Leave in the evening.' : setUp(g) ? 'The stone is still in the fridge.' : 'Not yet. Nothing to see but dark towers.'),
      open: (g, t) => setUp(g) && g.flag('stone') && t === 3 },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: "Who's been parked across the street?",
      hint: 'A plate, and somebody who saw the man up close.',
      pairs: [['C_ricky', 'S_diane'], ['C_ricky', 'S_lorraine']],
      result: "Ricky Salas. He's working for {mendoza} again, and he's looking for the stone.",
    },
    D2: {
      question: 'Why did {mendoza} make bail?',
      hint: 'What did the lab find, and what does everyone want now?',
      pairs: [['C_lab', 'S_mendoza'], ['C_lab', 'S_miller']],
      result: "One paste stone. Without the real twelfth, Thursday's hearing kills the Marisol count and he walks.",
    },
    D3: {
      question: "How does Marcus's family get paid, clean?",
      hint: 'Somebody posted a reward a long time ago.',
      visible: (g) => g.has('C_reward') || g.has('S_reward'),
      pairs: [['C_reward', 'S_reward'], ['C_reward', 'C_card']],
      result: "Diane walks the stone into Miller's evidence room herself. The reward is hers, legally, with her name on the paperwork.",
    },
    D4: {
      question: 'Where and when will {mendoza} come for it?',
      hint: 'Who is he really after, and who is he telling?',
      visible: (g) => g.has('S_ricky'),
      pairs: [['S_ricky', 'S_angela'], ['S_ricky', 'S_diane']],
      result: 'The Bell house, Wednesday night. He thinks {angela} gave the stone to the widow.',
    },
  },

  /** Peaches' computer. Each search takes one time block. */
  searches: [
    {
      id: 'diane', label: 'Diane Bell', desc: "Marcus Bell's widow",
      result: () => [
        'BELL, DIANE, 39. Fourth grade, Roxbury Elementary.',
        'Widow of Marcus Bell. Two children: Marcus Jr. (11), Tasha (7).',
        '',
        "{peaches}: He coached the Little League. I sent a casserole. She sent the dish back clean, with a thank-you note. That's a good woman, Shame.",
      ],
    },
    {
      id: 'voss', label: 'Harlan Voss', desc: "{mendoza}'s lawyer",
      result: () => [
        'VOSS, HARLAN, Esq. 31 acquittals.',
        'Disbarred in Nevada, 1986. Reinstated 1987.',
        'Charges $900 an hour.',
        '',
        "{peaches}: Nine hundred dollars an hour. I'd take an hour off his hands. I'd take the whole afternoon.",
      ],
    },
    {
      id: 'hartwell', label: 'Hartwell & Lowe', desc: 'Underwriters, London',
      if: (g) => g.has('S_reward'),
      give: 'C_reward',
      result: () => [
        'HARTWELL & LOWE, Underwriters, London.',
        'Claim #89-0412. The Marisol Collection, Cartagena.',
        'Paid in full, 1990. Standing reward: 10% of recovered value.',
        'Claimant of record: the Marisol family.',
        '',
        '{peaches}: Ten percent. Shame. Ten percent of a diamond is a LOT of yogurt.',
      ],
    },
    {
      id: 'field', label: 'Roxbury Little League field', desc: 'City parks department',
      if: (g) => g.flag('heard_marcus'),
      result: () => [
        'ROXBURY PARK, LITTLE LEAGUE FIELD.',
        'Field lights out of service since April. Repair request denied.',
        'Equipment lockers in both dugouts. Home dugout locker registered to: COACH M. BELL.',
        '',
        "{peaches}: His name's still on the locker.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: 'Hear Miller out at the Pelican Grill.', done: g.has('C_lab') },
      { text: "Find out who's parked across the street.", done: g.deduced('D1') },
      { text: 'Meet Diane Bell.', done: g.flag('met_diane') },
      { text: 'Find a clean way to get the stone to Marcus\'s family.', done: g.deduced('D3') },
      { text: 'Answer every question on the board.', done: boardDone(g) },
      { text: 'Get Diane, Ricky and Miller in.', done: setUp(g) },
      { text: 'Take the stone out of the fridge, then go to the Roxbury field at night.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.has('C_lab')) return "Miller wants you at the Grill. Mornings and afternoons. He called twice. The second time he said please, and that scared me.";
    if (!g.has('C_car')) return "That brown car across the street. Look out the window, Shame. He's been there since Saturday. He waved at me once.";
    if (!g.flag('met_diane')) return "Marcus Bell's widow. Diane. She lives south of Wilshire. Afternoons or evenings, she teaches in the morning. Be nice. Be nicer than that.";
    if (!g.has('C_ricky')) return "{wayman} can run a partial plate on that rig of his. Take him the car. Don't touch anything that sparks.";
    if (!g.has('S_angela')) return "Celeste Valentin's got a subpoena and a lot of feelings. Afternoons and evenings. {mendoza} went to see her. I know because she called me to complain.";
    if (!g.has('S_reward')) return 'Those stones were insured, Shame. Rich people insure everything. Ask Celeste who paid.';
    if (!g.has('C_reward')) return 'Hartwell and Lowe. Let me look them up. Move.';
    if (!g.has('S_lorraine') && !g.has('S_ricky')) return "Lorraine at Peaches says a man in a maroon shirt drinks one whiskey for three hours. Evenings. Ask her who he calls.";
    if (!g.has('S_ricky')) return 'Ricky. Peaches, the bar, evenings. Bring the car, bring what Diane told you, bring what Lorraine heard. He folds. He always folds.';
    if (!g.flag('diane_in')) return "Diane doesn't want a diamond. Nobody wants a diamond somebody died for. Show her a way she doesn't have to keep it.";
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `The board, Shame. Start with: "${open[1].question}"`;
    if (!g.flag('ricky_turned')) return "Ricky's going to tell {mendoza} something. Make sure it's something you wrote.";
    if (!g.flag('miller_in')) return 'Call Miller. The phone. On your desk. The thing you never answer.';
    if (!g.flag('stone')) return "Go on. Take it out of my yogurt. I know it's in there. I've known for days.";
    return 'The Roxbury field. Tonight. Leave in the evening. And Shame? Come back.';
  },
};
