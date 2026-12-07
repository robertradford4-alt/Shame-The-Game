// @ts-check
// Chapter 6 scenes (Cartagena). Hotspot rectangles are in the 1600x900 art space; Ctrl+Shift+D outlines them.
// All six places are drawn stand-ins until painted art arrives. Script: story/Chapter-6-Script.md.
import { rendered, spot, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { sfx } from '../audio.js';

/** Every board question answered. */
export const boardDone = (g) => ['D1', 'D2', 'D3', 'D4'].every((d) => g.deduced(d));
/** Board done, and Tomás, Julio and the meeting are all set. */
export const setUp = (g) => boardDone(g) && g.flag('tomas_in') && g.flag('julio_in') && g.flag('meeting_set');

function firstVisit(g, key, text) {
  if (g.flag('bark:' + key)) return;
  g.set('bark:' + key);
  g.bark(text);
}

export const WALL_MARKS = RENDERS.walls.marks;

export const SCENES = {
  // ------------------------------------------------------------ Hotel Bóvedas (home; Peaches, the phone, the lobby computer)
  hotel: {
    location: 'hotel',
    name: 'Hotel Bóvedas · Room 14',
    art: (g) => rendered('hotel', g.s.time, { figures: [['peachesHat', FIG.peaches]] }),
    hotspots: [
      { id: 'door', ...spot('hotel', 'door', { x: 60, y: 180, w: 180, h: 470 }), kind: 'go', label: 'Out into the city', do: (g) => g.travel() },
      { id: 'newspaper', ...spot('hotel', 'newspaper', { x: 90, y: 680, w: 180, h: 70 }), kind: 'look', label: 'Newspaper under the door',
        do: (g) => {
          if (g.give('C_paper')) return g.talk('paper');
          g.bark('El Universal. {angela} on page three, between two cops. She looks like she\'s the one arresting them.');
        } },
      { id: 'computer', ...spot('hotel', 'computer', { x: 255, y: 240, w: 150, h: 100 }), kind: 'use', label: 'The lobby computer (downstairs)', do: (g) => { sfx.play('dial-up'); g.computer(); } },
      { id: 'postcard', ...spot('hotel', 'postcard', { x: 430, y: 430, w: 115, h: 75 }), kind: 'look', label: 'The postcard',
        do: (g) => g.bark('The balcony on the front is Casa Marisol. On the back, a kiss. She knew I\'d stand right where the photographer stood.') },
      { id: 'file', ...spot('hotel', 'file', { x: 552, y: 440, w: 125, h: 60 }), kind: 'look', label: 'The claim file',
        do: (g) => g.bark('Hartwell & Lowe, claim 89-0412. Father, deceased. Son, Tomás, deceased, 1989. Daughter: Angela Marisol. Paid in full, 1990.') },
      { id: 'balcony', ...spot('hotel', 'balcony', { x: 870, y: 110, w: 320, h: 540 }), kind: 'look', label: 'Balcony',
        do: (g) => {
          if (!g.flag('straw_hat')) {
            g.set('straw_hat');
            g.bark("A man in a straw hat across the street, reading the same newspaper I just read. Second time I've seen him. Ortega's.");
            return g.heat(1, "Ortega's man in the straw hat is watching the hotel.");
          }
          g.bark(g.at('Night') ? 'The straw hat is gone. The balcony across the street is dark. That worries me more.' : 'The straw hat. Still reading. He\'s on the sports page now. Nobody reads the sports page that long.');
        } },
      { id: 'phone', ...spot('hotel', 'phone', { x: 1205, y: 540, w: 125, h: 70 }), kind: 'use', label: 'The phone', do: (g) => g.talk('phone') },
      { id: 'peaches', ...spot('hotel', 'peaches', { x: 680, y: 430, w: 170, h: 410 }), kind: 'talk', label: '{peaches}', do: (g) => g.talk('peaches') },
      { id: 'fan', x: 620, y: 40, w: 360, h: 60, kind: 'look', label: 'Ceiling fan',
        do: (g) => g.bark('It ticks every third turn. Tick. Tick. Like a clock that\'s counting down to Friday.') },
    ],
    onEnter: (g) => firstVisit(g, 'hotel6', 'Room 14. A ceiling fan that ticks, two narrow beds, and a phone that weighs more than {peaches}\' suitcase.'),
  },

  // ------------------------------------------------------------ Casa Marisol (the blue tile, the torn photograph)
  casa: {
    location: 'casa',
    name: 'Casa Marisol · The courtyard',
    art: (g) => rendered('casa', g.s.time),
    hotspots: [
      { id: 'exit', ...spot('casa', 'exit', { x: 0, y: 430, w: 150, h: 400 }), kind: 'go', label: 'Out under the tape', do: (g) => g.travel() },
      { id: 'fountain', ...spot('casa', 'fountain', { x: 630, y: 490, w: 340, h: 190 }), kind: 'look', label: 'Dry fountain',
        do: (g) => g.bark('She was sitting right here, waiting. Like she\'d been waiting all week. Maybe she had.') },
      { id: 'grate', ...spot('casa', 'grate', { x: 690, y: 712, w: 220, h: 72 }), kind: 'look', label: 'Cistern grate',
        do: (g) => sfx.play('grate') || g.bark('Last night I was down there. I can still smell it on my coat.') },
      { id: 'study', ...spot('casa', 'study', { x: 170, y: 140, w: 200, h: 240 }), kind: 'look', label: 'The study',
        do: (g) => g.bark('An empty frame on the wall where a portrait used to hang. Behind it, a safe, open, rusted on its hinges. Twelve stones used to sit in there.') },
      { id: 'angela', ...spot('casa', 'angela', { x: 700, y: 140, w: 200, h: 240 }), kind: 'look', label: "{angela}'s room",
        do: (g) => {
          if (g.give('C_photo88')) return g.bark('The bed\'s stripped. A sunburned photo of a girl and a boy on the city wall, both laughing. He\'s holding a little wooden bird.');
          g.bark('Her room. A girl lived here once who didn\'t know yet what she\'d spend twelve years doing.');
        } },
      { id: 'tomas', ...spot('casa', 'tomas', { x: 1180, y: 140, w: 200, h: 240 }), kind: 'look', label: "Tomás's room",
        do: (g) => {
          g.set('saw_tomas_room');
          g.refreshScene();
          g.bark('A soccer poster from 1989. School books. A shelf of little wooden birds, half-carved. And by the bed, one blue tile on a white wall.');
        } },
      // after the room so the tile, inside the doorway, takes the click
      { id: 'tile', ...spot('casa', 'tile', { x: 1280, y: 236, w: 60, h: 60 }), kind: 'use', label: 'The blue tile', if: (g) => g.flag('saw_tomas_room'),
        do: (g) => {
          if (g.has('C_notebook')) return g.bark('A hole in the plaster where a boy kept his secrets. Empty now. I have them.');
          sfx.play('tile-loose');
          g.bark('It comes away in my hand. Behind it, a hole in the plaster, and a schoolboy\'s notebook wrapped in a plastic bag.');
          g.give('C_notebook');
          g.give('C_torn');
        } },
    ],
    onEnter: (g) => {
      // the day after the arrest, Ortega posts a man on the front step (once)
      if (g.s.day >= 2 && !g.flag('casa_cop')) {
        g.set('casa_cop');
        g.bark('An officer on the front step, eating lunch. I went in through the side gate. He saw my shoes.');
        return g.heat(1, 'A cop saw you go into Casa Marisol.');
      }
      firstVisit(g, 'casa6', 'Twelve years since anybody lived here. The dust has dust on it.');
    },
  },

  // ------------------------------------------------------------ Plaza de la Trinidad (Doña Inés)
  plaza: {
    location: 'plaza',
    name: 'Plaza de la Trinidad · Getsemaní',
    art: (g) => rendered('plaza', g.s.time, { figures: [['ines', FIG.ines]] }),
    hotspots: [
      { id: 'ines', ...spot('plaza', 'ines', { x: 860, y: 450, w: 130, h: 320 }), kind: 'talk', label: 'Doña Inés', do: (g) => g.talk('ines') },
      { id: 'cart', ...spot('plaza', 'cart', { x: 990, y: 320, w: 300, h: 450 }), kind: 'look', label: 'Juice cart',
        do: (g) => g.bark('Mango, lulo, maracuyá, and a little carved wooden bird hanging from the umbrella, turning in the breeze.') },
      { id: 'bird', ...spot('plaza', 'bird', { x: 1040, y: 225, w: 140, h: 150 }), kind: 'look', label: 'Wooden bird',
        do: (g) => g.bark(g.has('C_pelican') ? 'The bird on her umbrella. Same notch in the beak as the one in my pocket.' : 'A little carved bird hanging from the umbrella, turning in the breeze. Somebody with patient hands made that.') },
      { id: 'church', ...spot('plaza', 'church', { x: 420, y: 60, w: 760, h: 340 }), kind: 'look', label: 'The church',
        do: (g) => g.bark('Iglesia de la Trinidad. Older than my country. The bells don\'t care what time it is.') },
      { id: 'kids', ...spot('plaza', 'kids', { x: 440, y: 590, w: 240, h: 130 }), kind: 'look', label: 'Kids playing soccer',
        do: (g) => g.bark('Kids kicking a ball across the plaza, aiming at the church steps. Somebody\'s going to break a window. Somebody always does.') },
      { id: 'exit', ...spot('plaza', 'exit', { x: 0, y: 540, w: 150, h: 200 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'plaza6', 'Getsemaní, outside the walls. Pigeons, a church, and a tiny old woman cutting a mango with a very big knife.'),
  },

  // ------------------------------------------------------------ Muelle de los Pegasos (El Mudo; until the boats go out)
  docks: {
    location: 'docks',
    name: 'Muelle de los Pegasos',
    art: (g) => rendered('docks', g.s.time, { figures: [['mudo', FIG.mudo]] }),
    hotspots: [
      { id: 'mudo', ...spot('docks', 'mudo', { x: 1370, y: 470, w: 130, h: 340 }), kind: 'talk', label: 'El Mudo', do: (g) => g.talk('mudo') },
      { id: 'carvings', ...spot('docks', 'carvings', { x: 1175, y: 660, w: 200, h: 110 }), kind: 'look',
        label: (g) => (g.has('C_pelican') ? 'The carvings' : 'Buy a carved pelican (5,000 pesos)'),
        do: (g) => {
          if (g.has('C_pelican')) return g.bark('A row of wooden pelicans for the tourists. Same hand that carved the bird in that 1988 photo. Same notch in the beak.');
          g.money(-2, 'A wooden pelican. 5,000 pesos.');
          g.give('C_pelican');
          g.bark('I put a bill on the plank. He doesn\'t look up. Same tilt of the head as the bird in that 1988 photo. Same notch in the beak.');
        } },
      { id: 'boats', ...spot('docks', 'boats', { x: 520, y: 500, w: 270, h: 90 }), kind: 'look', label: 'Boats',
        do: (g) => g.bark('A boat named Inés. Nobody names a boat after a juice lady by accident.') },
      { id: 'pelicans', ...spot('docks', 'pelicans', { x: 1140, y: 440, w: 420, h: 100 }), kind: 'look', label: 'Pelicans',
        do: (g) => g.bark('Pelicans on every post, waiting for somebody to drop a fish. Patient birds. Patient as a man on a bucket.') },
      { id: 'boys', ...spot('docks', 'boys', { x: 1060, y: 740, w: 150, h: 120 }), kind: 'look',
        label: (g) => (g.flag('boys_' + g.s.day) ? 'Dock boys' : 'Pay the dock boys to watch the hotel ($50)'),
        do: (g) => {
          if (g.flag('boys_' + g.s.day)) return g.bark('The dock boys are on it. Every straw hat in Cartagena is about to get very famous.');
          if (g.s.money < 50) return g.bark('Not enough cash. Even the dock boys want dollars.');
          g.set('boys_' + g.s.day);
          g.money(-50, 'The dock boys watch the hotel.');
          g.heat(-1);
          g.bark('Fifty dollars and the dock boys know every man in a straw hat by lunch. The one across from the hotel moves his chair back a block.');
        } },
      { id: 'exit', ...spot('docks', 'exit', { x: 0, y: 760, w: 300, h: 140 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (g.flag('bark:docks6')) return;
      g.set('bark:docks6');
      g.talk('fisherman');
    },
  },

  // ------------------------------------------------------------ Police headquarters (Ortega; Angela's cell; afternoons)
  police: {
    location: 'police',
    name: "Police headquarters · Captain Ortega's office",
    art: (g) => rendered('police', g.s.time, { figures: [['ortega', FIG.ortega]] }),
    hotspots: [
      { id: 'ortega', ...spot('police', 'ortega', { x: 1050, y: 340, w: 150, h: 420 }), kind: 'talk', label: 'Captain Ortega', do: (g) => g.talk('ortega') },
      { id: 'cells', ...spot('police', 'cells', { x: 1300, y: 160, w: 220, h: 480 }), kind: 'talk', label: 'Holding cells', do: (g) => g.talk('cellDoor') },
      { id: 'president', ...spot('police', 'president', { x: 700, y: 90, w: 200, h: 250 }), kind: 'look', label: 'Portrait',
        do: (g) => g.bark('The President, watching the captain work. He doesn\'t look like he likes what he sees either.') },
      { id: 'photo', ...spot('police', 'photo', { x: 460, y: 200, w: 150, h: 110 }), kind: 'look', label: 'Framed photo',
        do: (g) => g.bark('Ortega shaking hands with a governor. Ortega likes to be photographed shaking hands. I\'ve got one more for his collection.') },
      { id: 'virgin', ...spot('police', 'virgin', { x: 1000, y: 190, w: 140, h: 125 }), kind: 'look', label: 'Statue',
        do: (g) => g.bark('A little statue of the Virgin, with a fresh candle. Ortega prays. I wonder what for.') },
      { id: 'window', ...spot('police', 'window', { x: 60, y: 130, w: 300, h: 360 }), kind: 'look', label: 'Air conditioner',
        do: (g) => g.bark('An air conditioner that doesn\'t work, in a window that doesn\'t open, in an office where nobody sweats but me.') },
      { id: 'exit', ...spot('police', 'exit', { x: 0, y: 560, w: 80, h: 340 }), kind: 'go', label: 'Leave', do: (g) => g.travel() },
    ],
    onEnter: (g) => firstVisit(g, 'police6', 'Ceiling fans, typewriters, and a phone that never stops ringing. Nobody ever answers it.'),
  },

  // ------------------------------------------------------------ The city walls, San Ignacio (evening; the finale at night)
  walls: {
    location: 'walls',
    name: 'Baluarte de San Ignacio · The city walls',
    art: (g) => {
      const night = g.at('Night');
      const finale = night && g.flag('finale');
      return rendered('walls', g.s.time, { variant: night ? 'night' : 'evening', figures: finale ? [
        ['ortega', FIG.ortega], ['angela', FIG.angela], g.flag('tomas_spoke') && ['tomas', FIG.mudo],
      ] : [] });
    },
    hotspots: [
      { id: 'pelicans', ...spot('walls', 'pelicans', { x: 805, y: 520, w: 100, h: 90 }), kind: 'look', label: 'Wooden pelicans',
        do: (g) => g.bark(g.flag('finale') ? 'Thirteen pelicans now.' : 'Twelve birds lined up in the niches by the cannon, one for every year. The oldest are almost worn smooth. They all have the same notch in the beak.') },
      { id: 'pelicans2', ...spot('walls', 'pelicans2', { x: 805, y: 520, w: 100, h: 90 }), kind: 'look', label: 'Wooden pelicans',
        do: (g) => g.bark(g.flag('finale') ? 'Thirteen pelicans now.' : 'Twelve birds lined up in the niches by the cannon, one for every year. The oldest are almost worn smooth. They all have the same notch in the beak.') },
      { id: 'drop', ...spot('walls', 'drop', { x: 900, y: 430, w: 500, h: 110 }), kind: 'look', label: 'The drop',
        do: (g) => g.bark('Forty feet to the rocks. At high tide, more like water. If you went over in the dark, and you were nineteen, and lucky, and the fishermen were out...') },
      { id: 'city', ...spot('walls', 'city', { x: 0, y: 230, w: 560, h: 290 }), kind: 'look', label: 'The old city',
        do: (g) => g.bark('The walled city, going gold, then dark. Somewhere in there, Angela is counting the hours.') },
      { id: 'garita', ...spot('walls', 'garita', { x: 1420, y: 300, w: 130, h: 250 }), kind: 'look',
        label: (g) => (g.s.heat >= 4 && !g.at('Night') ? 'Man in a straw hat' : 'Sentry box'),
        do: (g) => {
          if (g.s.heat >= 4 && !g.at('Night') && !g.flag('hat_wall_' + g.s.day)) {
            g.set('hat_wall_' + g.s.day);
            g.bark("Him again, by the sentry box. He's not even pretending to read anymore.");
            return g.heat(1, 'The straw hat followed you to the wall.');
          }
          g.bark('A stone sentry box. Soldiers stood here for three hundred years waiting for pirates. The pirates wear suits now.');
        } },
      { id: 'wait', x: 300, y: 700, w: 500, h: 160, kind: 'use', label: 'Wait here for midnight', if: (g) => setUp(g) && g.at('Evening'),
        do: (g) => { if (!g.spend(1)) g.go('walls'); } },
      { id: 'exit', ...spot('walls', 'exit', { x: 0, y: 720, w: 260, h: 180 }), kind: 'go', label: 'Down the ramp', if: (g) => !g.flag('finale'), do: (g) => g.travel() },
    ],
    onEnter: (g) => {
      if (g.at('Night') && setUp(g) && !g.flag('finale')) {
        g.set('finale');
        return g.cutscene('wall', () => { g.go('walls'); g.talk('ortegaFinal'); });
      }
      firstVisit(g, 'walls6', 'San Ignacio at sunset. Couples on the ramparts. Vendors selling hats. And in one cannon slot, a row of little wooden birds.');
    },
  },
};
