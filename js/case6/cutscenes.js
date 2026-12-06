// @ts-check
// Chapter 6 cutscenes. Each returns panels:
// { art, caption?, music?, sounds?, stings?, silence?, stopStings?, lines: [speaker, text][] }.
// Panels are drawn stand-ins until painted panels arrive (story/Chapter-6-Sound-and-Art-List.md lists them).
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG, VB } from '../art/kit.js';
import { WALL_MARKS } from './scenes.js';

const hotel = (t) => renderedPanel('hotel', t, { figures: [['peaches', FIG.peaches]] });
const courtyard = (people = []) => renderedPanel('casa', 3, { figures: people });
const wall = (people) => renderedPanel('walls', 3, { variant: 'night', figures: people });
const ALL_ON_WALL = [['ortega', FIG.ortega], ['angela', FIG.angela], ['tomas', FIG.mudo]];

/** The plane window: lights on a black sea, the walled city lit up gold. */
function planePanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#1a1a20"/>
    <rect x="420" y="90" width="760" height="720" rx="300" fill="#d6d2c6"/>
    <rect x="480" y="150" width="640" height="600" rx="260" fill="#050814"/>
    <clipPath id="pw"><rect x="480" y="150" width="640" height="600" rx="260"/></clipPath>
    <g clip-path="url(#pw)">
      <rect x="480" y="470" width="640" height="300" fill="#081428"/>
      <path d="M600 560 L700 520 L760 520 L760 500 L820 500 L840 520 L960 520 L1000 560 L940 610 L700 620 Z" fill="#e8b048" opacity="0.85"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${620 + ((i * 53) % 360)}" cy="${530 + ((i * 29) % 80)}" r="3" fill="#fff3c0"/>`).join('')}
      <path d="M600 560 L700 520 L960 520 L1000 560 L940 610 L700 620 Z" fill="none" stroke="#ffd27a" stroke-width="4"/>
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${500 + ((i * 97) % 600)}" cy="${180 + ((i * 41) % 260)}" r="1.5" fill="#fff" opacity="0.7"/>`).join('')}
    </g>
    <ellipse cx="1300" cy="820" rx="200" ry="60" fill="#2a2a32"/>
  </svg>`;
}

/** The balcony from the postcard, for real: a narrow street, bougainvillea, police tape. */
function balconyPanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#0b1022"/>
    <rect x="0" y="0" width="420" height="900" fill="#2a2440"/><rect x="1180" y="0" width="420" height="900" fill="#3a2a30"/>
    <rect x="420" y="80" width="760" height="820" fill="#5a4a3a"/>
    <rect x="560" y="300" width="480" height="20" fill="#2a1a10"/>
    ${Array.from({ length: 22 }, (_, i) => `<rect x="${570 + i * 21}" y="320" width="5" height="90" fill="#2a1a10"/>`).join('')}
    <rect x="620" y="140" width="140" height="160" fill="#2a1a10"/><rect x="840" y="140" width="140" height="160" fill="#2a1a10"/>
    ${Array.from({ length: 50 }, (_, i) => `<circle cx="${540 + ((i * 47) % 520)}" cy="${110 + ((i * 31) % 120)}" r="${10 + (i % 4) * 3}" fill="${i % 5 ? '#a0185a' : '#1e5a2a'}" opacity="0.8"/>`).join('')}
    <rect x="700" y="560" width="200" height="340" fill="#2a1a10"/>
    <line x1="680" y1="650" x2="920" y2="700" stroke="#f2d000" stroke-width="12"/><line x1="680" y1="720" x2="920" y2="660" stroke="#f2d000" stroke-width="12"/>
    <rect x="80" y="620" width="230" height="150" fill="#f2a65a" transform="rotate(-8 195 695)"/>
    <rect x="80" y="700" width="230" height="70" fill="#1e5a7a" transform="rotate(-8 195 695)"/>
    <rect x="0" y="780" width="420" height="120" fill="#000" opacity="0.4"/>
  </svg>`;
}

