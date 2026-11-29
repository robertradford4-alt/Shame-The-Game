// @ts-check
// Case 1 scenes: what's where, and what happens when you click it.
// Hotspot rectangles are in the 1600x900 art space. Ctrl+Shift+D outlines them.
import { rendered, spot } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';

export const nicoHere = (g) => !(g.s.heat >= 6 && !g.flag('nico_confessed'));
export const pruittHere = (g) => !g.at('Afternoon');
export const dezHere = (g) => g.at('Evening', 'Night');

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const SCENES = {
  // ------------------------------------------------------------ Office
  office: {
    location: 'office',
    name: 'Shame Investigations',
    // Rendered in Blender (blender/build_office.py). Hotspot rectangles come from the 3D objects.
    art: (g) => rendered('office', g.s.time, { figures: [['peaches', FIG.peaches]] }),
    hotspots: [
      { id: 'board', ...spot('office', 'board', { x: 112, y: 172, w: 376, h: 316 }), kind: 'use', label: 'Deduction board', do: (g) => g.board() },
      { id: 'door', ...spot('office', 'door', { x: 520, y: 168, w: 172, h: 352 }), kind: 'go', label: 'Leave the office', do: (g) => g.travel() },
      { id: 'window', ...spot('office', 'window', { x: 712, y: 102, w: 336, h: 376 }), kind: 'look', label: 'Window',
        do: (g) => g.bark(g.s.time >= 2 ? 'Beverly Hills at night. Palm trees, money, and somebody always lying about both.' : 'Beverly Hills in daylight. Everybody looks innocent from up here.') },
      { id: 'peaches', ...spot('office', 'peaches', { x: 1110, y: 300, w: 170, h: 290 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'computer', ...spot('office', 'computer', { x: 1295, y: 445, w: 220, h: 200 }), kind: 'use', label: "{peaches}'s computer", do: (g) => g.computer() },
      { id: 'phone', ...spot('office', 'phone', { x: 600, y: 530, w: 140, h: 80 }), kind: 'use', label: 'Call {sunny}', do: (g) => g.talk('sunny') },
      { id: 'rent', ...spot('office', 'rent', { x: 420, y: 585, w: 140, h: 95 }), kind: 'look', label: 'Rent notice', do: (g) => g.closeup('rent') },
      { id: 'photo', ...spot('office', 'photo', { x: 772, y: 580, w: 140, h: 105 }), kind: 'look', label: 'Photo', do: (g) => g.closeup('photo') },
      { id: 'whiskey', ...spot('office', 'whiskey', { x: 920, y: 540, w: 50, h: 60 }), kind: 'look', label: 'Glass', do: (g) => g.bark('Breakfast of champions. Also lunch.') },
    ],
  },

  // ------------------------------------------------------------ Hotel Belcourt
  lobby: {
    location: 'hotel',
    name: 'Hotel Belcourt · Lobby',
    art: (g) => rendered('lobby', g.s.time, { figures: [nicoHere(g) && ['nico', FIG.nico], g.s.heat >= 4 && ['lurker', FIG.thug]] }),
    hotspots: [
      { id: 'nico', ...spot('lobby', 'nico', { x: 300, y: 250, w: 130, h: 270 }), kind: 'talk', label: 'Nico, the concierge', if: nicoHere, do: (g) => g.talk('nico') },
      { id: 'lurker', ...spot('lobby', 'lurker', { x: 836, y: 280, w: 90, h: 320 }), kind: 'look', person: true, label: 'Man by the door', if: (g) => g.s.heat >= 4,
        do: (g) => g.bark("Big guy by the door, reading the same newspaper for an hour. Upside down. {mendoza}'s people. They're getting close.") },
      { id: 'desk', ...spot('lobby', 'desk', { x: 130, y: 520, w: 500, h: 280 }), kind: 'look', label: 'Concierge desk',
        do: (g) => {
          if (nicoHere(g)) return g.bark("Nico's guarding that desk like it owes him money.");
          if (!g.has('C9')) return g.closeup('envelope');
          return g.bark('Empty now. Nico left in a hurry.');
        } },
      { id: 'entrance', ...spot('lobby', 'entrance', { x: 656, y: 236, w: 248, h: 330 }), kind: 'go', label: 'Front entrance (valet)', do: (g) => g.go('valet') },
      { id: 'security', ...spot('lobby', 'security', { x: 958, y: 296, w: 134, h: 270 }), kind: 'go', label: 'Security office', do: (g) => g.go('security') },
      { id: 'elevator', ...spot('lobby', 'elevator', { x: 1150, y: 212, w: 250, h: 356 }), kind: 'go', label: 'Elevators',
        do: (g) => (g.has('C4') ? g.go('room1114') : g.bark('Elevators need a room key past the third floor. Classy place.')) },
      { id: 'stairs', ...spot('lobby', 'stairs', { x: 1424, y: 300, w: 104, h: 268 }), kind: 'go', label: 'Service stairs', do: (g) => g.go('stairwell') },
      { id: 'chandelier', ...spot('lobby', 'chandelier', { x: 720, y: 20, w: 160, h: 150 }), kind: 'look', label: 'Chandelier', do: (g) => g.bark('That chandelier costs more than my whole career.') },
      { id: 'fountain', ...spot('lobby', 'fountain', { x: 610, y: 620, w: 380, h: 180 }), kind: 'look', label: 'Fountain', do: (g) => g.bark('Coins in the fountain. Rich people wishing for more.') },
    ],
    onEnter: (g) => {
      if (!nicoHere(g) && !g.flag('bark:nicofled')) {
        g.set('bark:nicofled');
        g.bark("Nico's desk is empty and his coat's gone. Somebody scared him off. Maybe he left something behind.");
        return;
      }
      firstVisit(g, 'lobby', 'The Belcourt. Marble, brass and money. A man died here last night and the carpet\'s already been cleaned.');
    },
  },

  stairwell: {
    location: 'hotel',
    name: 'Belcourt · Service stairs',
    art: () => rendered('stairwell', 0, { figures: [['daniels', FIG.daniels]] }),
    hotspots: [
      { id: 'daniels', ...spot('stairwell', 'daniels', { x: 255, y: 280, w: 150, h: 420 }), kind: 'talk', label: 'Officer Daniels', do: (g) => g.talk('daniels') },
      { id: 'up', ...spot('stairwell', 'up', { x: 820, y: 60, w: 300, h: 300 }), kind: 'look', label: 'Stairs up', do: (g) => g.bark('Eleven floors of concrete. Nobody takes these stairs on purpose.') },
      { id: 'scuffs', ...spot('stairwell', 'scuffs', { x: 720, y: 440, w: 170, h: 150 }), kind: 'look', label: 'Steps', do: (g) => g.closeup('scuffs') },
      { id: 'chalk', ...spot('stairwell', 'chalk', { x: 620, y: 700, w: 420, h: 120 }), kind: 'look', label: 'Chalk outline',
        do: (g) => g.bark('Chalk outline at the bottom of the stairs. Face up, arms neat. Real neat, for a fall.') },
      { id: 'bag', ...spot('stairwell', 'bag', { x: 1110, y: 550, w: 230, h: 180 }), kind: 'look', label: 'Evidence box',
        do: (g) => (g.flag('bag_open') ? g.closeup('bag') : g.bark('Evidence bag. Daniels is watching it like a hawk with a pension.')) },
      { id: 'door', ...spot('stairwell', 'door', { x: 34, y: 214, w: 160, h: 430 }), kind: 'go', label: 'Back to the lobby', do: (g) => g.go('lobby') },
    ],
    onEnter: (g) => firstVisit(g, 'stairs', 'Service stairs. Cold, ugly, and not one camera pointed this way. Interesting.'),
  },

  security: {
    location: 'hotel',
    name: 'Belcourt · Security office',
    art: (g) => rendered('security', 0, { figures: [pruittHere(g) && ['pruitt', FIG.pruitt]] }),
    hotspots: [
      { id: 'pruitt', ...spot('security', 'pruitt', { x: 1130, y: 250, w: 160, h: 450 }), kind: 'talk', label: 'Gil Pruitt', if: pruittHere, do: (g) => g.talk('pruitt') },
      { id: 'monitors', ...spot('security', 'monitors', { x: 490, y: 104, w: 620, h: 330 }), kind: 'look', label: 'Monitors', do: (g) => g.bark('Twelve cameras. All working fine today. Funny how that goes.') },
      { id: 'log', ...spot('security', 'log', { x: 670, y: 500, w: 260, h: 110 }), kind: 'look', label: 'Log book',
        do: (g) => (pruittHere(g) ? g.bark("Not with Pruitt standing right there. I'll come back when he's out on rounds.") : g.closeup('log')) },
      { id: 'schedule', ...spot('security', 'schedule', { x: 1200, y: 160, w: 170, h: 220 }), kind: 'look', label: 'Rounds schedule',
        do: (g) => g.bark('Rounds schedule. Afternoons, Pruitt walks the floors. Good to know.') },
      { id: 'door', ...spot('security', 'door', { x: 40, y: 196, w: 164, h: 460 }), kind: 'go', label: 'Back to the lobby', do: (g) => g.go('lobby') },
    ],
    onEnter: (g) => {
      if (!pruittHere(g)) firstVisit(g, 'secempty', "Office is empty. Pruitt's out on rounds. Nobody's watching the watchman.");
    },
  },

  room1114: {
    location: 'hotel',
    name: 'Belcourt · Room 1114',
    art: (g) => rendered('room1114', g.s.time, { props: g.has('G1') ? [] : ['glass'] }),
    hotspots: [
      { id: 'bucket', ...spot('room1114', 'bucket', { x: 350, y: 440, w: 80, h: 120 }), kind: 'look', label: 'Ice bucket',
        do: (g) => g.bark("Champagne's still half full. She left in a hurry, or she didn't like the company.") },
      // the glass sits in front of the bucket, so it is listed after it and wins the overlap
      { id: 'glass', ...spot('room1114', 'glass', { x: 300, y: 440, w: 140, h: 130 }), kind: 'look', label: 'Champagne glass', if: (g) => !g.has('G1'), do: (g) => g.closeup('glass') },
      { id: 'mirror', ...spot('room1114', 'mirror', { x: 700, y: 190, w: 200, h: 280 }), kind: 'look', label: 'Mirror', do: (g) => g.bark('Just me. Looking good, considering.') },
      { id: 'closet', ...spot('room1114', 'closet', { x: 1290, y: 170, w: 220, h: 470 }), kind: 'look', label: 'Closet',
        do: (g) => g.bark('She packed fast. Left one hanger with a white ribbon on it. Hat ribbon.') },
      { id: 'bed', ...spot('room1114', 'bed', { x: 860, y: 520, w: 600, h: 300 }), kind: 'look', label: 'Bed',
        do: (g) => g.bark('Bed\'s made. Either she never slept in it, or she\'s very neat. She was always very neat.') },
      { id: 'window', ...spot('room1114', 'window', { x: 300, y: 110, w: 320, h: 300 }), kind: 'look', label: 'Window', do: (g) => g.bark('Eleventh floor. Nice view of everybody else\'s money.') },
      { id: 'door', ...spot('room1114', 'door', { x: 30, y: 200, w: 160, h: 430 }), kind: 'go', label: 'Back to the lobby', do: (g) => g.go('lobby') },
    ],
    onEnter: (g) => firstVisit(g, 'room', "Room 1114. Her perfume's still in here. Some things you don't forget."),
  },

  valet: {
    location: 'hotel',
    name: 'Belcourt · Valet stand',
    art: (g) => rendered('valet', g.s.time, { figures: [dezHere(g) && ['dez', FIG.dez]], fx: g.s.time === 3 ? ['rain'] : [] }),
    hotspots: [
      { id: 'dez', ...spot('valet', 'dez', { x: 760, y: 280, w: 125, h: 440 }), kind: 'talk', label: 'Dez, the valet', if: dezHere, do: (g) => g.talk('dez') },
      { id: 'doors', ...spot('valet', 'doors', { x: 1190, y: 380, w: 220, h: 200 }), kind: 'go', label: 'Back inside', do: (g) => g.go('lobby') },
      { id: 'podium', ...spot('valet', 'podium', { x: 890, y: 540, w: 170, h: 210 }), kind: 'look', label: 'Valet podium',
        do: (g) => g.bark(dezHere(g) ? 'Valet podium. Dez keeps his headshots in the key drawer.' : 'Nobody at the podium. The valet works evenings.') },
      { id: 'car', ...spot('valet', 'car', { x: 140, y: 540, w: 600, h: 220 }), kind: 'look', label: 'Car', do: (g) => g.bark("Somebody's sports car. Not mine. Mine's the one with the dent.") },
    ],
  },

  // ------------------------------------------------------------ Valentin & Co.
  showroom: {
    location: 'valentin',
    name: 'Valentin & Co. · Rodeo Drive',
    art: (g) => rendered('valentin', g.s.time, { figures: [['celeste', FIG.celeste]] }),
    hotspots: [
      { id: 'celeste', ...spot('valentin', 'celeste', { x: 740, y: 250, w: 125, h: 300 }), kind: 'talk', label: 'Celeste Valentin', do: (g) => g.talk('celeste') },
      { id: 'counter', ...spot('valentin', 'counter', { x: 640, y: 480, w: 660, h: 300 }), kind: 'look', label: 'Counter',
        do: (g) => g.bark("Every ring under that glass has a price she won't say out loud. If you have to ask, you're me.") },
      { id: 'case', ...spot('valentin', 'case', { x: 180, y: 520, w: 360, h: 230 }), kind: 'look', label: 'Display case',
        do: (g) => g.bark("A ring in there costs more than my building. And my building's not cheap. It's just bad.") },
      { id: 'necklace', ...spot('valentin', 'necklace', { x: 160, y: 210, w: 300, h: 220 }), kind: 'look', label: 'Necklace',
        do: (g) => g.bark('Diamond necklace. The kind people get killed over. Or married over. Same thing, sometimes.') },
      { id: 'door', ...spot('valentin', 'door', { x: 1340, y: 240, w: 170, h: 380 }), kind: 'look', label: 'Private door', do: (g) => g.bark('"Private." She\'ll have to invite me.') },
    ],
    onEnter: (g) => firstVisit(g, 'valentin', 'Valentin & Co. The air in here smells like money and judgment.'),
  },

  // ------------------------------------------------------------ Wayman's back room
  wayman: {
    location: 'wayman',
    name: "Wayman's spot",
    art: () => rendered('wayman', 3, { figures: [['wayman', { ...FIG.wayman, seated: true }]] }),
    hotspots: [
      { id: 'wayman', ...spot('wayman', 'wayman', { x: 820, y: 330, w: 170, h: 400 }), kind: 'talk', label: '{wayman}', do: (g) => g.talk('wayman') },
      { id: 'machines', ...spot('wayman', 'machines', { x: 80, y: 380, w: 640, h: 200 }), kind: 'look', label: 'Washing machines',
        do: (g) => g.bark("Machine number three has been on spin since 1989. {wayman} says it's \"surveillance noise.\"") },
      { id: 'window', ...spot('wayman', 'window', { x: 1180, y: 130, w: 280, h: 220 }), kind: 'look', label: 'Window', do: (g) => g.bark('Tinfoil on the window. For the satellites. Obviously.') },
      { id: 'poster', ...spot('wayman', 'poster', { x: 880, y: 160, w: 200, h: 250 }), kind: 'look', label: 'Poster', do: (g) => g.bark('"They are listening." Who? Exactly.') },
      { id: 'couch', ...spot('wayman', 'couch', { x: 1040, y: 500, w: 480, h: 220 }), kind: 'look', label: 'Couch', do: (g) => g.bark("I'm not sitting on that. I've seen what {wayman} eats.") },
    ],
    onEnter: (g) => firstVisit(g, 'wayman', "{wayman}'s office. A laundromat that never washes anything."),
  },
};
