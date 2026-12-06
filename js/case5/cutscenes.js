// @ts-check
// Chapter 5 cutscenes. Each returns panels: { art, caption?, music?, sounds?, lines: [speaker, text][] }.
// The TV, claim-file and postcard panels are drawn stand-ins until painted panels arrive
// (story/Chapter-5-Sound-and-Art-List.md lists them).
import { nightArt, portraitPanel } from '../art/scenes.js';
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG, VB } from '../art/kit.js';
import { portrait } from '../art/portraits.js';
import { CUTSCENES as CASE1 } from '../case1/cutscenes.js';
import { FIELD_MARKS } from './scenes.js';

const office = (t, extra = []) => renderedPanel('office', t, { figures: [['peaches', FIG.peaches], ...extra] });
/** Mendoza in Shame's chair, behind the desk. */
const visitPanel = () => office(2, [['mendozaSeated', FIG.thug, { x: 930, y: 760, height: 330 }]]);
const field = (lit) => renderedPanel('field', 3, { variant: lit ? 'lit' : 'night', figures: [
  ['mendoza', FIG.thug, FIELD_MARKS.mendoza], ['ricky', FIG.ricky, FIELD_MARKS.ricky],
] });

/** The little TV on the filing cabinet: Channel 12 at the courthouse. */
function tvPanel(headline, withMendoza = true) {
  const people = withMendoza
    ? `<rect x="640" y="330" width="90" height="190" rx="30" fill="#e8e2d4"/><circle cx="685" cy="300" r="34" fill="#b98457"/>
       <rect x="790" y="340" width="90" height="180" rx="30" fill="#5a5d63"/><circle cx="835" cy="310" r="32" fill="#e8c3a0"/><path d="M803 296 q32 -30 64 0" fill="#d0d0d0"/>`
    : `<rect x="760" y="340" width="90" height="180" rx="30" fill="#5a5d63"/><circle cx="805" cy="310" r="32" fill="#e8c3a0"/><path d="M773 296 q32 -30 64 0" fill="#d0d0d0"/>`;
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#1a120c"/>
    <rect x="0" y="700" width="1600" height="200" fill="#2a1d14"/>
    <rect x="380" y="620" width="840" height="280" fill="#5f6266"/><rect x="400" y="650" width="800" height="90" fill="#6d7075"/><rect x="760" y="685" width="80" height="14" rx="4" fill="#2a2a2a"/>
    <rect x="430" y="140" width="740" height="500" rx="40" fill="#2b2622"/>
    <rect x="470" y="175" width="560" height="430" rx="30" fill="#7d93a6"/>
    <rect x="470" y="175" width="560" height="430" rx="30" fill="url(#scan)" opacity="0.25"/>
    <defs><pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000"/></pattern></defs>
    <rect x="490" y="420" width="520" height="70" fill="#cfc9bd"/><rect x="490" y="490" width="520" height="40" fill="#b3ada1"/>
    <rect x="510" y="250" width="40" height="170" fill="#e9e4da"/><rect x="590" y="250" width="40" height="170" fill="#e9e4da"/><rect x="900" y="250" width="40" height="170" fill="#e9e4da"/><rect x="980" y="250" width="40" height="170" fill="#e9e4da"/>
    ${people}
    <rect x="490" y="530" width="520" height="50" fill="#a3221d"/>
    <text x="505" y="564" fill="#fff" font-family="Arial, sans-serif" font-weight="bold" font-size="26">${headline}</text>
    <text x="960" y="215" fill="#fff" font-family="Arial, sans-serif" font-weight="bold" font-size="28" text-anchor="end">12</text>
    <circle cx="1100" cy="260" r="34" fill="#4a4038"/><circle cx="1100" cy="360" r="34" fill="#4a4038"/>
    <rect x="1070" y="440" width="60" height="120" rx="8" fill="#3a332c"/>
  </svg>`;
}

/** The Hartwell & Lowe claim file, one name circled in red lipstick. */
function filePanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#3a2516"/>
    <rect x="360" y="70" width="880" height="780" fill="#d9c79f" transform="rotate(-2 800 460)"/>
    <g transform="rotate(-1 800 460)" font-family="'Courier New', monospace" fill="#2a2118">
      <rect x="400" y="100" width="800" height="740" fill="#f1ead8"/>
      <text x="440" y="170" font-size="30" font-weight="bold">HARTWELL &amp; LOWE · UNDERWRITERS · LONDON</text>
      <text x="440" y="220" font-size="26">Claim #89-0412 · The Marisol Collection</text>
      <text x="440" y="262" font-size="26">Cartagena, Colombia · 1989</text>
      <line x1="440" y1="290" x2="1160" y2="290" stroke="#2a2118" stroke-width="2"/>
      <text x="440" y="350" font-size="28">CLAIMANT OF RECORD: the Marisol family</text>
      <text x="440" y="420" font-size="28">Father ............ deceased</text>
      <text x="440" y="470" font-size="28">Son, Tomás ........ deceased, 1989</text>
      <text x="440" y="540" font-size="30" font-weight="bold">Daughter: Angela Marisol</text>
      <ellipse cx="660" cy="530" rx="260" ry="50" fill="none" stroke="#b0182e" stroke-width="7" opacity="0.85"/>
      <text x="440" y="640" font-size="21">Paid in full, 1990. Standing reward: 10% of recovered value.</text>
      <text x="440" y="690" font-size="21">Stone no. 12 recovered: information of Mrs. D. Bell.</text>
    </g>
  </svg>`;
}