/** Through the cistern grate: polished shoes on the stones, flashlights. */
function gratePanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#020204"/>
    <rect x="200" y="100" width="1200" height="520" fill="#1a1a2a"/>
    <path d="M520 420 q60 -30 130 0 l10 40 l-150 0 z" fill="#111"/><path d="M700 430 q60 -30 130 0 l10 40 l-150 0 z" fill="#111"/>
    <rect x="530" y="200" width="110" height="220" fill="#d6cfb2"/><rect x="710" y="210" width="110" height="220" fill="#d6cfb2"/>
    <path d="M1000 120 L1300 600 L800 600 Z" fill="#fff8d0" opacity="0.12"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${200 + i * 78}" y="100" width="26" height="520" fill="#2a2a2a"/>`).join('')}
    <rect x="200" y="100" width="1200" height="26" fill="#2a2a2a"/><rect x="200" y="594" width="1200" height="26" fill="#2a2a2a"/>
    <rect x="0" y="620" width="1600" height="280" fill="#050508"/>
  </svg>`;
}

/** The two halves of the 1989 photograph. Left: Marisol, Mendoza, Ortega. Right: the American. */
function photoHalf(side) {
  const left = `
    <rect x="300" y="160" width="520" height="600" fill="#b8a68a"/>
    <rect x="320" y="520" width="480" height="220" fill="#8a7a62"/>
    <rect x="340" y="250" width="110" height="330" fill="#5a5048"/><circle cx="395" cy="230" r="34" fill="#8a7464"/><path d="M370 222 h50 v-10 h-50 z" fill="#2a2a2a"/>
    <rect x="490" y="300" width="100" height="280" fill="#2a2a2a"/><circle cx="540" cy="275" r="32" fill="#7a6454"/>
    <rect x="640" y="270" width="110" height="300" fill="#4a4a4a"/><circle cx="695" cy="245" r="34" fill="#9a8474"/>
    <path d="M750 380 q40 0 70 10" stroke="#9a8474" stroke-width="22" fill="none"/>
    <path d="M820 160 l-12 40 l14 40 l-16 40 l12 40 l-14 40 l16 40 l-12 40 l14 40 l-12 40 l12 40 l-12 40 l10 40 L820 760" fill="none" stroke="#f4ecd8" stroke-width="10"/>`;
  const right = `
    <rect x="780" y="160" width="520" height="600" fill="#b8a68a"/>
    <rect x="800" y="520" width="480" height="220" fill="#8a7a62"/>
    <path d="M780 160 l12 40 l-14 40 l16 40 l-12 40 l14 40 l-16 40 l12 40 l-14 40 l12 40 l-12 40 l12 40 l-10 40 L780 760" fill="none" stroke="#f4ecd8" stroke-width="10"/>
    <path d="M800 390 q40 -10 90 0" stroke="#c8ac94" stroke-width="22" fill="none"/>
    <circle cx="885" cy="392" r="9" fill="#d4a840"/>
    <rect x="890" y="250" width="150" height="360" fill="#5a5d63"/><circle cx="965" cy="215" r="44" fill="#c8ac94"/>
    <path d="M920 196 q45 -40 90 0" fill="#3a3028"/><path d="M945 232 q20 12 40 0" stroke="#fff" stroke-width="5" fill="none"/>
    <path d="M950 260 L965 330 L980 260 Z" fill="#f2efe8"/><path d="M962 270 L965 330 L968 270 Z" fill="#1f2b45"/>`;
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#2a1d14"/>
    <g transform="rotate(${side === 'left' ? -3 : 3} 800 450)" style="filter: sepia(0.9)">
      ${side === 'left' ? left : right}
    </g>
    <text x="800" y="860" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#c9b89a" text-anchor="middle">Casa Marisol · 1989</text>
  </svg>`;
}

