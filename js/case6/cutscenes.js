// @ts-check
// Chapter 6 cutscenes. Each returns panels:
// { art, caption?, music?, sounds?, stings?, silence?, stopStings?, lines: [speaker, text][] }.
// Painted panels live in assets/scenes/case6/; the rest are the painted rooms with people on their marks.
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { WALL_MARKS } from './scenes.js';

const hotel = (t) => renderedPanel('hotel', t, { figures: [['peachesHat', FIG.peaches]] });
const courtyard = (people = []) => renderedPanel('casa', 3, { figures: people });
const wall = (people) => renderedPanel('walls', 3, { variant: 'night', figures: people });
const ALL_ON_WALL = [['ortega', FIG.ortega], ['angela', FIG.angela], ['tomas', FIG.mudo]];

/** A painted Chapter 6 panel (assets/scenes/case6/). */
const painting = (name) => `<img src="assets/scenes/case6/${name}.webp" alt="" draggable="false">`;

const BANTER = [
  [
    ['peaches', "I'm going to sleep with the phrasebook under my pillow. Maybe it soaks in."],
    ['shame', '*Night in Cartagena. Music from three different radios. A man in a straw hat across the street, and Angela in a concrete room with a high window.*'],
  ],
  [
    ['peaches', 'The man at the desk says the coffee here is the best in the world. I said, prove it. He made me four cups. I can see through time now.'],
    ['shame', 'Go to sleep, {peaches}.'],
  ],
  [
    ['shame', '*Thursday night. The flight is at six. Whatever happens, it happens tonight.*'],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: painting('plane'),
      caption: 'Chapter 6 · The Walled City',
      sounds: { 0: 'plane-landing' },
      lines: [
        ['narr', "*I told {peaches} she didn't have to come.*"],
        ['peaches', "I've never been out of the country, Shame. I've never been out of the county. I bought a hat.", 'happy'],
        ['shame', "It's ten o'clock at night."],
        ['peaches', "It's a night hat."],
      ],
    },
    {
      art: painting('balcony'),
      caption: 'Cartagena · Monday night',
      lines: [
        ['narr', '*A narrow street inside the walls. The balcony on the postcard is right in front of me: a big old house, the shutters closed, police tape across the door, already gone gray.*'],
        ['narr', '*The card has no stamp because nobody mailed it. Somebody wanted me to find this exact balcony.*'],
      ],
    },
    {
      art: painting('fountain'),
      caption: 'Casa Marisol',
      lines: [
        ['narr', "*Inside. A courtyard full of dead leaves and moonlight. A dry fountain. {angela} sitting on the edge of it, as if she'd been waiting all week. Maybe she had.*"],
        ['angela', 'You took the postcard literally. You always did.'],
        ['shame', 'You left it in an insurance file.'],
        ['angela', "I asked the man from Hartwell & Lowe to put it in the envelope. His father handled my father's claim. He owed us. And I didn't think you'd come."],
        ['shame', 'Yes, you did.'],
        ['angela', 'Yes, I did.', 'happy'],
        ['angela', "This was my house. My father, my brother, me, and twelve stones in a safe behind my mother's portrait."],
        ['angela', 'In 1989, they came in the night. My father was never the same. Tomás went looking for the men who did it, and they threw him off the city wall.'],
        ['shame', '{mendoza}.'],
        ['angela', "{mendoza} was there. I spent ten years on him. But {mendoza} was a driver in 1989, Shame. A driver doesn't know which safe is behind which painting. Somebody told him.", 'angry'],
        ['shame', 'And you came home to find out who.'],
      ],
    },
    {
      art: courtyard([['angela', FIG.angela]]),
      sounds: { 0: 'car-doors' },
      lines: [
        ['narr', '*Flashlights through the front shutters. Car doors. A voice in Spanish, then in English.*'],
        ['ortega', "Señorita Fleur. Or Marisol. I don't mind which. Please come out."],
        ['angela', "The cistern, under the fountain. Get in. Don't argue with me, not tonight."],
        ['shame', 'Angela...'],
        ['angela', "Tomás's room. The blue tile. And find the man in the photograph, Shame. Promise me."],
      ],
    },
    {
      art: painting('grate'),
      sounds: { 0: 'grate', 4: 'handcuffs' },
      lines: [
        ['narr', '*I drop into the dark. Through the grate: polished shoes on the stones. A tall man in a pale uniform, a mustache, a kind voice.*'],
        ['ortega', "Captain Rafael Ortega. You've been very hard to find, señorita. An American lawyer is very anxious to see you. He says you sold his client a piece of glass.", 'smiling'],
        ['angela', 'Your American lawyer can wait one more day.'],
        ['ortega', "Three. Friday morning, the six o'clock flight. I'll take you myself."],
        ['ortega', "I wouldn't want anything to happen to you on the way.", 'smiling'],
      ],
    },
    {
      art: courtyard(),
      lines: [
        ['narr', '*They take her. The courtyard goes dark again. Water drips in the cistern.*'],
        ['narr', '*Three days. Then a plane, and a captain who "wouldn\'t want anything to happen to her." I\'ve heard that tone before. Usually from a man who\'s already decided.*'],
      ],
    },
  ],

  nightfall: (g) => {
    const left = g.case.deadline.day - g.s.day;
    if (left <= 0) return [{ art: hotel(3), caption: `Day ${g.s.day} · Midnight`, lines: [
      ['narr', "*Midnight. The flight is at six. And I'm in a hotel room, listening to a ceiling fan.*"],
    ] }];
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (left === 1) lines.push(['peaches', "Tomorrow's Thursday, Shame. The plane's Friday at six in the morning. That means tomorrow night is the last night."]);
    if (g.s.heat >= 6) lines.push(['peaches', 'There are two straw hats across the street now. They brought chairs.']);
    return [{ art: hotel(3), caption: `Day ${g.s.day} · Night`, lines }];
  },

  /** San Ignacio at midnight: Ortega brings Angela up the ramp. */
  wall: () => [
    {
      art: wall([]),
      caption: 'Baluarte de San Ignacio · Midnight',
      silence: true,
      stings: { 0: 'thirteen-pelicans' },
      lines: [
        ['narr', "*Midnight on the wall where they threw a boy into the sea. Twelve years ago, almost to the night. I don't believe in signs. But I brought one anyway.*"],
        ['narr', '*Headlights on the road below. Three men come up the ramp: two officers, and Ortega, holding {angela} by the arm. Her hands are cuffed in front of her.*'],
      ],
    },
  ],

  /** The pelican, then Tomás speaks for the first time in twelve years. */
  reveal: () => [
    {
      art: wall([['ortega', FIG.ortega], ['angela', FIG.angela], ['tomas', FIG.mudo, { ...WALL_MARKS.tomas, x: 1500 }]]),
      silence: true,
      lines: [
        ['narr', "*Footsteps on the stones. Out of the dark at the end of the rampart, a man in a faded cap, a slate around his neck. Ortega's flashlight finds him. The scar on his throat.*"],
        ['narr', "*{angela} makes a sound that isn't a word.*"],
      ],
    },
    {
      art: painting('slate'),
      stopStings: true,   // the music drops out when Tomás speaks
      sounds: { 0: 'slate-crack' },
      lines: [
        ['narr', "*He takes the slate from around his neck and drops it on the stones. It cracks. When he speaks, his voice is a ruined rasp, like it hasn't been used in a very long time. Because it hasn't.*"],
        ['tomas', 'Hola, Rafael.'],
      ],
    },
    {
      art: wall(ALL_ON_WALL),
      lines: [
        ['ortega', '...No.', 'surprised'],
        ['tomas', 'You held my arms. {mendoza} held my legs. The American watched. He said, "If the boy talks, the girl is next."'],
        ['tomas', "So I didn't talk. For twelve years."],
        ['tomas', "I'm talking now."],
      ],
    },
    {
      art: painting('flash') + '<div class="cs-flash"></div>',
      sounds: { 0: 'flashbulb' },
      lines: [
        ['narr', '*A flashbulb. Then another. Julio, at the top of the ramp, with a camera bigger than his head, shooting as fast as the flash will charge.*'],
        ['narr', '*The two officers look at Ortega. Then at the camera. Then at each other. They walk down the ramp, and they don\'t look back.*'],
        ['ortega', 'Where are you going?', 'cornered'],
        ['ortega', 'You think this is about me? I was twenty years old. He paid for my mother\'s operation. He paid for everything.', 'cornered'],
        ['ortega', 'He will not stop. The American never stops.', 'cornered'],
        ['shame', 'Give me the key, Captain.'],
      ],
    },
    {
      art: painting('reunion'),
      music: 'happy-ending',
      lines: [
        ['narr', "*His hand is shaking when he holds out the key. I unlock the cuffs. {angela} doesn't look at me. She walks straight past me, down the rampart, to her brother, and puts both hands on his face like she's checking he's real.*"],
        ['angela', 'You let me think you were dead.'],
        ['tomas', 'You let me think you were safe.'],
        ['angela', 'Twelve years. Twelve years, Tomás.', 'happy'],
        ['tomas', 'I know. I counted. Thirteen pelicans.'],
        ['narr', "*Some things you don't watch. I looked out at the sea and gave them the wall.*"],
      ],
    },
  ],

  closing: () => [
    {
      art: hotel(0),
      caption: 'Hotel Bóvedas · The next morning',
      music: 'happy-ending',
      lines: [
        ['peaches', 'Did you call by one?', 'surprised'],
        ['shame', 'Twelve fifty-eight.'],
        ['peaches', "I KNEW you'd call. I didn't know. But I knew.", 'happy'],
      ],
    },
    {
      art: painting('frontpage'),
      lines: [
        ['narr', "*Channel 12 doesn't reach Cartagena. El Universal does. Julio's photo across the front page: Ortega on the wall with his hands out, and a ghost with a scar standing in the flashlight.*"],
        ['angela', "Ortega's talking. To a prosecutor from Bogotá, for six hours. {mendoza}'s going to hear about it by lunch."],
        ['shame', 'And the American?'],
        ['angela', 'Ortega never knew his real name. Just "el abogado." Money came. Orders came. But Tomás knew.'],
      ],
    },
    {
      art: painting('voss-1989'),
      lines: [
        ['narr', '*Tomás takes the soft old plastic bag out of his shirt and hands me the other half of the photograph. Señor Marisol, shaking hands with a tall American in an expensive suit. A signet ring. A smile like a closing argument.*'],
        ['narr', '*Twelve years younger. More hair. Same teeth.*'],
        ['peaches', "Shame. That's the lawyer. From the TV. The nine-hundred-dollars-an-hour man.", 'surprised'],
        ['shame', "*Harlan Voss. Disbarred in Nevada in '86. Back in practice in '87. And in '88, he took a long trip south and found a family with twelve diamonds and no lawyer.*"],
        ['shame', '*He sold Señor Marisol the policy. He sent {mendoza} and Ortega for the stones. He took the London money through the trust. And twelve years later, he walked {mendoza} out of court and tried to have {angela} shipped home in a box.*'],
        ['shame', '*{mendoza} was never at the top. He was just the man Voss sent to carry things.*'],
      ],
    },
    {
      art: hotel(0),
      silence: true,
      sounds: { 0: 'rotary-ring' },
      stings: { 1: 'voss-phone-sting' },
      lines: [
        ['narr', '*The black phone on the nightstand rings. Everybody looks at it.*'],
        ['voss', "Mr. Shame. Harlan Voss. I hope I'm not calling too early. I represent Mr. {mendoza}, as you know. As of about an hour ago, I also represent Captain Ortega."],
        ['shame', 'You get around.'],
        ['voss', "I like to keep busy. I understand you're flying home Saturday. Flight 914, landing at Los Angeles at six-forty. I'll send a car."],
        ['shame', "I'll take a cab."],
        ['voss', 'Nobody takes a cab in Los Angeles, Mr. Shame. Welcome home.'],
      ],
    },
    {
      art: hotel(0),
      caption: 'The End · The Walled City',
      lines: [
        ['angela', 'Was that him?'],
        ['shame', 'That was him.'],
        ['tomas', "Then we're coming with you."],
        ['peaches', '...I need a different hat.'],
      ],
    },
  ],

  lose_deadline: () => [
    {
      art: hotel(0),
      caption: 'Friday, 6 AM',
      sounds: { 0: 'rotary-ring' },
      lines: [
        ['narr', '*The flight boards without {angela} on it. Ortega\'s car never reached the airport.*'],
        ['peaches', 'Shame, the airline says there was no prisoner on the list. There was never a prisoner on the list.', 'surprised'],
      ],
    },
  ],
  lose_home: () => [
    {
      art: painting('plane'),
      caption: 'First class',
      lines: [
        ['narr', "*{peaches} didn't say a word the whole flight. A week later, a two-line story in El Universal: a woman's body, no name, found off Bocagrande.*"],
        ['peaches', "Don't. Just don't.", 'angry'],
      ],
    },
  ],
  lose_taken: () => [
    {
      art: wall([]),
      caption: 'Gone',
      lines: [
        ['narr', '*Taillights on the coast road. Then nothing. Twelve wooden pelicans in a cannon slot, and not one of them could help her.*'],
      ],
    },
  ],
  lose_burned: () => [
    {
      art: hotel(3),
      caption: 'Burned',
      lines: [
        ['narr', '*Two straw hats and a police car, outside the hotel at dawn. Deported by noon, with a stamp in my passport that means "don\'t come back."*'],
        ['peaches', "They took my hat, Shame. They said it was evidence.", 'angry'],
      ],
    },
  ],
};
