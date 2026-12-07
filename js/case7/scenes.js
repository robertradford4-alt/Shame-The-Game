// @ts-check
// Chapter 7 scenes. Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
// Script: story/Chapter-7-Script.md.
import { rendered, spot, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { sfx } from '../audio.js';

export const millerHere = (g) => g.at('Morning', 'Afternoon');
/** Every board question answered. */
export const boardDone = (g) => ['D1', 'D2', 'D3', 'D4'].every((d) => g.deduced(d));
/** Everything the roof needs: the board, the wire, Tomás, Silk, the meeting, and Nico's list. */
export const setUp = (g) => boardDone(g) && g.flag('wired') && g.flag('tomas_in') && g.flag('silk_out') && g.flag('meeting_set') && g.flag('on_list');
const nicoHere = (g) => g.at('Evening', 'Night');
/** Silk waits in the black car behind Peaches in the evening, once the board is done. */
const silkHere = (g) => boardDone(g) && g.at('Evening', 'Night') && !g.flag('silk_out');

export const ROOF_MARKS = RENDERS.roof.marks;

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

/** Midnight: up the service elevator to Voss's party. */
function toRoof(g) {
  g.set('finale');
  g.cutscene('roof', () => { g.go('roof'); g.talk('vossFinal'); });
}

export const SCENES = {
  // ------------------------------------------------------------ The office (home; tossed on the first day)
  office: {
    location: 'office',
    name: 'Shame Investigations',
    art: (g) => (g.s.day === 1
      ? rendered('officeTossed', g.s.time, { figures: [['peaches', FIG.peaches]] })
      : rendered('office', g.s.time, { figures: [['peaches', FIG.peaches]] })),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: 'Leave the office', do: (g) => g.travel() },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => g.bark(g.s.day === 1
          ? 'The lock on the door is drilled, so somebody came in by the door. The window is just a window. Wilshire, going about its business.'
          : 'Somewhere up Wilshire, past the palm trees, there\'s a glass tower with a brass plate. He can probably see my window from his. I hope he\'s looking.') },
      { id: 'peaches', ...spot('office', 'peaches', { x: 1110, y: 300, w: 170, h: 290 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'computer', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'use', label: "{peaches}'s computer", do: (g) => g.computer() },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'The phone', do: (g) => g.talk('phone') },
      { id: 'coat', x: 750, y: 200, w: 100, h: 330, kind: 'look', label: 'Coat on the hook',
        do: (g) => {
          const a = g.give('C_left');
          const got = g.give('C_right') || a;
          g.bark(got
            ? 'Inside pocket, where it\'s been since Cartagena: both halves of the photograph, in Tomás\'s soft old plastic bag.'
            : 'Both halves of the photograph, still in the inside pocket. Twelve years in a dead man\'s shirt. Four days in mine.');
        } },
      { id: 'check', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: (g) => (g.has('C_offer') ? 'The check' : 'Envelope on the desk'),
        do: (g) => {
          if (g.give('C_offer')) return g.bark('Two hundred and fifty thousand, on the Voss & Associates account, signed with a fountain pen. Undated. A man who leaves the date blank wants you to know he can stop it any time.');
          g.bark('A quarter of a million dollars, undated. It\'s the most money that\'s ever been on this desk. It\'s also the ugliest.');
        } },
      { id: 'lock', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: (g) => (g.s.day === 1 ? 'Drilled lock' : 'New lock'),
        do: (g) => g.bark(g.s.day === 1
          ? 'A professional job. Professionals don\'t leave the drawers on the floor unless they want you to see the drawers on the floor.'
          : 'A new lock. The locksmith said "Wilshire? Who\'d you make mad?" {peaches} said "a lawyer." He charged double.') },
    ],
    onEnter: (g) => firstVisit(g, 'office7', "Monday. Every drawer on the floor, the couch gutted, the filing cabinet on its face. {peaches} says she's not cleaning it until somebody apologizes."),
  },

  // ------------------------------------------------------------ Peaches, the bar (Lorraine, Deacon, the Marisols; Silk out back)
  peaches: {
    location: 'peaches',
    name: 'Peaches · Waterfront',
    art: (g) => rendered('peaches', 3, { figures: [
      ['lorraine', FIG.bartender, RENDERS.peaches.marks.bartender],
      ['deaconTee', FIG.thug, { x: 330, y: 700, height: 390 }],
      ['angela', FIG.angela, { x: 1235, y: 830, height: 500 }],
      ['tomas', FIG.mudo, { x: 1440, y: 840, height: 520 }],
    ] }),
    hotspots: [
      { id: 'lorraine', ...spot('peaches', 'bartender', { x: 510, y: 263, w: 124, h: 273 }), kind: 'talk', label: 'Lorraine', do: (g) => g.talk('lorraine') },
      { id: 'angela', x: 1160, y: 330, w: 150, h: 500, kind: 'talk', label: '{angela}', do: (g) => g.talk('angela') },
      { id: 'tomas', x: 1360, y: 320, w: 150, h: 520, kind: 'talk', label: 'Tomás', do: (g) => g.talk('tomas') },
      { id: 'car', x: 1520, y: 91, w: 80, h: 687, kind: 'talk', label: 'The black car out back', if: silkHere, do: (g) => g.talk('silk') },
      { id: 'sign', ...spot('peaches', 'sign', { x: 466, y: 112, w: 400, h: 99 }), kind: 'look', label: 'Neon sign',
        do: (g) => g.bark('Peaches. The bar. Open early this week, for family. Lorraine\'s rule. Lorraine has a lot of rules, and they\'re all good ones.') },
      { id: 'jukebox', ...spot('peaches', 'jukebox', { x: 1157, y: 272, w: 223, h: 376 }), kind: 'look', label: 'Jukebox',
        do: (g) => g.bark('Somebody played a bolero. Tomás stood by the jukebox for the whole song and didn\'t say anything. That\'s allowed now. It\'s a choice now.') },
      { id: 'door', ...spot('peaches', 'door', { x: 219, y: 220, w: 197, h: 394 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
      // after the door so Deacon, on his stool in front of it, takes the click
      { id: 'deacon', x: 255, y: 320, w: 160, h: 140, kind: 'talk', label: 'Deacon', do: (g) => g.talk('deacon') },
    ],
    onEnter: (g) => {
      if (silkHere(g)) return firstVisit(g, 'silkcar', 'Through the back window: a long black car in the alley, engine running. Silk is behind the wheel, not looking at anything.');
      firstVisit(g, 'peaches7', 'Peaches, open early. Lorraine at the taps, Deacon by the door, and the Marisols at the end of the bar, a dead man and a wanted woman drinking ginger ale.');
    },
  },

  // ------------------------------------------------------------ The Pelican Grill (Miller)
  grill: {
    location: 'grill',
    name: 'The Pelican Grill',
    art: (g) => rendered('grill', g.s.time, { figures: [millerHere(g) && ['miller', FIG.miller]] }),
    hotspots: [
      { id: 'miller', ...spot('grill', 'miller', { x: 870, y: 134, w: 230, h: 508 }), kind: 'talk', label: 'Detective Miller', if: millerHere, do: (g) => g.talk('miller') },
      { id: 'coffee', ...spot('grill', 'coffee', { x: 751, y: 589, w: 130, h: 108 }), kind: 'look', label: 'Eggs', do: (g) => g.bark("Eggs Miller isn't eating. He's been not eating them since August.") },
      { id: 'window', ...spot('grill', 'window', { x: 1158, y: 0, w: 353, h: 528 }), kind: 'look', label: 'Window', do: (g) => g.bark('Blue sky, palm trees, and somewhere out there a Gulfstream with a full tank.') },
      { id: 'jukebox', ...spot('grill', 'jukebox', { x: 0, y: 164, w: 271, h: 519 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('Same sad song. Miller says it isn\'t sad, it\'s honest.') },
      { id: 'door', ...spot('grill', 'door', { x: 187, y: 103, w: 200, h: 479 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!millerHere(g)) firstVisit(g, 'grill7', 'No Miller. The pelican on the sign looks at me like it knows something. It doesn\'t. It\'s a sign.');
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
        do: (g) => g.bark('The Roxbury Bulldogs. There\'s a new photo next to the old one: the All-Stars, under the lights Marcus bought. Marcus Jr. is the only one not making a face.') },
      { id: 'glove', ...spot('bell', 'glove', { x: 955, y: 225, w: 110, h: 190 }), kind: 'look', label: 'Glove on the railing',
        do: (g) => g.bark('The glove on the railing. Broken in a little more than last time.') },
      { id: 'window', ...spot('bell', 'window', { x: 555, y: 57, w: 400, h: 364 }), kind: 'look', label: 'Front window',
        do: (g) => g.bark('A new roof. You can tell from the street. She bought the roof.') },
      { id: 'door', ...spot('bell', 'door', { x: 470, y: 180, w: 160, h: 450 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'bell7', 'The Bell house. A new roof, a new trophy in the window, the same bike by the steps.'),
  },

  // ------------------------------------------------------------ Valentin & Co. (Celeste)
  valentin: {
    location: 'valentin',
    name: 'Valentin & Co. · Rodeo Drive',
    art: (g) => rendered('valentin', g.s.time, { figures: [['celeste', FIG.celeste]] }),
    hotspots: [
      { id: 'celeste', ...spot('valentin', 'celeste', { x: 740, y: 250, w: 125, h: 300 }), kind: 'talk', label: 'Celeste Valentin', do: (g) => g.talk('celeste') },
      { id: 'counter', ...spot('valentin', 'counter', { x: 640, y: 480, w: 660, h: 300 }), kind: 'look', label: 'Counter',
        do: (g) => g.bark('No subpoena on the glass this time. The earrings are back.') },
      { id: 'case', ...spot('valentin', 'case', { x: 180, y: 520, w: 360, h: 230 }), kind: 'look', label: 'Display case', do: (g) => g.bark('Rings in a row on black velvet. Every one of them made by somebody\'s hands. That used to sound romantic.') },
      { id: 'door', ...spot('valentin', 'door', { x: 1340, y: 240, w: 170, h: 380 }), kind: 'look', label: 'Private door', do: (g) => g.bark('"Private." Her father\'s bench is back there. She still won\'t let anyone sit at it.') },
      { id: 'street', x: 0, y: 760, w: 600, h: 140, kind: 'go', label: 'Back to Rodeo Drive', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'valentin7', 'Valentin & Co. The chandelier, the velvet, Celeste. The FBI gave her the private room back. She looks like she\'s not sure she wants it.'),
  },

  // ------------------------------------------------------------ Wayman's Laundromat, the back room
  laundromat: {
    location: 'laundromat',
    name: "{wayman}'s Laundromat · The back room",
    art: () => rendered('wayman', 3, { figures: [['wayman', { ...FIG.wayman, seated: true }]] }),
    hotspots: [
      { id: 'wayman', ...spot('wayman', 'wayman', { x: 820, y: 330, w: 170, h: 400 }), kind: 'talk', label: '{wayman}', do: (g) => g.talk('wayman') },
      { id: 'poster', ...spot('wayman', 'poster', { x: 651, y: 248, w: 503, h: 198 }), kind: 'look', label: 'Wall of string',
        do: (g) => g.bark("The wall of string has a new string. It goes from a picture of a pelican to a picture of a lawyer. He didn't need me for that one.") },
      { id: 'rig', ...spot('wayman', 'window', { x: 1135, y: 245, w: 201, h: 146 }), kind: 'look', label: 'The enlarger',
        do: (g) => g.bark('A photo enlarger under a hand-lettered sign: NOT A DRYER. Somebody tested that.') },
      { id: 'exit', x: 0, y: 180, w: 120, h: 440, kind: 'go', label: 'Out the front', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'laundromat7', 'The Castle. Dryers thumping, antennas on every flat surface, and a radio scanner playing ice orders from the Belcourt roof.'),
  },

  // ------------------------------------------------------------ Men's Central Jail, the visiting room (Mendoza)
  jail: {
    location: 'jail',
    name: "Men's Central Jail · Visiting room",
    art: () => rendered('jail', 1, { figures: [['mendozaSeated', FIG.thug, RENDERS.jail.marks.mendozaSeated]] }),
    hotspots: [
      { id: 'mendoza', ...spot('jail', 'mendoza', { x: 640, y: 260, w: 320, h: 380 }), kind: 'talk', label: '{mendoza}', do: (g) => g.talk('mendoza') },
      { id: 'phone', ...spot('jail', 'phone', { x: 1120, y: 410, w: 95, h: 190 }), kind: 'look', label: 'The phone',
        do: (g) => g.bark('A phone on a steel cord. Every word goes on a tape somewhere. Today that works for me.') },
      { id: 'clock', ...spot('jail', 'clock', { x: 700, y: 60, w: 200, h: 200 }), kind: 'look', label: 'Clock',
        do: (g) => g.bark('Twenty minutes a visit. In here, time is the only thing they hand out fair.') },
      { id: 'sign', ...spot('jail', 'sign', { x: 150, y: 140, w: 260, h: 150 }), kind: 'look', label: 'Sign',
        do: (g) => g.bark('"No physical contact." The glass takes care of that.') },
      { id: 'window', ...spot('jail', 'window', { x: 80, y: 40, w: 220, h: 450 }), kind: 'look', label: 'Window',
        do: (g) => g.bark('Palm trees through the bars. Somebody planted them so the view would look like Los Angeles. It does.') },
      { id: 'exit', ...spot('jail', 'exit', { x: 0, y: 720, w: 1600, h: 180 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      sfx.play('door-close');
      if (g.s.heat >= 3 && !g.flag('jail_watcher')) {
        g.set('jail_watcher');
        g.bark('A man in a good suit two booths down, not visiting anybody, writing something down. Voss knows I\'m here.');
        return g.heat(1, "Voss's man saw you at the jail.");
      }
      firstVisit(g, 'jail7', "Men's Central. Buzzers, echoes, and a row of glass booths. {mendoza} is already sitting down, like he knew I'd come.");
    },
  },

  // ------------------------------------------------------------ The Belcourt lobby (Nico; the roof at midnight)
  lobby: {
    location: 'belcourt',
    name: 'Hotel Belcourt · Lobby',
    art: (g) => rendered('lobby', g.s.time, { figures: [nicoHere(g) && ['nico', FIG.nico]] }),
    hotspots: [
      { id: 'nico', ...spot('lobby', 'nico', { x: 300, y: 250, w: 130, h: 270 }), kind: 'talk', label: 'Nico, the concierge', if: nicoHere, do: (g) => g.talk('nico') },
      { id: 'desk', ...spot('lobby', 'desk', { x: 130, y: 520, w: 500, h: 280 }), kind: 'look', label: 'Concierge desk',
        do: (g) => g.bark('A card on the desk in silver letters: "Mr. Harlan Voss requests the pleasure. The Roof. Wednesday." Very small print: "No press."') },
      { id: 'elevator', ...spot('lobby', 'elevator', { x: 1150, y: 212, w: 250, h: 356 }), kind: 'look', label: 'Elevators', if: (g) => !(setUp(g) && g.at('Night')),
        do: (g) => g.bark(g.flag('on_list') ? 'The service elevator. Nico says it takes four minutes to the roof. He says it like a warning.' : 'The roof is private this week. The elevator wants a key I don\'t have.') },
      { id: 'stairs', ...spot('lobby', 'stairs', { x: 1424, y: 300, w: 104, h: 268 }), kind: 'look', label: 'Service stairs',
        do: (g) => g.bark('The service stairs. Where Marcus Bell went down and didn\'t come back. Everything in this story starts and ends at the Belcourt.') },
      { id: 'fountain', ...spot('lobby', 'fountain', { x: 610, y: 620, w: 380, h: 180 }), kind: 'look', label: 'Fountain', do: (g) => g.bark('Coins in the fountain. I threw one in. Don\'t tell anybody.') },
      { id: 'wait', x: 610, y: 560, w: 380, h: 60, kind: 'use', label: 'Wait here for midnight', if: (g) => setUp(g) && g.at('Evening'),
        do: (g) => { if (!g.spend(1)) g.go('lobby'); } },
      { id: 'roof', x: 1150, y: 212, w: 250, h: 356, kind: 'go', label: 'Service elevator to the roof', if: (g) => setUp(g) && g.at('Night'), do: (g) => toRoof(g) },
      { id: 'entrance', ...spot('lobby', 'entrance', { x: 656, y: 236, w: 248, h: 330 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (g.at('Night') && setUp(g) && !g.flag('finale')) return toRoof(g);
      if (g.at('Evening') && g.s.heat >= 4 && !g.flag('patrol_' + g.s.day) && !setUp(g)) {
        g.set('patrol_' + g.s.day);
        g.bark('A Beverly Hills patrol car parks across the drive and stays there while I\'m inside. Voss plays golf with somebody.');
        return g.heat(1, 'Beverly Hills police watched you at the Belcourt.');
      }
      firstVisit(g, 'lobby7', 'The Belcourt. The same marble, the same brass, the same carpet where a man died six weeks ago. It\'s been cleaned so many times it\'s a different color.');
    },
  },

  // ------------------------------------------------------------ The Belcourt roof at midnight (finale)
  roof: {
    location: 'belcourt',
    name: 'Hotel Belcourt · The roof',
    noTravel: 'Not now. Not with Voss at the rail.',
    art: (g) => rendered('roof', 3, { variant: 'night', figures: [
      g.s.status === 'playing' && ['voss', FIG.voss],
      ['tomas', FIG.mudo], ['angela', FIG.angela], ['silk', FIG.thug],
    ] }),
    hotspots: [
      { id: 'voss', x: ROOF_MARKS.voss.x - 80, y: ROOF_MARKS.voss.y - ROOF_MARKS.voss.height, w: 160, h: ROOF_MARKS.voss.height, kind: 'talk', label: 'Harlan Voss', if: (g) => g.s.status === 'playing', do: (g) => g.talk('vossFinal') },
      { id: 'lion', ...spot('roof', 'lion', { x: 0, y: 150, w: 340, h: 460 }), kind: 'look', label: 'Ice sculpture',
        do: (g) => g.bark('A lion holding a key, in ice. Melting. Nobody told him that\'s what ice does.') },
      { id: 'pool', ...spot('roof', 'pool', { x: 280, y: 470, w: 420, h: 110 }), kind: 'look', label: 'The pool', do: (g) => g.bark('Lit up blue. A champagne cork floating in it. Somebody\'s going to have to fish that out. Somebody always does.') },
      { id: 'quartet', ...spot('roof', 'quartet', { x: 480, y: 490, w: 250, h: 240 }), kind: 'look', label: 'Empty chairs', do: (g) => g.bark('The quartet packed up and left. They knew when the party was over.') },
      { id: 'city', ...spot('roof', 'city', { x: 600, y: 290, w: 660, h: 90 }), kind: 'look', label: 'Beverly Hills', do: (g) => g.bark('Twenty floors down, the stairs where it started. From up here you can\'t see them. That\'s the point of a roof.') },
      { id: 'cart', ...spot('roof', 'cart', { x: 1255, y: 405, w: 130, h: 225 }), kind: 'look', label: 'Champagne cart',
        do: (g) => { sfx.play('champagne-cork'); g.bark('One bottle left in the bucket. I opened it. Somebody should drink to this, and it isn\'t going to be Voss.'); } },
      { id: 'service', ...spot('roof', 'service', { x: 1425, y: 185, w: 175, h: 490 }), kind: 'look', label: 'Service door', do: (g) => g.bark('The service door. Silk is standing in front of it, looking at the floor.') },
    ],
  },
};
