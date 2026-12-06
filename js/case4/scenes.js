// @ts-check
// Chapter 4 scenes. Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
// The hideout is Wayman's Laundromat (the Chapter 1 render). Script: story/Chapter-4-Script.md.
import { rendered, spot, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { sfx } from '../audio.js';

export const millerHere = (g) => g.at('Morning', 'Afternoon');
/** Every board question answered. */
export const boardDone = (g) => ['D1', 'D2', 'D3', 'D4'].every((d) => g.deduced(d));
/** Board done, and Miller and Lorraine are both in on Wednesday night. */
export const setUp = (g) => boardDone(g) && g.flag('miller_in') && g.flag('lorraine_in');
/** Angela is out in the afternoon, and asleep in the back once the swap is on the table. */
export const angelaHere = (g) => !g.at('Afternoon') && !(setUp(g) && g.at('Night') && !g.flag('swapped'));
/** Pier 9 is open the night after Silk's napkin, until Shame meets him. */
export const silkWaiting = (g) => g.flag('silk_note') && !g.flag('met_silk');

const ANGELA_AT = { x: 1240, y: 800, height: 360 };
const SILK_AT = { x: 1010, y: 845, height: 360 };

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const SCENES = {
  // ------------------------------------------------------------ Wayman's Laundromat, the back room (the hideout)
  hideout: {
    location: 'laundromat',
    name: "{wayman}'s Laundromat · The back room",
    art: (g) => rendered('wayman', 3, { figures: [['wayman', { ...FIG.wayman, seated: true }], angelaHere(g) && ['angela', FIG.angela, ANGELA_AT]] }),
    hotspots: [
      { id: 'wayman', ...spot('wayman', 'wayman', { x: 820, y: 330, w: 170, h: 400 }), kind: 'talk', label: '{wayman}', do: (g) => g.talk('wayman') },
      { id: 'angela', x: 1170, y: 430, w: 150, h: 380, kind: 'talk', label: '{angela}', if: angelaHere, do: (g) => g.talk('angela') },
      { id: 'poster', ...spot('wayman', 'poster', { x: 651, y: 248, w: 503, h: 198 }), kind: 'use', label: 'Wall of string (deduction board)',
        do: (g) => g.board() },
      { id: 'rig', ...spot('wayman', 'window', { x: 1135, y: 245, w: 201, h: 146 }), kind: 'use', label: "{wayman}'s rig", do: (g) => g.talk('rig') },
      { id: 'machines', ...spot('wayman', 'machines', { x: 150, y: 492, w: 584, h: 212 }), kind: 'look', label: 'The sock',
        do: (g) => sfx.play('dryer-door') || g.bark(g.flag('swapped')
          ? 'Eleven pieces of paste in a gym sock, in the machine that says OUT OF ORDER. The cheapest sock in America again.'
          : 'Eleven stones in a gym sock, inside the washer marked OUT OF ORDER. The most expensive sock in America. It still smells like {wayman}.') },
      { id: 'case', x: 1230, y: 575, w: 210, h: 60, kind: 'look', label: (g) => (setUp(g) && g.at('Night') && !g.flag('swapped') ? 'Swap the stones' : "{angela}'s makeup case"),
        do: (g) => {
          if (setUp(g) && g.at('Night') && !g.flag('swapped')) return g.talk('swap');
          if (g.flag('swapped')) return g.bark('Eleven diamonds and one piece of paste, back under the mirror. She will kill me. Later. After.');
          if (g.has('C_case')) return g.bark(g.case.clues.C_case.desc);
          if (angelaHere(g)) return g.bark('Her makeup case. She keeps one hand near it the way other people keep a hand near a gun. Not while she is watching.');
          g.give('C_case');
          g.bark("She's out. The makeup case rattles like a bag of marbles. Under the mirror in the lid: twelve stones. The real ones are in {wayman}'s sock. So what are these?");
        } },
      { id: 'phone', x: 140, y: 640, w: 240, h: 200, kind: 'use', label: 'Phone (on the old TV)',
        do: (g) => {
          if (!boardDone(g)) return g.bark("A phone on top of a TV that only gets Channel 12, so the satellites can't see who he calls. I'm not calling {mendoza} until I know what everybody in this room is planning.");
          if (!g.flag('miller_in')) return g.bark('Not yet. If I walk in there without Miller outside, nobody walks out. Pelican Grill. Mornings and afternoons.');
          if (!g.flag('lorraine_in')) return g.bark("Not yet. {peaches} is upstairs at the Mirage. I need somebody {mendoza} doesn't know to walk in and look up. Lorraine. Peaches, the bar, evenings.");
          if (!g.at('Night')) return g.bark('{mendoza} said midnight. I call at night. And I do one more thing first.');
          if (!g.flag('swapped')) return g.bark("Not yet. If I walk in there now, {angela} hands him paste, and paste puts nobody in prison. Her makeup case. Tonight, while she sleeps.");
          sfx.play('phone-ring');
          g.talk('call');
        } },
      { id: 'exit', x: 0, y: 180, w: 120, h: 440, kind: 'go', label: 'Out the front', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!g.has('S_terms')) g.give('S_terms');
      firstVisit(g, 'hideout', 'Dryers. Detergent. Eleven million dollars in a sock. Home sweet home.');
    },
  },

  // ------------------------------------------------------------ The office, tossed, no Peaches
  office: {
    location: 'office',
    name: 'Shame Investigations',
    art: (g) => rendered('officeTossed', g.s.time),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: 'Leave the office', do: (g) => g.travel() },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => g.bark("No black sedan today. {mendoza} doesn't need to watch me anymore. He's got the one thing I'd come back for.") },
      { id: 'chair', ...spot('officeTossed', 'chair', { x: 1100, y: 530, w: 410, h: 240 }), kind: 'look', label: "{peaches}' chair",
        do: (g) => g.bark("Her chair's on its side. She never lets anybody touch that chair. The radiator has a dent shaped like a man's head, and a little blood. Not hers. Good girl.") },
      { id: 'desk', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'look', label: "{peaches}' desk",
        do: (g) => {
          if (g.give('C_pink')) return g.bark('Her computer is dark. Her desk calendar is not. She got two words down before they grabbed her, the pen dragged off the page: "Pink matches."');
          g.bark("\"Pink matches.\" Without her, that computer is the world's most expensive paperweight. {wayman}'s rig will have to do.");
        } },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'Phone',
        do: (g) => (g.has('S_sunny') ? g.bark('{sunny} said go get her. Talking about it on the phone is not getting her.') : g.talk('sunny')) },
      { id: 'photo', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: 'Polaroid of the mirror',
        do: (g) => g.bark('The mirror in Room 1114. The number I called from this desk. The call that told {mendoza} where she was.') },
      { id: 'whiskey', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: 'Glass', do: (g) => g.bark('They drank my whiskey. That I take personally.') },
    ],
    onEnter: (g) => firstVisit(g, 'office4', 'They came in through the front. Filing cabinets open, papers everywhere. And no {peaches}. She fought. Of course she fought.'),
  },

  // ------------------------------------------------------------ The Pelican Grill
  grill: {
    location: 'grill',
    name: 'The Pelican Grill',
    art: (g) => rendered('grill', g.s.time, { figures: [millerHere(g) && ['miller', FIG.miller]] }),
    hotspots: [
      { id: 'miller', ...spot('grill', 'miller', { x: 870, y: 134, w: 230, h: 508 }), kind: 'talk', label: 'Detective Miller', if: millerHere, do: (g) => g.talk('miller') },
      { id: 'coffee', ...spot('grill', 'coffee', { x: 751, y: 589, w: 130, h: 108 }), kind: 'look', label: 'Coffee', do: (g) => g.bark("Miller's coffee, untouched. No pie. Bad sign.") },
      { id: 'window', ...spot('grill', 'window', { x: 1158, y: 0, w: 353, h: 528 }), kind: 'look', label: 'Window', do: (g) => g.bark('Somewhere out there {peaches} is telling a room full of gangsters exactly what she thinks of them. God help them.') },
      { id: 'jukebox', ...spot('grill', 'jukebox', { x: 0, y: 164, w: 271, h: 519 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('Every song is about a woman who left. Not one about a woman who came back. Smart songs.') },
      { id: 'door', ...spot('grill', 'door', { x: 187, y: 103, w: 200, h: 479 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!millerHere(g)) firstVisit(g, 'grill4', 'No Miller. Just the pelican, and it never picks up the check.');
    },
  },

  // ------------------------------------------------------------ Peaches, the bar (Lorraine)
  peaches: {
    location: 'peaches',
    name: 'Peaches · Waterfront',
    art: () => rendered('peaches', 3, { figures: [['lorraine', FIG.bartender, RENDERS.peaches.marks.bartender]] }),
    hotspots: [
      { id: 'lorraine', ...spot('peaches', 'bartender', { x: 510, y: 263, w: 124, h: 273 }), kind: 'talk', label: 'Lorraine', do: (g) => g.talk('lorraine') },
      { id: 'sign', ...spot('peaches', 'sign', { x: 466, y: 112, w: 400, h: 99 }), kind: 'look', label: 'Neon sign',
        do: (g) => g.bark('Peaches. The bar, not my Peaches. My Peaches would have something to say about sharing a name with a bar.') },
      { id: 'jukebox', ...spot('peaches', 'jukebox', { x: 1157, y: 272, w: 223, h: 376 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('The piano player is playing something slow. He knows. Everybody in this bar knows.') },
      { id: 'door', ...spot('peaches', 'door', { x: 219, y: 220, w: 197, h: 394 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'peaches4', 'Peaches. The bar. Lorraine is polishing the same glass she polished last week. {mendoza}\'s people drink here when they want to talk where he can\'t hear.'),
  },

  // ------------------------------------------------------------ Valentin & Co. (Celeste)
  valentin: {
    location: 'valentin',
    name: 'Valentin & Co. · Rodeo Drive',
    art: (g) => rendered('valentin', g.s.time, { figures: [['celeste', FIG.celeste]] }),
    hotspots: [
      { id: 'celeste', ...spot('valentin', 'celeste', { x: 740, y: 250, w: 125, h: 300 }), kind: 'talk', label: 'Celeste Valentin', do: (g) => g.talk('celeste') },
      { id: 'counter', ...spot('valentin', 'counter', { x: 640, y: 480, w: 660, h: 300 }), kind: 'look', label: 'Counter',
        do: (g) => g.bark('A jeweler\'s scale, a loupe and a velvet tray. On Wednesday night, twelve stones go on that tray, and everybody in the room finds out who they really are.') },
      { id: 'case', ...spot('valentin', 'case', { x: 180, y: 520, w: 360, h: 230 }), kind: 'look', label: 'Display case', do: (g) => g.bark('Diamonds behind glass, each one with a price tag face down. If you have to turn it over, you can\'t afford it.') },
      { id: 'door', ...spot('valentin', 'door', { x: 1340, y: 240, w: 170, h: 380 }), kind: 'look', label: 'Private door', do: (g) => g.bark('"Private." Her workshop. Where the very good paste gets made.') },
      { id: 'street', x: 0, y: 760, w: 600, h: 140, kind: 'go', label: 'Back to Rodeo Drive', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'valentin4', 'Valentin & Co. Same chandelier, same doorman, same feeling that the carpet costs more than my car.'),
  },

  // ------------------------------------------------------------ Pier 9, Silk alone (night)
  pier: {
    location: 'pier',
    name: 'Pier 9 · Slip 9',
    art: (g) => rendered('pier', 3, { figures: [silkWaiting(g) && ['silk', FIG.thug, SILK_AT]] }),
    hotspots: [
      { id: 'silk', x: 560, y: 450, w: 160, h: 360, kind: 'talk', label: 'Silk', if: silkWaiting, do: (g) => g.talk('silk') },
      { id: 'boat', ...spot('pier', 'boat', { x: 81, y: 405, w: 1519, h: 304 }), kind: 'look', label: 'The Lucky Static',
        do: (g) => g.bark('The Lucky Static, still torn apart. Nobody came back for her. Nobody ever comes back for a boat named after interference.') },
      { id: 'dock', ...spot('pier', 'dock', { x: 0, y: 600, w: 1600, h: 250 }), kind: 'go', label: 'Back down the dock', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'pier4', 'Pier 9. Fog. And one thin man in a long coat, leaning on a piling like he owns it. No Deacon.'),
  },

  // ------------------------------------------------------------ Valentin & Co. after hours (the exchange, finale)
  exchange: {
    location: 'valentin',
    name: 'Valentin & Co. · After hours',
    noTravel: 'Not now. Not with twelve stones on the tray and {mendoza} in the chair.',
    art: () => rendered('valentin', 3, { variant: 'night', figures: [
      ['celeste', FIG.celeste],
      ['deacon', FIG.thug, { x: 420, y: 770, height: 370 }],
      ['mendozaSeated', FIG.thug, { x: 575, y: 840, height: 280 }],
      ['silk', FIG.thug, { x: 1440, y: 650, height: 320 }],
      ['angela', FIG.angela, { x: 1340, y: 840, height: 360 }],
    ] }),
    hotspots: [
      { id: 'mendoza', x: 480, y: 560, w: 190, h: 280, kind: 'talk', label: '{mendoza}', do: (g) => g.talk('mendoza') },
      { id: 'deacon', x: 350, y: 400, w: 110, h: 370, kind: 'look', label: 'Deacon', do: (g) => g.bark("Deacon, at {mendoza}'s shoulder. He hasn't blinked. I'm starting to think he can't.") },
      { id: 'silk', x: 1420, y: 330, w: 120, h: 320, kind: 'look', label: 'Silk', do: (g) => g.bark('Silk, by the door, looking at the floor. Waiting for the moment. So am I.') },
      { id: 'celeste', ...spot('valentin', 'celeste', { x: 740, y: 250, w: 125, h: 300 }), kind: 'look', label: 'Celeste Valentin', do: (g) => g.bark('Celeste, loupe in her eye. She has been staring at the last stone a long time.') },
      { id: 'angela', x: 1280, y: 480, w: 120, h: 360, kind: 'look', label: '{angela}', do: (g) => g.bark("{angela}. She knows about the swap. She hasn't looked at me since Celeste said \"real.\"") },
    ],
    onEnter: (g) => firstVisit(g, 'exchange', 'Valentin & Co., after hours. {mendoza} in a chair somebody carried in for him. Twelve stones on a velvet tray. No {peaches}.'),
  },
};
