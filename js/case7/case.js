// @ts-check
// Chapter 7: Closing Argument. Everything the engine needs to run this chapter. Script: story/Chapter-7-Script.md.
import { CLUES } from './clues.js';
import { SCENES, boardDone, setUp } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'Closing Argument',
  title: 'Chapter 7 · Closing Argument',
  closedTitle: 'Case closed',
  boardDone: 'He never touched anything. Not the stones, not the boy, not the courier. Thirty years of other people\'s hands. All I need is one sentence out of his own mouth.',
  summary:
    "Harlan Voss planned the 1989 Marisol robbery, sent {mendoza} to Room 1114, and leaves for Grand Cayman on Thursday at 6 AM. He's offered $250,000 for the torn photograph. Prove it, then get him to say it, on tape, on the Belcourt roof.",
  firstBark: "Four days, one torn photograph, and a lawyer who's never lost. *(The board is on the wall. {peaches}' computer works. Somebody kicked it, but it works.)*",
  computerIntro: "PEACHES-NET v3.0 (survived a burglary)\n\n{peaches}: Real internet, Shame. No screaming. I missed it so much I almost cried.",
  nextText: 'Voss is in a cell, Tomás is going home, and the phone is ringing about a horse in Malibu. Thanks for playing.',
  /** Losses this chapter adds to the game-over screen. */
  loseText: {
    deadline: 'Thursday, 6 AM. The plane left Van Nuys. They said he waved.',
    money: 'You cashed the check. Tomás went home, and in September he went off the walls of San Ignacio.',
    walked: 'He walked to the main elevator. The wire got all of it. None of it was a crime.',
    burned: 'Beverly Hills police picked you up on Rodeo Drive. You spent Wednesday night four blocks from the Belcourt.',
  },

  /** Monday morning, the office tossed over the weekend. */
  start: { scene: 'office', money: 2000, heat: 2, time: 0, clues: ['C_left', 'C_right'] },
  home: 'office',
  homeText: 'Morning at the office.',
  economy: { rentDay: null },
  /** The plane is Thursday 6 AM: waking up on day 4 loses. */
  deadline: { day: 3, title: 'The plane: Thursday, 6 AM', label: 'to the plane', lose: 'deadline' },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant · her diary was read' },
    angela: { name: '{angela}', title: 'Angela Marisol · in hiding at Peaches' },
    tomas: { name: 'Tomás Marisol', title: 'Talking again' },
    voss: { name: 'Harlan Voss', title: 'Voss & Associates · retiring' },
    silk: { name: 'Silk', title: 'Silas Kincaid · drives for Voss' },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery' },
    mendoza: { name: '{mendoza}', title: "Men's Central Jail · pleads Thursday" },
    mendozaSeated: { name: '{mendoza}', title: "Men's Central Jail · pleads Thursday" },
    diane: { name: 'Diane Bell', title: "Marcus Bell's widow" },
    celeste: { name: 'Celeste Valentin', title: 'Valentin & Co.' },
    wayman: { name: '{wayman}', title: 'The Castle · darkroom' },
    nico: { name: 'Nico', title: 'Night concierge · the Belcourt' },
    lorraine: { name: 'Lorraine', title: 'Owns Peaches · the bar' },
    deacon: { name: 'Deacon', title: 'On the door' },
    deaconTee: { name: 'Deacon', title: 'On the door' },
    ortega: { name: 'Captain Rafael Ortega', title: 'Cartagena · long distance' },
    anchor: { name: 'Channel 12 News', title: 'On TV' },
    narr: { name: '' },
  },

  clues: CLUES,
  scenes: SCENES,
  closeups: CLOSEUPS,
  conversations: CONVERSATIONS,
  cutscenes: CUTSCENES,
  audio: AUDIO,
  /** The Chapter 4 map. The Club Mirage and Pier 9 pins are relabeled for the Bell house and the jail; the Belcourt gets a drawn pin. */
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
      blurb: 'Bar on the waterfront · Angela and Tomás upstairs', closedText: 'Lorraine opens at noon', open: (g, t) => t >= 1 },
    { id: 'laundromat', name: "{wayman}'s Laundromat", scene: 'laundromat', x: 279, y: 662, blurb: 'The Castle · {wayman} has a darkroom', open: () => true },
    { id: 'jail', name: "Men's Central Jail", scene: 'jail', x: 277, y: 799, statusX: -262, statusY: 56, tag: { x: 24, y: -14, w: 230, h: 44, size: 16 },
      blurb: 'Visiting room · {mendoza}', closedText: (g) => (g.flag('jail_pass') ? 'Visiting hours are afternoons' : 'You need somebody to put you on the visitor list'),
      open: (g, t) => t === 1 && g.flag('jail_pass') },
    { id: 'belcourt', name: 'Hotel Belcourt', scene: 'lobby', x: 1250, y: 440, pin: '#c9a24a', statusX: -330, statusY: 40, tag: { x: 24, y: -24, w: 210, h: 44, size: 18 },
      blurb: 'The lobby · Nico, evenings and nights', closedText: (g) => (boardDone(g) ? 'Leave in the afternoon or evening.' : 'Nico works evenings. Leave in the afternoon.'),
      open: (g, t) => t === 2 || (t === 3 && boardDone(g)) },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'Who told {mendoza} where the safe was?',
      hint: 'Who walked through the house with a clipboard?',
      pairs: [['C_policy', 'S_angela_list'], ['C_policy', 'S_mendoza_knew']],
      result: 'He walked through the Marisols\' house with a clipboard and wrote down which painting the safe was behind. For the insurance company. Then he gave the list to {mendoza}.',
    },
    D2: {
      question: 'Where did the London money go?',
      hint: 'Follow £2.1 million out of Hartwell & Lowe.',
      pairs: [['C_deed', 'S_diane_panama'], ['C_deed', 'C_trust']],
      result: '£2.1 million to the Fideicomiso Marisol, Panama. The trust closes in 1991. The same year, FM Holdings of Panama buys 9440 Wilshire. He\'s been practicing law in a building made of their money.',
    },
    D3: {
      question: 'Whose hand is in the photograph?',
      hint: 'One picture, torn in two. One ring.',
      visible: (g) => g.has('C_whole'),
      pairs: [['C_whole', 'C_ledger'], ['C_whole', 'S_celeste_ring']],
      result: "One picture, torn in two. One ring, cut by Celeste's father, sold to Harlan Voss for cash. The hand on Señor Marisol's shoulder is his.",
    },
    D4: {
      question: 'Why is Voss leaving now?',
      hint: 'When does the plane leave, and what happens three hours later?',
      visible: (g) => g.has('C_flight'),
      pairs: [['C_flight', 'S_mendoza_plea'], ['C_flight', 'C_offer']],
      result: 'The plane leaves at six. {mendoza} pleads at nine and takes the whole twelve years on himself. By lunchtime Voss is the only man in this story who isn\'t in a cell, and he\'s on a beach.',
    },
  },

  /** Peaches' computer. Each search takes one time block. */
  searches: [
    {
      id: 'voss', label: 'Harlan Voss', desc: 'Voss & Associates',
      result: () => [
        'VOSS, HARLAN, Esq. Voss & Associates, 9440 Wilshire Blvd.',
        'Disbarred Nevada 1986, reinstated 1987. Notable clients: R. Mendoza (2001).',
        'Society pages: Voss to retire to Grand Cayman. Farewell party at the Belcourt, Wednesday.',
        '',
        "{peaches}: He's throwing himself a party. For leaving. Who does that?",
      ],
    },
    {
      id: 'wilshire', label: '9440 Wilshire', desc: 'County property records',
      give: 'C_deed',
      result: () => [
        'LOS ANGELES COUNTY PROPERTY RECORDS.',
        '9440 Wilshire Blvd. Purchased 1991 by FM Holdings S.A., Panamá. Price: $3,400,000.',
        'Sole tenant: Voss & Associates.',
        '',
        "{peaches}: FM Holdings. FM. Fideicomiso Marisol, Shame. He bought his office with their money. He's been going to work in their house for ten years.",
      ],
    },
    {
      id: 'trust', label: 'Fideicomiso Marisol', desc: 'Registered trusts, Cartagena',
      give: 'C_trust',
      result: () => [
        'FIDEICOMISO MARISOL. Registered Cartagena, 1988. Trustee: "H. V."',
        'Received £2,100,000 from Hartwell & Lowe, London, 1990.',
        'Dissolved 1991. Balance: zero.',
        '',
        '{peaches}: "H. V." He didn\'t even make up a name. He just made it shorter.',
      ],
    },
    {
      id: 'silas', label: 'Silas Kincaid', desc: 'Arrest records',
      if: (g) => g.flag('silk_plate'),
      result: () => [
        'KINCAID, SILAS. Phoenix, 1995: assault, dismissed.',
        'Phoenix, 1997: assault, dismissed. Phoenix, 2001: none.',
        '',
        "{peaches}: Two arrests, both dismissed. He's either very innocent or very well-lawyered. And I think I know which lawyer.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: 'Find out what Voss did in 1988.', done: g.deduced('D1') },
      { text: 'Follow the insurance money.', done: g.deduced('D2') },
      { text: 'Put the two halves of the photograph together, and name the hand.', done: g.deduced('D3') },
      { text: 'Find out why Voss is leaving now.', done: g.deduced('D4') },
      { text: 'Set it up: a wire, Tomás, Silk, the meeting, and a way onto the roof.', done: setUp(g) },
      { text: 'The Belcourt roof, Wednesday at midnight. Get him to say it.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.has('S_angela_list')) return "{angela}'s upstairs at Peaches. She's been through everything twice. Ask her what she remembers about the American. Afternoons on.";
    if (!g.has('C_deed') && !g.has('C_trust')) return "That money went somewhere, Shame. Let me look up who owns his building. I'm good at buildings.";
    if (!g.has('C_whole')) return '{wayman} has a darkroom in the back. Two halves of one photo. Take him both.';
    if (!g.flag('jail_pass') && !g.has('S_mendoza_knew')) return 'Miller can get you in to see {mendoza}. The Grill, mornings or afternoons. Bring him something he wants.';
    if (!g.has('C_policy')) return "Diane Bell talked to the London insurance man last month. Call her first, she'll find the paperwork. Then go see her.";
    if (!g.has('C_ledger') && !g.has('S_celeste_ring')) return "{angela} said Valentin made his ring. Celeste keeps her father's books like they're Bibles.";
    if (!g.has('C_flight')) return "{wayman} hears everything with those antennas. Ask him where a Gulfstream is going.";
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `The board, Shame. Start with: "${open[1].question}"`;
    if (!g.flag('wired')) return "Miller said he needs it on tape. Call him, or catch him at the Grill. Let him tape something to you.";
    if (!g.flag('tomas_in')) return 'Tomás. Ask him. Nicely. He gets to say no.';
    if (!g.flag('silk_out')) return "That black car outside Peaches in the evening. Get in it. Bring the whole photograph.";
    if (!g.flag('meeting_set')) return 'Call Voss. Tell him you\'re coming. Don\'t sound happy about it, he\'ll get suspicious.';
    if (!g.flag('on_list')) return "Nico's on the door at the Belcourt, evenings. You're going to need a valet vest and a reason to be on that roof.";
    return 'The Belcourt, Wednesday night. Be in the lobby by midnight. And Shame? Call by one.';
  },
};
