// @ts-check
// Chapter 5 scenes. Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
// The Bell house and the ballfield are drawn stand-ins until painted art arrives. Script: story/Chapter-5-Script.md.
import { rendered, spot, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { sfx } from '../audio.js';

export const millerHere = (g) => g.at('Morning', 'Afternoon');
/** Every board question answered. */
export const boardDone = (g) => ['D1', 'D2', 'D3', 'D4'].every((d) => g.deduced(d));
/** Board done, and Diane, Ricky and Miller are all in. */
export const setUp = (g) => boardDone(g) && g.flag('diane_in') && g.flag('ricky_turned') && g.flag('miller_in');
/** Ricky sits at the end of the bar until the finale. */
const rickyHere = (g) => g.s.status === 'playing';
/** Mendoza's visit: the first evening home on day 2 if Miller and Diane have been seen, otherwise day 3. */
const visitDue = (g) => !g.flag('visited') && g.s.time >= 2 && (g.s.day >= 3 || (g.s.day === 2 && g.has('C_lab') && g.flag('met_diane')));

export const FIELD_MARKS = {
  mendoza: { x: 250, y: 705, height: 300 },
  ricky: { x: 470, y: 735, height: 300 },
};

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const SCENES = {
  // ------------------------------------------------------------ The office (home, tidy again, Peaches back)
  office: {
    location: 'office',
    name: 'Shame Investigations',
    art: (g) => rendered('office', g.s.time, { figures: [['peaches', FIG.peaches]] }),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: 'Leave the office', do: (g) => g.travel() },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => {
          if (g.s.status === 'playing' && g.give('C_car')) return g.bark('Brown hatchback. One hubcap. Same spot three mornings running. Plate starts 2-L, ends in 9. He reads the same newspaper every day. It\'s from Friday.');
          if (g.has('C_ricky')) return g.bark(g.at('Night') ? 'The hatchback is gone. Ricky makes his call at ten.' : "Ricky's still out there with Friday's paper. He waved. I didn't wave back. I wanted to.");
          g.bark('The brown hatchback. Still there. Still Friday\'s paper.');
        } },
      { id: 'peaches', ...spot('office', 'peaches', { x: 1110, y: 300, w: 170, h: 290 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'computer', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'use', label: "{peaches}'s computer", do: (g) => g.computer() },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'Call Miller', do: (g) => g.talk('millerPhone') },
      { id: 'coat', x: 750, y: 200, w: 100, h: 330, kind: 'look', label: 'Coat on the hook',
        do: (g) => g.bark("My coat came back. The card's still in the pocket: Valentin & Co., a lipstick kiss. \"For Marcus's family.\"") },
      { id: 'fridge', x: 0, y: 320, w: 200, h: 270, kind: 'look', label: (g) => (setUp(g) && !g.flag('stone') ? 'Take the stone out of the fridge' : 'The little fridge'),
        do: (g) => {
          if (setUp(g) && !g.flag('stone')) return g.cutscene('stone', () => { g.set('stone'); g.refreshScene(); });
          if (g.flag('stone')) return g.bark('One strawberry yogurt, with a hole in it. {peaches} put a padlock on the door anyway.');
          sfx.play('fridge-door');
          g.bark('One strawberry yogurt. One diamond, old European cut, four carats. One promise to a woman I\'ll probably never see again.');
        } },
      { id: 'photo', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: 'Photo',
        do: (g) => g.bark('The mirror in Room 1114. Feels like a year ago. It was three weeks.') },
      { id: 'whiskey', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: 'Glass', do: (g) => g.bark('New bottle. {peaches} bought it. She says it\'s a loan.') },
    ],
    onEnter: (g) => {
      if (visitDue(g)) {
        g.set('visited');
        return g.cutscene('visit', () => { g.go('office'); g.talk('visit'); });
      }
      firstVisit(g, 'office5', "The office, tidy again. {peaches}' chair is back on its feet. So is {peaches}.");
    },
  },

  // ------------------------------------------------------------ The Pelican Grill (Miller)
  grill: {
    location: 'grill',
    name: 'The Pelican Grill',
    art: (g) => rendered('grill', g.s.time, { figures: [millerHere(g) && ['miller', FIG.miller]] }),
    hotspots: [
      { id: 'miller', ...spot('grill', 'miller', { x: 870, y: 134, w: 230, h: 508 }), kind: 'talk', label: 'Detective Miller', if: millerHere, do: (g) => g.talk('miller') },
      { id: 'coffee', ...spot('grill', 'coffee', { x: 751, y: 589, w: 130, h: 108 }), kind: 'look', label: 'Pie', do: (g) => g.bark("A slice of pie Miller isn't eating. That's worse than no pie.") },
      { id: 'window', ...spot('grill', 'window', { x: 1158, y: 0, w: 353, h: 528 }), kind: 'look', label: 'Window', do: (g) => g.bark('Somewhere out there {mendoza} is sitting in his house, not leaving it. He doesn\'t have to.') },
      { id: 'jukebox', ...spot('grill', 'jukebox', { x: 0, y: 164, w: 271, h: 519 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('Somebody played the same sad song three times. It was Miller.') },
      { id: 'door', ...spot('grill', 'door', { x: 187, y: 103, w: 200, h: 479 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!millerHere(g)) firstVisit(g, 'grill5', 'No Miller. Just the pelican, and it never picks up the check.');
    },
  },

  // ------------------------------------------------------------ The Bell house (Diane)
  bell: {
    location: 'bell',
    name: 'The Bell house',
    art: (g) => rendered('bell', g.s.time, { figures: [['diane', FIG.diane, RENDERS.bell.marks.diane]] }),
    hotspots: [
      { id: 'diane', ...spot('bell', 'diane', { x: 900, y: 400, w: 170, h: 420 }), kind: 'talk', label: 'Diane Bell', do: (g) => g.talk('diane') },
      { id: 'photo', ...spot('bell', 'photo', { x: 1150, y: 170, w: 200, h: 150 }), kind: 'look', label: 'Team photo',
        do: (g) => g.bark('Marcus Bell with the Roxbury Bulldogs, all of them squinting into the sun. He\'s the only one not making a face. He looks like a man who\'s on time.') },
      { id: 'legos', ...spot('bell', 'legos', { x: 560, y: 760, w: 360, h: 120 }), kind: 'look', label: 'Legos',
        do: (g) => g.bark('A Lego castle with a moat. Load-bearing, she said. I believe her.') },
      { id: 'tests', ...spot('bell', 'tests', { x: 1150, y: 640, w: 220, h: 90 }), kind: 'look', label: 'Spelling tests',
        do: (g) => g.bark('Fourth-grade spelling tests. Somebody spelled "diamond" with two m\'s. Somebody got a gold star anyway.') },
      { id: 'window', ...spot('bell', 'window', { x: 555, y: 57, w: 400, h: 364 }), kind: 'look', label: 'Front window',
        do: (g) => g.bark('A bike on its side by the porch steps. A quiet street where nothing happens. I\'d like to keep it that way.') },
      { id: 'glove', ...spot('bell', 'glove', { x: 955, y: 225, w: 110, h: 190 }), kind: 'look', label: 'Glove on the railing',
        do: (g) => g.bark('A boy\'s glove on the porch railing, broken in just right. His dad taught him that.') },
      { id: 'couch', ...spot('bell', 'couch', { x: 0, y: 330, w: 420, h: 360 }), kind: 'look', label: 'Couch',
        do: (g) => g.bark('A crocheted blanket on the couch. Somebody\'s grandmother made it. Somebody\'s grandmother makes everything in a house like this.') },
      { id: 'door', ...spot('bell', 'door', { x: 470, y: 180, w: 160, h: 450 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'bell', 'A small house in the flats south of Wilshire. A tidy lawn. A bike by the steps. Two kids live here, and a woman who answers the door with a red pen.'),
  },

  // ------------------------------------------------------------ Valentin & Co. (Celeste)
  valentin: {
    location: 'valentin',
    name: 'Valentin & Co. · Rodeo Drive',
    art: (g) => rendered('valentin', g.s.time, { figures: [['celeste', FIG.celeste]] }),
    hotspots: [
      { id: 'celeste', ...spot('valentin', 'celeste', { x: 740, y: 250, w: 125, h: 300 }), kind: 'talk', label: 'Celeste Valentin', do: (g) => g.talk('celeste') },
      { id: 'counter', ...spot('valentin', 'counter', { x: 640, y: 480, w: 660, h: 300 }), kind: 'look', label: 'Counter',
        do: (g) => g.bark('A subpoena on the glass, face up. For the first time, she isn\'t wearing the earrings.') },
      { id: 'case', ...spot('valentin', 'case', { x: 180, y: 520, w: 360, h: 230 }), kind: 'look', label: 'Display case', do: (g) => g.bark('Diamonds behind glass. One empty velvet slot where something used to sit. She left it empty on purpose.') },
      { id: 'door', ...spot('valentin', 'door', { x: 1340, y: 240, w: 170, h: 380 }), kind: 'look', label: 'Private door', do: (g) => g.bark('"Private." Where the very good paste gets made. The FBI would like a word with it.') },
      { id: 'street', x: 0, y: 760, w: 600, h: 140, kind: 'go', label: 'Back to Rodeo Drive', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'valentin5', 'Valentin & Co. Same chandelier. A different Celeste. This one has a lawyer.'),
  },

  // ------------------------------------------------------------ Peaches, the bar (Lorraine, Deacon, Ricky)
  peaches: {
    location: 'peaches',
    name: 'Peaches · Waterfront',
    art: (g) => rendered('peaches', 3, { figures: [
      ['lorraine', FIG.bartender, RENDERS.peaches.marks.bartender],
      ['deaconTee', FIG.thug, { x: 330, y: 700, height: 390 }],
      rickyHere(g) && ['ricky', FIG.ricky],
    ] }),
    hotspots: [
      { id: 'lorraine', ...spot('peaches', 'bartender', { x: 510, y: 263, w: 124, h: 273 }), kind: 'talk', label: 'Lorraine', do: (g) => g.talk('lorraine') },
      { id: 'ricky', ...spot('peaches', 'ricky', { x: 1267, y: 210, w: 190, h: 418 }), kind: 'talk', label: 'Ricky Salas', if: rickyHere, do: (g) => g.talk('ricky') },
      { id: 'sign', ...spot('peaches', 'sign', { x: 466, y: 112, w: 400, h: 99 }), kind: 'look', label: 'Neon sign',
        do: (g) => g.bark('Peaches. The bar. My {peaches} has started calling it "the other place."') },
      { id: 'jukebox', ...spot('peaches', 'jukebox', { x: 1157, y: 272, w: 223, h: 376 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('The piano player nodded at me. Last week he played something slow. Tonight he\'s playing something hopeful. He knows.') },
      { id: 'door', ...spot('peaches', 'door', { x: 219, y: 220, w: 197, h: 394 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
      // after the door so Deacon, on his stool in front of it, takes the click
      { id: 'deacon', x: 255, y: 320, w: 160, h: 140, kind: 'talk', label: 'Deacon', do: (g) => g.talk('deacon') },
    ],
    onEnter: (g) => firstVisit(g, 'peaches5', 'Peaches. The piano. Lorraine at the taps. And on a stool by the door, a familiar shape in a T-shirt two sizes too small.'),
  },

  // ------------------------------------------------------------ Wayman's Laundromat, the back room
  laundromat: {
    location: 'laundromat',
    name: "{wayman}'s Laundromat · The back room",
    art: () => rendered('wayman', 3, { figures: [['wayman', { ...FIG.wayman, seated: true }]] }),
    hotspots: [
      { id: 'wayman', ...spot('wayman', 'wayman', { x: 820, y: 330, w: 170, h: 400 }), kind: 'talk', label: '{wayman}', do: (g) => g.talk('wayman') },
      { id: 'poster', ...spot('wayman', 'poster', { x: 651, y: 248, w: 503, h: 198 }), kind: 'look', label: 'Wall of string',
        do: (g) => g.bark("The wall of string. He hasn't taken it down. He added a string to a picture of a yogurt. I don't know how he knows.") },
      { id: 'rig', ...spot('wayman', 'window', { x: 1135, y: 245, w: 201, h: 146 }), kind: 'look', label: "{wayman}'s rig",
        do: (g) => g.bark('A satellite dish, a colander and a lot of tape. It runs plates. Do not ask it anything else.') },
      { id: 'couch', x: 1180, y: 560, w: 300, h: 180, kind: 'look', label: 'The couch',
        do: (g) => g.bark("{angela}'s couch is still made up. He's keeping it like a museum. There's a velvet rope. It's a shoelace.") },
      { id: 'exit', x: 0, y: 180, w: 120, h: 440, kind: 'go', label: 'Out the front', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'laundromat5', 'The Castle. Dryers thumping. {wayman} is building something out of a satellite dish and a colander.'),
  },

  // ------------------------------------------------------------ The Roxbury Little League field (finale, night)
  field: {
    location: 'field',
    name: 'Roxbury Little League field',
    noTravel: 'Not now. Not with {mendoza} in the dugout.',
    art: (g) => rendered('field', 3, { variant: g.flag('lights') ? 'lit' : 'night', figures: [
      ['mendoza', FIG.thug, FIELD_MARKS.mendoza],
      ['ricky', FIG.ricky, FIELD_MARKS.ricky],
    ] }),
    hotspots: [
      { id: 'mendoza', x: 180, y: 400, w: 150, h: 310, kind: 'talk', label: '{mendoza}', if: (g) => g.flag('lights'), do: (g) => g.talk('mendoza') },
      { id: 'ricky', x: 400, y: 430, w: 150, h: 310, kind: 'look', label: 'Ricky', do: (g) => g.bark('Ricky, looking at the grass. He learned that from Silk.') },
      { id: 'towers', ...spot('field', 'towers', { x: 1355, y: 0, w: 175, h: 640 }), kind: 'look', label: 'Light tower',
        do: (g) => g.bark("Marcus Bell's bulbs. Lit up like a ballgame. He'd have liked that.") },
      { id: 'locker', ...spot('field', 'locker', { x: 91, y: 392, w: 81, h: 282 }), kind: 'look', label: 'Locker: M. BELL',
        do: (g) => g.bark('His name, stenciled on the door. Coach M. Bell. The door is hanging open now.') },
      { id: 'sign', ...spot('field', 'sign', { x: 730, y: 535, w: 270, h: 90 }), kind: 'look', label: 'Backstop sign',
        do: (g) => g.bark('Roxbury Little League. Six years of his own money. Tonight it finally paid out.') },
      { id: 'bleachers', ...spot('field', 'bleachers', { x: 1100, y: 470, w: 480, h: 230 }), kind: 'look', label: 'Bleachers',
        do: (g) => g.bark("Miller's people are up there somewhere. I hope. I really hope.") },
    ],
    onEnter: (g) => {
      if (!g.flag('lights')) {
        g.cutscene('field', () => { g.set('lights'); g.go('field'); g.talk('mendoza'); });
      }
    },
  },
};