/** A postcard with no stamp: an old walled city on the sea, a lipstick kiss on the back. */
function postcardPanel() {
  return `<svg ${VB}>
    <rect width="1600" height="900" fill="#3a2516"/>
    <g transform="rotate(3 800 450)">
      <rect x="330" y="170" width="940" height="580" fill="#f4eee0"/>
      <rect x="360" y="200" width="880" height="520" fill="#f2a65a"/>
      <rect x="360" y="200" width="880" height="260" fill="#f6c27a"/>
      <circle cx="1060" cy="330" r="70" fill="#fff1c9"/>
      <rect x="360" y="560" width="880" height="160" fill="#1e5a7a"/>
      <path d="M360 560 L420 470 L470 470 L470 430 L520 430 L520 470 L640 470 L660 400 L700 400 L720 470 L900 470 L900 440 L960 440 L960 470 L1240 470 L1240 560 Z" fill="#8a5a3a"/>
      <rect x="360" y="530" width="880" height="34" fill="#6e4528"/>
      <path d="M680 400 q20 -60 40 0" fill="#8a5a3a"/>
      <text x="400" y="260" font-family="Georgia, serif" font-style="italic" font-size="46" fill="#5a2a12">Cartagena</text>
    </g>
  </svg>`;
}

const BANTER = [
  [
    ['peaches', "I'm going home. Lock the door. Lock the fridge. Lock yourself, if you can figure out how."],
    ['shame', "*The office at night. A hatchback across the street, and a diamond in the yogurt. I've slept in worse.*"],
  ],
  [
    ['peaches', "If that man sits in your chair again, I'm burning the chair. I'm burning the whole building."],
    ['shame', 'Leave the fridge.'],
  ],
  [
    ['shame', '*Wednesday night. The hearing is in the morning. Whatever happens, it happens tonight.*'],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: office(0),
      caption: 'Chapter 5 · The Twelfth Stone',
      lines: [
        ['narr', "*Five days since Rodeo Drive. {mendoza}'s in a cell. {peaches} is back at her desk. And there's a four-carat diamond in my office fridge, inside a cup of her strawberry yogurt.*"],
        ['narr', '*Nobody touches her yogurt. Not after last week.*'],
        ['peaches', "You're staring at the fridge again."],
        ['shame', "I'm thinking."],
        ['peaches', "You've been thinking at that fridge for five days. Either eat the yogurt or tell me what's in it."],
        ['shame', 'Strawberry.'],
        ['peaches', 'I KNEW it was you.', 'angry'],
      ],
    },
    {
      art: tvPanel('MENDOZA RELEASED ON BAIL'),
      caption: 'Channel 12 · The courthouse steps',
      lines: [
        ['anchor', '*...released on bail this morning after an FBI laboratory found that one of the so-called "Marisol diamonds" seized last Wednesday is glass.*'],
      ],
    },
    {
      art: portraitPanel(portrait('voss'), '#2a2d33', '#000'),
      lines: [
        ['voss', 'My client is a businessman who was sold a story. Twelve famous diamonds? There are eleven stones and a piece of costume jewelry.'],
        ['voss', "On Thursday morning, I'll ask the court to stop wasting the taxpayers' money on a fairy tale."],
      ],
    },
    {
      art: portraitPanel(portrait('mendoza', 'happy'), '#4a1010', '#000'),
      lines: [
        ['mendoza', 'I am the victim here. Someone sold me glass.', 'happy'],
        ['narr', '*He looked right down the camera. Right at me.*'],
      ],
    },
    {
      art: office(0),
      sounds: { 0: 'phone-ring' },
      lines: [
        ['narr', '*The office phone rings.*'],
        ['peaches', "Shame Investigations. ...It's Miller. He doesn't sound like he brought pie."],
      ],
    },
  ],

  visit: () => [
    {
      art: visitPanel(),
      caption: 'The office · Evening',
      lines: [
        ['narr', '*Rain on the window. {mendoza} is sitting in my chair. {peaches} is standing very straight by her desk, holding a stapler like a weapon.*'],
        ['peaches', "He let himself in. I told him you were out. He said he'd wait. He's been waiting forty minutes.", 'angry'],
        ['peaches', "He didn't even touch the candy dish. Who doesn't touch the candy dish?", 'angry'],
        ['mendoza', "Mr. Shame. Your assistant is a lion. Please, sit. Oh. It's your chair.", 'happy'],
        ['shame', "You're not supposed to be here."],
        ['mendoza', 'My bail says I may not contact witnesses. You are not a witness, Mr. Shame. You are a nuisance. The law has no rule about nuisances.'],
      ],
    },
  ],

  nightfall: (g) => {
    const left = g.case.deadline.day - g.s.day;
    if (left <= 0) return [{ art: nightArt(), caption: `Day ${g.s.day} · Midnight`, lines: [
      ['narr', '*Midnight. The hearing is at nine. The stone is still in the fridge.*'],
    ] }];
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (left === 1) lines.push(['peaches', "Tomorrow's Wednesday, Shame. The hearing's Thursday morning. Whatever you're doing, do it faster."]);
    if (g.s.heat >= 6) lines.push(['peaches', 'That brown car has a friend now. A black one. I liked the brown one better.']);
    return [{ art: nightArt(), caption: `Day ${g.s.day} · Night`, lines }];
  },

  field: () => [
    {
      art: field(false),
      caption: 'Roxbury Little League field · Midnight',
      lines: [
        ['narr', "*Midnight on a Little League field. The bulbs Marcus bought are up in those towers. Diane's brother-in-law put them in this afternoon. Nobody's turned them on yet.*"],
        ['narr', "*Headlights. {mendoza} walks across the outfield in his cream suit, alone. Ricky trails behind him with a flashlight, looking at the grass.*"],
        ['mendoza', 'The light, Ricardo. Keep it on the door.'],
        ['narr', '*The locker in the home dugout. A velvet pouch on the shelf. He opens it, and the stone catches the flashlight.*'],
        ['mendoza', 'There you are.', 'happy'],
      ],
      sounds: { 3: 'dryer-door' },
    },
    {
      art: field(true),
      sounds: { 0: 'door-close' },
      lines: [
        ['narr', '*I throw the breaker. With a deep clunk, the lights come on one tower at a time.*'],
        ['narr', '*{mendoza} is standing in the home dugout, holding the twelfth Marisol stone, lit up like a ballgame.*'],
      ],
    },
  ],

  closing: () => [
    {
      art: tvPanel('HELD WITHOUT BAIL', false),
      caption: 'Thursday morning · The courthouse steps',
      lines: [
        ['narr', '*Voss walks out alone, past the cameras, saying nothing.*'],
        ['anchor', '*...held without bail after the twelfth Marisol diamond was recovered overnight. Prosecutors credited a tip from the widow of slain courier Marcus Bell...*'],
      ],
    },
    {
      art: office(1, [['diane', FIG.diane, { x: 1460, y: 760, height: 400 }]]),
      caption: 'The office · That afternoon',
      music: 'happy-ending',
      lines: [
        ['diane', 'The insurance man called from London. He said a lot of things very fast. The number at the end had a lot of zeros.'],
        ['shame', 'Buy the Legos.'],
        ['diane', 'Marcus Jr. wants a batting cage. Tasha wants a horse.', 'happy'],
        ['diane', "The team voted. You're an honorary Bulldog. It comes with a cap and no responsibilities.", 'happy'],
        ['shame', "That's the best job I've ever had."],
      ],
    },
    {
      art: office(1),
      lines: [
        ['peaches', 'This came for you. From the insurance people. They sent you a copy of the 1989 file, because "the investigator of record is entitled to the full claim history."'],
        ['peaches', 'I read it. I read it a lot.'],
      ],
    },
    {
      art: filePanel(),
      lines: [
        ['narr', '*Claim #89-0412. The Marisol family, Cartagena. Father, deceased. Son, Tomás, deceased, 1989. Daughter: Angela Marisol.*'],
        ['shame', '*Angela Marisol. They weren\'t stolen from strangers. They were stolen from her.*'],
      ],
    },
    {
      art: postcardPanel(),
      caption: 'The End · The Twelfth Stone',
      lines: [
        ['narr', '*Clipped to the back of the file, a postcard. No stamp. No return address. An old walled city on the sea. On the back, a lipstick kiss.*'],
        ['narr', '*Cartagena.*'],
        ['peaches', 'Shame. Where are you going?', 'surprised'],
        ['shame', 'Nowhere. *(he picks up his coat anyway)* Yet.'],
      ],
    },
  ],

  lose_burned: CASE1.lose_burned,
  lose_deadline: () => [
    {
      art: tvPanel('MARISOL COUNT DISMISSED'),
      caption: 'Thursday, 9:14 AM',
      lines: [['voss', 'The court agrees: a fairy tale.']],
    },
    {
      art: office(3),
      lines: [['narr', '*{mendoza} walks free. That night, the office fridge is open, and the yogurt is on the floor.*']],
    },
  ],
  lose_sold: () => [
    {
      art: nightArt(),
      caption: 'Sold out',
      lines: [
        ['narr', '*I took the money. Thursday, {mendoza} walks. Friday, Diane Bell sends back the casserole dish with no note.*'],
      ],
    },
    {
      art: office(3),
      lines: [['peaches', "I'm going home, Shame.", 'angry']],
    },
  ],
  lose_escaped: () => [
    {
      art: field(true),
      caption: 'Gone',
      lines: [
        ['narr', "*Taillights, under Marcus Bell's lights. By the time Miller's people reach the fence, the road is empty.*"],
        ['miller', 'I told you. If he gets in his car with it, I can\'t promise anything.', 'concerned'],
      ],
    },
  ],
};
