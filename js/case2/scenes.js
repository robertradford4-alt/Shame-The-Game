// @ts-check
// Chapter 2 scenes. Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
import { rendered, spot } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';

export const millerHere = (g) => g.at('Morning', 'Afternoon');
export const barOpen = (g) => g.at('Evening', 'Night');

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const SCENES = {
  // ------------------------------------------------------------ The Pelican Grill
  grill: {
    location: 'grill',
    name: 'The Pelican Grill',
    art: (g) => rendered('grill', g.s.time, { figures: [millerHere(g) && ['miller', FIG.miller]] }),
    hotspots: [
      { id: 'miller', ...spot('grill', 'miller', { x: 870, y: 134, w: 230, h: 508 }), kind: 'talk', label: 'Detective Miller', if: millerHere, do: (g) => g.talk('miller') },
      { id: 'photo', ...spot('grill', 'photo', { x: 947, y: 661, w: 137, h: 74 }), kind: 'look', label: "{angela}'s photo", do: (g) => g.closeup('photo') },
      { id: 'file', ...spot('grill', 'file', { x: 1080, y: 614, w: 299, h: 118 }), kind: 'look', label: 'Case file',
        do: (g) => (g.has('F1') ? g.closeup('file') : g.bark("Miller's file. He'll tell me what's in it. Cops like to tell you things. Makes them feel smart.")) },
      { id: 'coffee', ...spot('grill', 'coffee', { x: 751, y: 589, w: 130, h: 108 }), kind: 'look', label: 'Coffee',
        do: (g) => g.bark(g.flag('miller_done') ? 'Cold now. Like the trail. Like the fish.' : 'Half a cup of stale coffee. I paid fifty cents for this. I got robbed worse than that beach house.') },
      { id: 'window', ...spot('grill', 'window', { x: 1158, y: 0, w: 353, h: 528 }), kind: 'look', label: 'Window',
        do: (g) => g.bark(g.s.time >= 2 ? 'The pier lights are on. Somewhere down that coast, a road runs all the way to Tijuana.' : 'The Pacific. Big, blue, and it never asks you where you were last night.') },
      { id: 'counter', ...spot('grill', 'counter', { x: 428, y: 337, w: 509, h: 202 }), kind: 'look', label: 'Counter', do: (g) => g.bark('Four stools, three customers, and a waitress who has seen everything twice.') },
      { id: 'pie', ...spot('grill', 'pie', { x: 772, y: 282, w: 126, h: 74 }), kind: 'look', label: 'Pie', do: (g) => g.bark("Cherry pie under glass. It's been under glass since the Carter administration.") },
      { id: 'menu', ...spot('grill', 'menu', { x: 875, y: 134, w: 175, h: 135 }), kind: 'look', label: 'Menu board', do: (g) => g.bark('Fish and chips, $4.95. For that price the fish should apologize.') },
      { id: 'sign', ...spot('grill', 'sign', { x: 522, y: 114, w: 327, h: 121 }), kind: 'look', label: 'Neon sign', do: (g) => g.bark('The Pelican Grill. The pelican is the only thing in here that ever caught a fish.') },
      { id: 'jukebox', ...spot('grill', 'jukebox', { x: 0, y: 164, w: 271, h: 519 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('Every song on there is about a woman who left. Somebody stocked it just for me.') },
      { id: 'door', ...spot('grill', 'door', { x: 187, y: 103, w: 200, h: 479 }), kind: 'go', label: 'Leave', do: (g) => leaveGrill(g) },
    ],
    onEnter: (g) => {
      if (!millerHere(g)) firstVisit(g, 'grillnight', "Miller's gone home. The booth still smells like his cologne. Cheap cologne. The good kind of cheap.");
    },
  },

  // ------------------------------------------------------------ Office
  office: {
    location: 'office',
    name: 'Shame Investigations',
    art: (g) => rendered('office', g.s.time, { figures: [['peaches', FIG.peaches]] }),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: 'Leave the office', do: (g) => g.travel() },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => g.bark('Somewhere out there, {angela} is wearing sunglasses at night and making it look like a good idea.') },
      { id: 'peaches', ...spot('office', 'peaches', { x: 1110, y: 300, w: 170, h: 290 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'computer', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'use', label: "{peaches}'s computer", do: (g) => g.computer() },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'Call {sunny}', do: (g) => g.talk('sunny') },
      { id: 'rent', ...spot('office', 'rent', { x: 420, y: 585, w: 140, h: 95 }), kind: 'look', label: 'Rent notice', do: (g) => g.bark("Paid. Stamped. Framed, practically. {peaches} wants it hung over her desk.") },
      { id: 'photo', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: 'Photo', do: (g) => g.closeup('photo') },
      { id: 'whiskey', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: 'Glass', do: (g) => g.bark('Rib says no. Rest of me says maybe.') },
    ],
    onEnter: (g) => firstVisit(g, 'office2', 'Home sweet office. The rent is paid, so naturally everything else is on fire.'),
  },

  // ------------------------------------------------------------ Wayman's spot, a week after he vanished
  wayman: {
    location: 'wayman',
    name: "{wayman}'s spot",
    art: () => rendered('wayman', 3),
    hotspots: [
      { id: 'machines', ...spot('wayman', 'machines', { x: 80, y: 380, w: 640, h: 200 }), kind: 'look', label: 'Washing machines',
        do: (g) => g.closeup('key') },
      { id: 'poster', ...spot('wayman', 'poster', { x: 880, y: 160, w: 200, h: 250 }), kind: 'look', label: 'Conspiracy wall', do: (g) => g.closeup('napkin') },
      { id: 'window', ...spot('wayman', 'window', { x: 1180, y: 130, w: 280, h: 220 }), kind: 'look', label: 'Window', do: (g) => g.bark("Tinfoil's still up. Wherever he went, he didn't take the satellites with him.") },
      { id: 'couch', ...spot('wayman', 'couch', { x: 1040, y: 500, w: 480, h: 220 }), kind: 'look', label: 'Couch',
        do: (g) => g.bark("Blanket's folded. {wayman} never folded anything in his life. Somebody else was in here, or he left knowing he wasn't coming back.") },
      { id: 'crate', ...spot('wayman', 'wayman', { x: 820, y: 330, w: 170, h: 400 }), kind: 'look', label: 'His crate', do: (g) => g.bark("His crate. Nobody sitting on it. First time in ten years this room has been quiet.") },
    ],
    onEnter: (g) => firstVisit(g, 'wayman2', "{wayman}'s back room. Miller checked his apartment. Nobody checks the laundromat. Nobody but me."),
  },

  // ------------------------------------------------------------ Peaches, the bar
  peaches: {
    location: 'peaches',
    name: 'Peaches · Waterfront',
    art: () => rendered('peaches', 3, { figures: [['bartender', FIG.bartender], ['ricky', FIG.ricky]] }),
    hotspots: [
      { id: 'bartender', ...spot('peaches', 'bartender', { x: 510, y: 263, w: 124, h: 273 }), kind: 'talk', label: 'Bartender', do: (g) => g.talk('bartender') },
      { id: 'ricky', ...spot('peaches', 'ricky', { x: 1267, y: 210, w: 190, h: 418 }), kind: 'talk', label: 'Man in the maroon shirt',
        do: (g) => (g.flag('poured') ? g.talk('ricky') : g.bark("Can't just walk up on him. Get a drink. Sit down two stools away. Look like you belong here. That part's easy.")) },
      { id: 'bottle', ...spot('peaches', 'bottle', { x: 769, y: 324, w: 82, h: 132 }), kind: 'look', label: 'Your bottle', if: (g) => g.flag('poured'),
        do: (g) => g.bark("Whatever's cheap. It tastes like it's mad at me.") },
      { id: 'ricky_glass', ...spot('peaches', 'ricky_glass', { x: 1206, y: 419, w: 42, h: 37 }), kind: 'look', label: 'His whiskey', do: (g) => g.bark("He's nursing that whiskey like it's the last friend he's got. It might be.") },
      { id: 'sign', ...spot('peaches', 'sign', { x: 466, y: 112, w: 400, h: 99 }), kind: 'look', label: 'Neon sign',
        do: (g) => g.bark("Peaches. In neon. If my {peaches} ever sees this, she's going to want royalties. And a cut of the bar.") },
      { id: 'shelves', ...spot('peaches', 'shelves', { x: 389, y: 237, w: 675, h: 184 }), kind: 'look', label: 'Bottles', do: (g) => g.bark('Top shelf, bottom shelf. Same stuff. Different lies on the labels.') },
      { id: 'jukebox', ...spot('peaches', 'jukebox', { x: 1157, y: 272, w: 223, h: 376 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark("Somebody's playing the same sad song for the fourth time. Might be Ricky. Might be me.") },
      { id: 'exit', ...spot('peaches', 'exit', { x: 1502, y: 91, w: 98, h: 687 }), kind: 'look', label: 'Back exit',
        do: (g) => { g.set('saw_exit'); g.bark("Back exit. Good to know where it is. In this job you always know where the back door is."); } },
      { id: 'door', ...spot('peaches', 'door', { x: 219, y: 220, w: 197, h: 394 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'peaches', "Peaches. Dim lights, cheap beer and desperation. And there he is. Maroon shirt, gold chain, end of the bar, waiting for somebody who isn't coming."),
  },
};

/** Shame leaves a few bills on the table the first time he walks out after hearing Miller out. */
function leaveGrill(g) {
  if (g.flag('miller_done') && !g.flag('paid_grill')) {
    g.set('paid_grill');
    g.money(-12, 'A few bills on the table.');
  }
  g.travel();
}
