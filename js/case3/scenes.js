// @ts-check
// Chapter 3 scenes. Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
import { rendered, spot, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { sfx } from '../audio.js';

export const millerHere = (g) => g.at('Morning', 'Afternoon');
/** Every board question answered: Shame knows where to be on Sunday. */
export const readyToGo = (g) => ['D1', 'D2', 'D3', 'D4'].every((d) => g.deduced(d));
const deaconAway = (g) => g.flag('deacon_away_' + g.s.day);

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const SCENES = {
  // ------------------------------------------------------------ Peaches, the bar (Lorraine, no Ricky)
  peaches: {
    location: 'peaches',
    name: 'Peaches · Waterfront',
    art: () => rendered('peaches', 3, { figures: [['lorraine', FIG.bartender, RENDERS.peaches.marks.bartender]] }),
    hotspots: [
      { id: 'lorraine', ...spot('peaches', 'bartender', { x: 510, y: 263, w: 124, h: 273 }), kind: 'talk', label: 'Lorraine', do: (g) => g.talk('lorraine') },
      { id: 'ricky_glass', ...spot('peaches', 'ricky_glass', { x: 1206, y: 419, w: 42, h: 37 }), kind: 'look', label: "Ricky's glass",
        do: (g) => g.bark("Ricky's whiskey. Still half full. First time in his life he left a drink behind.") },
      { id: 'sign', ...spot('peaches', 'sign', { x: 466, y: 112, w: 400, h: 99 }), kind: 'look', label: 'Neon sign',
        do: (g) => g.bark('Peaches. Named after a woman who broke three noses. Her daughter keeps a shotgun next to the peanuts. Good family.') },
      { id: 'shelves', ...spot('peaches', 'shelves', { x: 389, y: 237, w: 675, h: 184 }), kind: 'look', label: 'Bottles', do: (g) => g.bark('Somewhere on that shelf is a bottle with my name on it. Lorraine says forty dollars for the excitement.') },
      { id: 'jukebox', ...spot('peaches', 'jukebox', { x: 1157, y: 272, w: 223, h: 376 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('The piano player took over from the jukebox. He plays like nothing happened. In this bar, nothing ever did.') },
      { id: 'exit', ...spot('peaches', 'exit', { x: 1502, y: 91, w: 98, h: 687 }), kind: 'go', label: 'Back exit (the alley)', do: (g) => g.go('alley') },
      { id: 'door', ...spot('peaches', 'door', { x: 219, y: 220, w: 197, h: 394 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!g.has('S_silk')) g.give('S_silk');
    },
  },

  // ------------------------------------------------------------ The alley behind Peaches
  alley: {
    location: 'peaches',
    name: 'Behind Peaches',
    art: () => rendered('alley', 3),
    hotspots: [
      { id: 'door', ...spot('alley', 'door', { x: 253, y: 161, w: 167, h: 712 }), kind: 'go', label: 'Back into Peaches', do: (g) => g.go('peaches') },
      { id: 'matchbook', ...spot('alley', 'matchbook', { x: 875, y: 806, w: 40, h: 26 }), kind: 'look', label: 'Something in the puddle', do: (g) => g.closeup('matchbook') },
      { id: 'footprints', ...spot('alley', 'footprints', { x: 785, y: 545, w: 93, h: 213 }), kind: 'look', label: 'Footprints',
        do: (g) => g.bark('Size eleven, running. Then not running. He stopped at the pay phone to make a call.') },
      { id: 'phone', ...spot('alley', 'phone', { x: 615, y: 317, w: 84, h: 170 }), kind: 'look', label: 'Pay phone',
        do: (g) => {
          sfx.play('coin-drop');
          if (!g.flag('redial')) { g.set('redial'); g.money(-1, 'A quarter for the redial. Plus inflation.'); }
          g.bark('Receiver still swinging. I drop a quarter and hit redial. Busy signal. Ricky called somebody who did not want to hear from him.');
        } },
      { id: 'dumpster', ...spot('alley', 'dumpster', { x: 885, y: 418, w: 316, h: 343 }), kind: 'look', label: 'Dumpster', do: (g) => g.bark("Ricky's not in it. I checked. Professional courtesy.") },
      { id: 'end', ...spot('alley', 'end', { x: 458, y: 350, w: 746, h: 88 }), kind: 'go', label: 'Out to the street', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'alley', 'The alley smells like the ocean and old fryer oil. Ricky ran fast. Fast enough to lose something.'),
  },

  // ------------------------------------------------------------ Office
  office: {
    location: 'office',
    name: 'Shame Investigations',
    art: (g) => rendered('office', g.s.time, { figures: [['peaches', FIG.peaches]] }),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: (g) => (readyToGo(g) ? 'Drive to Tijuana' : 'Leave the office'),
        do: (g) => (readyToGo(g) ? g.talk('goodbye') : g.travel()) },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => g.bark(readyToGo(g) ? 'Somewhere south of that smog, {angela} is waiting. Or running. With her, the same thing.' : "Black sedan across the street. Same one as yesterday. {mendoza}'s not even pretending.") },
      { id: 'peaches', ...spot('office', 'peaches', { x: 1110, y: 300, w: 170, h: 290 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'computer', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'use', label: "{peaches}'s computer", do: (g) => g.computer() },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'Phone',
        do: (g) => {
          if (g.flag('ricky_will_call') && !g.flag('ricky_called') && !g.has('C_match')) return g.bark("Ricky's going to call tonight. I want something to hit him with first. Whatever he dropped in that alley.");
          if (g.flag('ricky_will_call') && !g.flag('ricky_called') && g.at('Evening', 'Night')) { sfx.play('phone-ring'); return g.talk('ricky'); }
          if (g.flag('ricky_will_call') && !g.flag('ricky_called')) return g.bark('Miller said Ricky would call tonight. A man like Ricky only calls after dark.');
          return g.bark('Nobody to call. Nobody who would pick up.');
        } },
      { id: 'photo', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: 'Polaroid of the mirror',
        do: (g) => g.closeup('mirror') },
      { id: 'whiskey', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: 'Glass', do: (g) => g.bark('One drink for the nerves. The nerves want three.') },
    ],
    onEnter: (g) => firstVisit(g, 'office3', 'Home. Three days to find twelve diamonds, two crooks and one woman who never stays found.'),
  },

  // ------------------------------------------------------------ The Pelican Grill
  grill: {
    location: 'grill',
    name: 'The Pelican Grill',
    art: (g) => rendered('grill', g.s.time, { figures: [millerHere(g) && ['miller', FIG.miller]] }),
    hotspots: [
      { id: 'miller', ...spot('grill', 'miller', { x: 870, y: 134, w: 230, h: 508 }), kind: 'talk', label: 'Detective Miller', if: millerHere, do: (g) => g.talk('miller') },
      { id: 'coffee', ...spot('grill', 'coffee', { x: 751, y: 589, w: 130, h: 108 }), kind: 'look', label: 'Coffee', do: (g) => g.bark('Same cup, same coffee, same fifty cents. The only thing in my life that stays put.') },
      { id: 'pie', ...spot('grill', 'pie', { x: 772, y: 282, w: 126, h: 74 }), kind: 'look', label: 'Pie', do: (g) => g.bark('Miller finally ordered the pie. Things must be bad.') },
      { id: 'window', ...spot('grill', 'window', { x: 1158, y: 0, w: 353, h: 528 }), kind: 'look', label: 'Window', do: (g) => g.bark('The road down the coast runs straight to the border. Two hours if nobody shoots at you.') },
      { id: 'jukebox', ...spot('grill', 'jukebox', { x: 0, y: 164, w: 271, h: 519 }), kind: 'look', label: 'Jukebox', do: (g) => g.bark('Still every song about a woman who left. Today it sounds like a weather report.') },
      { id: 'door', ...spot('grill', 'door', { x: 187, y: 103, w: 200, h: 479 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (!millerHere(g)) firstVisit(g, 'grill3', 'No Miller. Just the pie and the pelican, and neither one of them is talking.');
    },
  },

  // ------------------------------------------------------------ Club Mirage, the staff door
  mirage: {
    location: 'mirage',
    name: 'Club Mirage · Staff door',
    art: (g) => rendered('mirage', 3, { figures: [!deaconAway(g) && ['deacon', FIG.thug]] }),
    hotspots: [
      { id: 'deacon', ...spot('mirage', 'deacon', { x: 560, y: 260, w: 130, h: 300 }), kind: 'talk', label: 'Deacon', if: (g) => !deaconAway(g), do: (g) => g.talk('deacon') },
      { id: 'truck', ...spot('mirage', 'truck', { x: 1160, y: 0, w: 440, h: 880 }), kind: 'use', label: 'Delivery truck',
        do: (g) => {
          if (deaconAway(g)) return g.bark('The driver and Deacon are still arguing about a missing box of napkins. I may have taken the napkins.');
          g.set('deacon_away_' + g.s.day);
          g.refreshScene();
          g.bark('I pop the truck\'s back latch and step into the dark. The driver starts yelling about his linens. Deacon walks over to yell back.');
        } },
      { id: 'ledger', ...spot('mirage', 'ledger', { x: 905, y: 413, w: 77, h: 26 }), kind: 'look', label: 'Clipboard on the crates',
        do: (g) => {
          if (!deaconAway(g)) { g.heat(1, 'Deacon watched you reach for the clipboard.'); return g.bark('I reach for the clipboard. Deacon turns his head. I admire the brickwork instead.'); }
          g.closeup('ledger');
        } },
      { id: 'sign', ...spot('mirage', 'sign', { x: 479, y: 116, w: 438, h: 78 }), kind: 'look', label: 'Neon sign', do: (g) => g.bark("Club Mirage. Everything in there is fake except the money and the bouncers.") },
      { id: 'door', ...spot('mirage', 'door', { x: 559, y: 256, w: 177, h: 365 }), kind: 'look', label: 'Staff door', if: (g) => deaconAway(g),
        do: (g) => g.bark("Unguarded for once. I could walk right in. I could also walk right into {mendoza}'s office. Not tonight.") },
      { id: 'street', ...spot('mirage', 'street', { x: 214, y: 78, w: 191, h: 530 }), kind: 'go', label: 'Back to the street', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'mirage', 'Club Mirage, from the back. Wrong night to come in the front. Wrong face to come in at all.'),
  },

  // ------------------------------------------------------------ Pier 9, the Lucky Static
  pier: {
    location: 'pier',
    name: 'Pier 9 · Slip 9',
    art: () => rendered('pier', 3),
    hotspots: [
      { id: 'tv', ...spot('pier', 'tv', { x: 1008, y: 238, w: 246, h: 180 }), kind: 'look', label: 'Cabin window',
        do: (g) => g.bark("A TV wired to a car battery, still on. Channel 12, Tijuana. The cantina's on their weather cam. {wayman} was watching the street outside Cantina El Faro.") },
      { id: 'porthole', ...spot('pier', 'porthole', { x: 803, y: 254, w: 109, h: 110 }), kind: 'look', label: 'Porthole', do: (g) => g.closeup('note') },
      { id: 'cockpit', ...spot('pier', 'cockpit', { x: 265, y: 338, w: 275, h: 96 }), kind: 'look', label: 'Cockpit bench', do: (g) => g.closeup('ticket') },
      { id: 'cabin', ...spot('pier', 'cabin', { x: 725, y: 192, w: 611, h: 273 }), kind: 'look', label: 'Cabin',
        do: (g) => g.bark("Somebody's been through the cabin already. Cushions cut, drawers out. Same work as the beach house. They didn't find anything here either.") },
      { id: 'boat', ...spot('pier', 'boat', { x: 81, y: 405, w: 1519, h: 304 }), kind: 'look', label: 'The Lucky Static', do: (g) => g.bark('Lucky Static. Only {wayman} would name a boat after interference.') },
      { id: 'sign', ...spot('pier', 'sign', { x: 1452, y: 228, w: 148, h: 420 }), kind: 'look', label: 'Slip sign', do: (g) => g.bark('Slip 9. Bay 9. Ricky wrote it down because he knew he would forget. Ricky forgets a lot of things. Like how to keep quiet.') },
      { id: 'dock', ...spot('pier', 'dock', { x: 0, y: 600, w: 1600, h: 250 }), kind: 'go', label: 'Back down the dock', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'pier', 'Pier 9. Fog, rope, diesel. And a boat that looks like it was named by a man who talks to satellites.'),
  },

  // ------------------------------------------------------------ Cantina El Faro, upstairs (finale)
  cantina: {
    location: 'cantina',
    name: 'Cantina El Faro · Upstairs',
    noTravel: "Not now. Not with her standing right there.",
    art: () => rendered('cantina', 3, { figures: [['angela', FIG.angela]] }),
    hotspots: [
      { id: 'angela', ...spot('cantina', 'angela', { x: 850, y: 270, w: 125, h: 270 }), kind: 'talk', label: '{angela}', do: (g) => g.talk('angela') },
      { id: 'pouch', ...spot('cantina', 'pouch', { x: 560, y: 630, w: 100, h: 85 }), kind: 'look', label: 'Velvet pouch', do: (g) => g.bark("A velvet pouch, tied tight. Something small and heavy in it. I don't have to open it to know what it is.") },
      { id: 'window', ...spot('cantina', 'window', { x: 1200, y: 190, w: 140, h: 200 }), kind: 'look', label: 'Window', do: (g) => g.bark('Avenida Revolución, three in the morning. The neon says El Faro. The lighthouse. Funny name for a place people come to hide.') },
      { id: 'fan', ...spot('cantina', 'fan', { x: 550, y: 0, w: 470, h: 125 }), kind: 'look', label: 'Ceiling fan', do: (g) => g.bark('The fan has been dying since the seventies. It is taking its time. I respect that.') },
      { id: 'bed', ...spot('cantina', 'bed', { x: 1028, y: 500, w: 572, h: 262 }), kind: 'look', label: 'Bed', do: (g) => g.bark("Made, tight, military corners. She hasn't slept. She's been sitting at that window waiting for somebody.") },
      { id: 'mirror', ...spot('cantina', 'mirror', { x: 0, y: 220, w: 70, h: 180 }), kind: 'look', label: 'Mirror', do: (g) => g.bark('No lipstick on this one. Yet.') },
    ],
    onEnter: (g) => firstVisit(g, 'cantina', 'Rooms upstairs. Cash only. No questions. A ceiling fan that has been dying since the seventies. And her.'),
  },
};