/** The slate on the stones, cracked. */
function slatePanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#1a1a24"/>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${120 + i * 110}" x2="1600" y2="${80 + i * 110}" stroke="#000" stroke-opacity="0.3" stroke-width="3"/>`).join('')}
    <g transform="rotate(-12 800 470)">
      <rect x="520" y="300" width="560" height="360" fill="#6e4b2a"/><rect x="545" y="325" width="510" height="310" fill="#26302a"/>
      <path d="M700 325 L760 450 L720 520 L800 635" stroke="#111" stroke-width="8" fill="none"/>
      <text x="620" y="440" font-family="'Segoe Print', 'Comic Sans MS', cursive" font-size="54" fill="#e8e8e0" opacity="0.6">WHERE.</text>
      <line x1="800" y1="300" x2="800" y2="160" stroke="#8a7a5a" stroke-width="4"/>
    </g>
  </svg>`;
}

/** El Universal's front page: Ortega with his hands out, a ghost with a scar in the flashlight. */
function frontPagePanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#3a2516"/>
    <g transform="rotate(-2 800 450) translate(0 70) scale(0.92) translate(70 0)">
      <rect x="330" y="40" width="940" height="840" fill="#ece6d6"/>
      <text x="800" y="130" font-family="Georgia, serif" font-weight="bold" font-size="76" text-anchor="middle" fill="#1a1a1a">EL UNIVERSAL</text>
      <line x1="370" y1="155" x2="1230" y2="155" stroke="#1a1a1a" stroke-width="4"/>
      <text x="800" y="225" font-family="Georgia, serif" font-weight="bold" font-size="46" text-anchor="middle" fill="#1a1a1a">EL FANTASMA DE SAN IGNACIO</text>
      <rect x="380" y="260" width="840" height="430" fill="#1a1a1a"/>
      <circle cx="1000" cy="380" r="160" fill="#fff" opacity="0.18"/>
      <rect x="520" y="360" width="90" height="300" fill="#bdb6a0"/><circle cx="565" cy="335" r="34" fill="#9a8a74"/>
      <path d="M610 420 l80 -20" stroke="#9a8a74" stroke-width="20"/>
      <rect x="950" y="370" width="90" height="290" fill="#6a6a6a"/><circle cx="995" cy="345" r="34" fill="#b0a08a"/><line x1="975" y1="372" x2="1015" y2="368" stroke="#5a2a2a" stroke-width="5"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="380" y="${720 + i * 16}" width="${i % 3 ? 400 : 360}" height="7" fill="#777"/><rect x="820" y="${720 + i * 16}" width="${i % 2 ? 400 : 380}" height="7" fill="#777"/>`).join('')}
    </g>
  </svg>`;
}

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
      art: planePanel(),
      caption: 'Chapter 6 · The Walled City',
      lines: [
        ['narr', "*I told {peaches} she didn't have to come.*"],
        ['peaches', "I've never been out of the country, Shame. I've never been out of the county. I bought a hat.", 'happy'],
        ['shame', "It's ten o'clock at night."],
        ['peaches', "It's a night hat."],
      ],
    },
    {
      art: balconyPanel(),
      caption: 'Cartagena · Monday night',
      lines: [
        ['narr', '*A narrow street inside the walls. The balcony on the postcard is right in front of me: a big old house, the shutters closed, police tape across the door, already gone gray.*'],
        ['narr', '*The card has no stamp because nobody mailed it. Somebody wanted me to find this exact balcony.*'],
      ],
    },
    {
      art: courtyard([['angela', FIG.angela]]),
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
      sounds: { 0: 'door-close' },
      lines: [
        ['narr', '*Flashlights through the front shutters. Car doors. A voice in Spanish, then in English.*'],
        ['ortega', "Señorita Fleur. Or Marisol. I don't mind which. Please come out."],
        ['angela', "The cistern, under the fountain. Get in. Don't argue with me, not tonight."],
        ['shame', 'Angela...'],
        ['angela', "Tomás's room. The blue tile. And find the man in the photograph, Shame. Promise me."],
      ],
    },
    {
      art: gratePanel(),
      sounds: { 4: 'handcuffs' },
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
      art: slatePanel(),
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
      art: wall(ALL_ON_WALL) + '<div class="cs-flash"></div>',
      sounds: { 0: 'tv-click', 1: 'tv-click' },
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
      art: wall([['angela', FIG.angela, { ...WALL_MARKS.angela, x: 1130 }], ['tomas', FIG.mudo]]),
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
      art: frontPagePanel(),
      lines: [
        ['narr', "*Channel 12 doesn't reach Cartagena. El Universal does. Julio's photo across the front page: Ortega on the wall with his hands out, and a ghost with a scar standing in the flashlight.*"],
        ['angela', "Ortega's talking. To a prosecutor from Bogotá, for six hours. {mendoza}'s going to hear about it by lunch."],
        ['shame', 'And the American?'],
        ['angela', 'Ortega never knew his real name. Just "el abogado." Money came. Orders came. But Tomás knew.'],
      ],
    },
    {
      art: photoHalf('right'),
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
      sounds: { 0: 'phone-ring' },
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
      sounds: { 0: 'phone-ring' },
      lines: [
        ['narr', '*The flight boards without {angela} on it. Ortega\'s car never reached the airport.*'],
        ['peaches', 'Shame, the airline says there was no prisoner on the list. There was never a prisoner on the list.', 'surprised'],
      ],
    },
  ],
  lose_home: () => [
    {
      art: planePanel(),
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
