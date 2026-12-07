// @ts-check
// Chapter 4: The Exchange. Everything the engine needs to run this chapter. Script: story/Chapter-4-Script.md.
import { CLUES } from './clues.js';
import { SCENES, boardDone, setUp } from './scenes.js';
import { CLOSEUPS } from './closeups.js';
import { CONVERSATIONS } from './conversations.js';
import { CUTSCENES } from './cutscenes.js';
import { AUDIO } from './audio.js';

export const CASE = {
  name: 'The Exchange',
  title: 'Chapter 4 · The Exchange',
  closedTitle: 'Case closed',
  boardDone: "That's every question. {angela}'s plan hands {mendoza} paste, and paste puts nobody in prison. I have to swap the stones.",
  summary:
    "{mendoza} has {peaches}. His price: all twelve Marisol stones, on Celeste Valentin's tray, Wednesday at midnight. Hide out at {wayman}'s Laundromat, find out where {peaches} is held and what everyone is really bringing to the exchange, and set it up so {mendoza} walks out in handcuffs.",
  firstBark: "Three days. Twelve stones. One assistant. Let's go to work. *({wayman}'s rig is the computer this time. The wall of string is the board.)*",
  computerIntro: "CASTLE-NET v0.9 (three satellites and a man in Ohio)\n\n{wayman}: Every search takes a while. Ohio is slow. Pick smart.",
  computerTitle: "{wayman}'s rig",
  nextText: 'The Marisol stones are done. {peaches} is home, {mendoza} is in a cell, and {angela} is somewhere with your good coat. Next: Chapter 5, "The Twelfth Stone." One stone is still missing, and it\'s closer than you think.',

  /** Monday morning, the day after the rooftop run. The hideout is home this chapter. */
  start: { scene: 'hideout', money: 1500, heat: 3, time: 0, clues: ['C_marisol', 'C_faro'] },
  home: 'hideout',
  homeText: "Morning at {wayman}'s Laundromat.",
  economy: { rentDay: null },
  /** Mendoza's deadline: Wednesday midnight is the end of day 3. Waking up on day 4 loses. */
  deadline: { day: 3, title: "{mendoza}'s deadline: Wednesday midnight", label: 'to Wednesday', lose: 'deadline' },

  people: {
    shame: { name: '{shame}' },
    peaches: { name: '{peaches}', title: 'Your assistant · kidnapped' },
    wayman: { name: '{wayman}', title: 'Your host · talks to satellites' },
    angela: { name: '{angela}', title: 'A. Fleur' },
    mendoza: { name: '{mendoza}' },
    silk: { name: 'Silk', title: "{mendoza}'s collections" },
    deacon: { name: 'Deacon', title: "{mendoza}'s muscle" },
    miller: { name: 'Detective Miller', title: 'LAPD Robbery' },
    lorraine: { name: 'Lorraine', title: 'Owns Peaches · the bar' },
    celeste: { name: 'Celeste Valentin', title: 'Valentin & Co., Rodeo Drive' },
    sunny: { name: '{sunny}', title: 'Your old captain · on the phone' },
    narr: { name: '' },
  },

  clues: CLUES,
  scenes: SCENES,
  closeups: CLOSEUPS,
  conversations: CONVERSATIONS,
  cutscenes: CUTSCENES,
  audio: AUDIO,
  /** The Chapter 4 map: painted pins for the laundromat and Peaches. */
  map: 'assets/ui/map-ch4.webp',

  locations: [
    { id: 'laundromat', name: "{wayman}'s Laundromat", scene: 'hideout', x: 279, y: 662, blurb: 'The hideout · the back room', open: () => true },
    { id: 'office', name: 'Shame Investigations', scene: 'office', x: 260, y: 247, blurb: 'Wilshire Blvd · the office', open: () => true },
    { id: 'grill', name: 'The Pelican Grill', scene: 'grill', x: 1191, y: 234,
      blurb: 'Waterfront diner · Miller mornings and afternoons', closedText: 'Miller only eats breakfast and lunch here', open: (g, t) => t === 0 || t === 1 },
    { id: 'valentin', name: 'Valentin & Co.', scene: 'valentin', x: 1072, y: 652,
      blurb: 'Jeweler · Rodeo Drive · Celeste', closedText: 'Open afternoons and evenings', open: (g, t) => t === 1 || t === 2 },
    { id: 'peaches', name: 'Peaches', scene: 'peaches', x: 504, y: 811, statusX: 40, statusY: 44,
      blurb: 'Bar on the waterfront · Lorraine', closedText: 'Opens in the evening', open: (g, t) => t === 2 || t === 3 },
    { id: 'pier', name: 'Pier 9', scene: 'pier', x: 277, y: 799, statusX: -262, statusY: 56,
      blurb: 'Silk is waiting · alone', closedText: (g) => (g.flag('met_silk') ? 'Nothing left there but fog.' : g.flag('silk_note') ? 'Midnight, he said. Go at night.' : 'Just a marina. No reason to go.'),
      open: (g, t) => g.flag('silk_note') && !g.flag('met_silk') && t === 3 },
  ],

  /** Board questions. pairs = any two cards that prove it. */
  deductions: {
    D1: {
      question: 'How did Silk find the cantina?',
      hint: 'Silk thanked you for being easy to find. What did you leave behind?',
      pairs: [['S_told', 'C_faro'], ['S_told', 'S_terms']],
      result: "Shame's own message to Servicios Faro. {mendoza} paid the answering service to play it for him. Shame led them to {angela}.",
    },
    D2: {
      question: 'Where is {mendoza} keeping {peaches}?',
      hint: 'She left you a note, and somebody knows where those come from.',
      pairs: [['C_pink', 'S_lorraine'], ['C_pink', 'S_upstairs'], ['S_sunny', 'S_upstairs'], ['S_sunny', 'S_lorraine']],
      result: 'Upstairs at Club Mirage, in the office with the green carpet, until midnight Wednesday.',
    },
    D3: {
      question: 'What is {angela} really bringing to the exchange?',
      hint: 'What rattles in her makeup case, and who made it?',
      visible: (g) => g.has('C_case'),
      pairs: [['C_case', 'C_order']],
      result: 'Twelve paste copies. She plans to hand {mendoza} fakes, keep the real stones, and let Celeste swear they are real.',
    },
    D4: {
      question: 'How does {mendoza} go to prison?',
      hint: 'What does Miller need to see in {mendoza}\'s hands?',
      pairs: [['S_miller', 'C_marisol'], ['S_miller', 'S_marcus']],
      result: 'The real Marisol stones have to be in his hands when Miller walks in. Fakes put nobody in prison.',
    },
  },

  /** Wayman's rig. Each search takes one time block. */
  searches: [
    {
      id: 'upstairs', label: 'Club Mirage, upstairs', desc: 'Building permits',
      if: (g) => g.has('C_pink'),
      result: () => [
        'CITY OF BEVERLY HILLS · BUILDING PERMITS',
        'CLUB MIRAGE: second floor added 1991, "private offices."',
        '  Interior: carpet, green, wool. 1,200 sq ft.',
        '  One staircase. One door.',
        '',
        '{wayman}: Green carpet. Everybody knows that. I did not know that.',
      ],
    },
    {
      id: 'celeste', label: 'Celeste Valentin', desc: 'Valentin & Co., Rodeo Drive',
      result: () => [
        'VALENTIN & CO., est. 1979. Owner: C. VALENTIN.',
        'Two insurance claims, both paid.',
        'One acquittal, 1988: receiving stolen goods.',
        '',
        "{wayman}: She's a fence, man. A classy fence. With a doorman.",
      ],
    },
    {
      id: 'silk', label: 'Esteban "Silk" Silva', desc: "{mendoza}'s collections",
      if: (g) => g.flag('met_silk') || g.has('S_told'),
      result: () => [
        'SILVA, ESTEBAN. No convictions. Nineteen arrests, nineteen releases.',
        'One brother, deceased. One sister, PHOENIX, AZ.',
        '',
        "{wayman}: Phoenix. That's where you go when you want to keep walking.",
      ],
    },
  ],

  objectives(g) {
    return [
      { text: "Find out what happened at the office.", done: g.has('C_pink') },
      { text: 'Hear Miller out at the Pelican Grill.', done: g.has('S_miller') && g.flag('miller_in') },
      { text: 'See Celeste Valentin about the exchange.', done: g.has('C_order') },
      { text: 'Meet Silk at Pier 9 (Lorraine has a message).', done: g.flag('met_silk') },
      { text: 'Answer every question on the wall of string.', done: boardDone(g) },
      { text: 'Get Lorraine in on Wednesday night.', done: g.flag('lorraine_in') },
      { text: "Swap the stones, then call {mendoza} from the hideout at night.", done: g.s.status === 'won' },
    ];
  },

  /** Wayman's advice, in order of what you're missing. */
  hint(g) {
    if (!g.has('C_pink')) return "Go to your office, man. {peaches} doesn't go anywhere quiet. She left you something. She always leaves you something.";
    if (!g.has('S_miller')) return 'The detective. Miller. Pelican Grill, mornings and afternoons. Cops eat breakfast like it owes them money.';
    if (!g.flag('silk_note')) return "Lorraine at Peaches hears everything. Evenings. Bars are like satellites, man. Everything bounces off them.";
    if (!g.has('C_case')) return "{angela} goes out every afternoon. Don't ask me where. And don't touch her makeup case. I'm just saying I'm not saying.";
    if (!g.has('C_order')) return "That makeup case rattles. Celeste Valentin makes things that rattle. Afternoons and evenings, Rodeo Drive.";
    if (!g.flag('met_silk')) return 'The thin man wants to see you at Pier 9. At night. Alone. Take a coat. Take two coats.';
    if (!g.flag('miller_in')) return 'Tell Miller where and when. He needs to know what {mendoza} wants and why a jury would care.';
    const open = Object.entries(g.case.deductions).find(([id, d]) => !g.deduced(id) && (!d.visible || d.visible(g)));
    if (open) return `The wall of string, man. Start with: "${open[1].question}"`;
    if (!g.flag('lorraine_in')) return "Somebody's got to walk into the Mirage and look up. Somebody {mendoza} doesn't know. A lady with a purse.";
    if (!setUp(g)) return 'Almost there.';
    if (!g.flag('swapped')) return "Tonight, while she sleeps. Her makeup case. I'll be asleep. I'll be SO asleep.";
    return "Call him. The phone on the TV. Then we see who's really holding what.";
  },
};
