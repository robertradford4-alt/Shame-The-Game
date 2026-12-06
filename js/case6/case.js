// @ts-check
// Chapter 6: The Walled City. Everything the engine needs to run this chapter. Script: story/Chapter-6-Script.md.
import { CLUES } from './clues.js';
import { SCENES, boardDone, setUp } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

/** Painted-pin stand-in: a drawn pin and a paper tag with the place name. */
const TAG = (w) => ({ x: 24, y: -24, w, h: 44, size: 18 });

export const CASE = {
  name: 'The Walled City',
  title: 'Chapter 6 · The Walled City',
  closedTitle: 'Case closed',
  city: 'Cartagena',
  boardDone: 'Twelve years {angela} chased the driver. The man in the back seat never even got his shoes dirty.',
  summary:
    "Cartagena. Captain Ortega arrested {angela} in her family's old house and puts her on the Friday 6 AM flight to Los Angeles, in his custody. Find out who was really behind the 1989 robbery, find out what happened to Tomás Marisol, and get {angela} off that plane before she disappears on the way to it.",
  firstBark: "Three days. Then a plane, and a captain who \"wouldn't want anything to happen to her.\" *(The board is in my suitcase. {peaches} has the lobby computer.)*",
  computerIntro: "HOTEL BÓVEDAS · LOBBY COMPUTER (dial-up)\n\n{peaches}: It screams when it connects. The man at the desk crossed himself.",
  nextText: 'Ortega is talking, {angela} is free, Tomás has his voice back, and the torn half of a photograph shows Harlan Voss. Chapter 7 is coming: back to Beverly Hills.',
  /** Losses this chapter adds to the game-over screen. */
  loseText: {
    deadline: 'Friday, 6 AM. The flight left without {angela} on it. There was never a prisoner on the list.',
    home: 'You took the ticket home. {angela} never made it to Los Angeles.',
    taken: 'Ortega walked {angela} back down the ramp. Taillights on the coast road.',
    burned: "Ortega's men picked you up on the street. Deported by noon.",
  },

  /** Tuesday morning, the day after the arrest. The hotel is home. */
  start: { scene: 'hotel', money: 2000, heat: 2, time: 0, clues: ['C_postcard', 'C_claim'] },
  home: 'hotel',
  homeText: 'Morning at the Hotel Bóvedas.',
  economy: { rentDay: null },
  /** The flight is Friday at 6 AM: waking up on day 4 loses. */
  deadline: { day: 3, title: 'The flight: Friday, 6 AM', label: 'to the flight', lose: 'deadline' },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant · on vacation, in a hat' },
    angela: { name: '{angela}', title: 'Angela Marisol · in a cell' },
    ortega: { name: 'Captain Rafael Ortega', title: 'Policía Nacional, Cartagena' },
    ines: { name: 'Doña Inés', title: 'Juice cart · Plaza de la Trinidad' },
    mudo: { name: 'El Mudo', title: 'Woodcarver · the docks' },
    tomas: { name: 'Tomás Marisol', title: 'Not dead' },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery · long distance' },
    mendoza: { name: '{mendoza}', title: "Men's Central Jail · long distance" },
    wayman: { name: '{wayman}', title: 'The Castle · long distance' },
    voss: { name: 'Harlan Voss', title: 'Attorney · Beverly Hills' },
    fisherman: { name: 'A fisherman', title: '' },
    narr: { name: '' },
  },

  clues: CLUES,
  scenes: SCENES,
  closeups: CLOSEUPS,
  conversations: CONVERSATIONS,
  cutscenes: CUTSCENES,
  audio: AUDIO,
  /** The Cartagena map (a drawn stand-in, so every place gets a drawn pin and a paper tag). */
  map: 'assets/ui/map-ch6.svg',

  locations: [
    { id: 'hotel', name: 'Hotel Bóvedas', scene: 'hotel', x: 760, y: 300, pin: '#c0392b', tag: TAG(210),
      blurb: 'The walled city · your room', open: () => true },
    { id: 'casa', name: 'Casa Marisol', scene: 'casa', x: 520, y: 250, pin: '#8e44ad', tag: TAG(200),
      statusX: -330, statusY: -84, blurb: "The Marisols' old house", closedText: 'Sealed at night. Police tape and a padlock.', open: (g, t) => t <= 2 },
    { id: 'police', name: 'Police HQ', scene: 'police', x: 900, y: 190, pin: '#2c3e50', tag: TAG(170), statusY: -84,
      blurb: 'Captain Ortega · the holding cells', closedText: 'Ortega sees visitors afternoons and evenings', open: (g, t) => t === 1 || t === 2 },
    { id: 'walls', name: 'San Ignacio', scene: 'walls', x: 400, y: 470, pin: '#7d5a30', tag: TAG(180), statusX: -300, statusY: 50,
      blurb: 'The city walls · over the sea',
      closedText: (g) => (setUp(g) ? 'Evening or night.' : 'Evenings. At night only once everything is set.'),
      open: (g, t) => t === 2 || (t === 3 && setUp(g)) },
    { id: 'plaza', name: 'Plaza de la Trinidad', scene: 'plaza', x: 1080, y: 560, pin: '#27ae60', tag: TAG(270),
      blurb: 'Getsemaní · Doña Inés', closedText: 'Inés packs up her cart at night', open: (g, t) => t <= 2 },
    { id: 'docks', name: 'Muelle de los Pegasos', scene: 'docks', x: 1150, y: 770, pin: '#2e86c1', tag: TAG(290), statusX: -400, statusY: -84,
      blurb: 'The fishing docks · El Mudo', closedText: 'The boats go out at night. El Mudo goes with them.', open: (g, t) => t <= 2 },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'Who wants {angela} on that plane?',
      hint: 'Who asked for her, and who is holding the handcuffs?',
      pairs: [['C_complaint', 'S_ortega_voss'], ['C_complaint', 'C_paper']],
      result: "{mendoza}'s lawyer filed the papers. Ortega holds the handcuffs. Somebody in Beverly Hills wants {angela} delivered, and Ortega's the delivery man.",
    },
    D2: {
      question: 'Who was Tomás meeting the night he fell?',
      hint: 'He wrote it down. Somebody saw him leave.',
      visible: (g) => g.has('C_notebook'),
      pairs: [['C_notebook', 'S_ines_lawyer'], ['C_notebook', 'S_angela_partner']],
      result: 'The American. The man who sold Señor Marisol his policy, chose the insurer, and knew where the safe was. Tomás found out, and went to the wall to face him.',
    },
    D3: {
      question: 'Is Tomás Marisol dead?',
      hint: 'Who carves pelicans like that?',
      visible: (g) => g.has('C_pelican'),
      pairs: [['C_pelican', 'S_ines_pelican'], ['C_pelican', 'C_photo88']],
      result: 'Same bird. Same notch in the beak. The sea gave him back. He\'s been carving pelicans on the dock for twelve years without a word, because one word would bring them back for his sister.',
    },
    D4: {
      question: 'Who stood above {mendoza}?',
      hint: 'Who is missing from the photograph?',
      visible: (g) => g.has('C_torn'),
      pairs: [['S_mendoza_hands', 'C_torn'], ['C_trust', 'C_torn']],
      result: '{mendoza} held the car door. Ortega held the house door. The man between them wrote the policy, ran the trust, and got paid twice: once in diamonds, once by London. H. V. {mendoza} was never at the top. He was the car.',
    },
  },

  /** The lobby computer. Each search takes one time block. */
  searches: [
    {
      id: 'fleur', label: 'Angela Fleur', desc: 'Why she was arrested',
      give: 'C_complaint',
      result: () => [
        'INTERPOL · RED NOTICE REQUESTED 30 JULY 2001',
        'Requested by: Harlan Voss, Esq., Beverly Hills, California,',
        'on behalf of his client, Mr. R. {mendoza}.',
        'Alleged: fraud; sale of a counterfeit gemstone.',
        '',
        "{peaches}: He's suing her for the glass. The glass HE used to get bail. That man has no shame. No offense.",
      ],
    },
    {
      id: 'ortega', label: 'Rafael Ortega', desc: 'Policía Nacional, Cartagena',
      result: () => [
        'ORTEGA, RAFAEL, Capt. Policía Nacional, Cartagena.',
        'Joined 1988. Promoted 1990, 1992, 1995, 1999.',
        'Owns two apartments in Bocagrande and a boat.',
        '',
        "{peaches}: A cop with a boat. Four promotions in ten years. Shame, I know what that smells like, and it isn't coffee.",
      ],
    },
    {
      id: 'trust', label: 'Fideicomiso Marisol', desc: 'The Marisol Trust',
      if: (g) => g.flag('heard_american'),
      give: 'C_trust',
      result: () => [
        'FIDEICOMISO MARISOL. Registered Cartagena, 1988.',
        'Trustee and attorney-in-fact: H. V. (initials only on the public filing).',
        'Received £2,100,000 from Hartwell & Lowe, London, 1990.',
        'Dissolved 1991. Balance: zero.',
        '',
        '{peaches}: Two million pounds. Pounds, Shame. Like the British. Gone in a year. Somebody bought a lot of nice shoes.',
      ],
    },
    {
      id: 'docks', label: 'Muelle de los Pegasos', desc: 'The fishing docks',
      result: () => [
        'MUELLE DE LOS PEGASOS · Fishermen\'s cooperative. Founded 1971.',
        'Members include the boat INÉS (owner: unregistered).',
        '',
        "{peaches}: There's a boat named after a lady who sells juice. That's cute. Is that a clue? It feels like a clue.",
      ],
    },
    {
      id: 'tomas', label: 'Tomás Marisol', desc: 'The brother',
      if: (g) => g.has('C_notebook'),
      result: () => [
        'EL UNIVERSAL · 14 August 1989 · Death notice.',
        'Tomás Marisol, 19, fell from the Baluarte de San Ignacio.',
        'Body not recovered.',
        '',
        "{peaches}: Body not recovered. Shame. On TV, that means he's alive.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: "Find out who asked for {angela}'s arrest.", done: g.has('C_complaint') && g.has('S_ortega_voss') },
      { text: "Search Tomás's room at Casa Marisol.", done: g.has('C_notebook') },
      { text: 'Talk to Doña Inés about the night Tomás fell.', done: g.has('S_ines_lawyer') },
      { text: 'Find out who carves the pelicans.', done: g.deduced('D3') },
      { text: 'Answer every question on the board.', done: boardDone(g) },
      { text: 'Get Tomás, Julio and Ortega to the wall.', done: setUp(g) },
      { text: 'San Ignacio, at midnight.', done: g.s.status === 'won' },
    ];
  },

  /** Peaches' advice, in order of what you're missing. */
  hint(g) {
    if (!g.has('C_paper')) return "There's a newspaper under the door. Angela's on page three. I can't read it, but she looks annoyed.";
    if (!g.has('C_notebook')) return 'She told you, Shame. "Tomás\'s room. The blue tile." The house is open until dark. Well. "Open." There\'s tape.';
    if (!g.has('C_complaint')) return 'Let me look her up on the lobby computer. Somebody asked for that arrest. People always ask.';
    if (!g.has('S_ortega_voss')) return "Go see the captain. Afternoons or evenings. Be polite. Don't drink the coffee. Okay, drink the coffee, everybody says it's amazing.";
    if (!g.has('S_ines_lawyer')) return 'Somebody in this city remembers that family. Housekeepers remember everything. Try the plaza, over in Getsemaní.';
    if (!g.has('C_pelican')) return 'The docks. Go before the boats go out at night. Buy me something. Not a fish.';
    if (!g.has('S_ines_pelican')) return 'Ask Inés who visits the wall. Old ladies notice who leaves flowers. Or birds. Whatever.';
    if (!g.has('S_mendoza_hands') && !g.has('C_trust')) return g.flag('miller_called') ? 'Mendoza. Call him. Show him that photo. Or I can look up that trust, if you ask Inés who ran it.' : "Call Miller. He's got Mendoza in a cell. Mendoza was there in 1989, Shame. He's the only one who'll laugh about it.";
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `The board, Shame. Start with: "${open[1].question}"`;
    if (!g.flag('tomas_in')) return 'The man on the docks. Show him the photo. The torn one. Before the boats go out.';
    if (!g.flag('julio_in')) return "You need a witness Ortega doesn't own. Ask Inés. She knows everybody, and everybody owes her a mango.";
    if (!g.flag('meeting_set')) return 'Call the captain. The phone. Tell him to bring her to the wall.';
    return 'San Ignacio. Tonight. Leave in the evening. And call by one, Shame. Call by one.';
  },
};
