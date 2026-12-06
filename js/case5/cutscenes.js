// @ts-check
// Chapter 5 cutscenes. Each returns panels:
// { art, caption?, music?, sounds?, stings?, silence?, stopStings?, lines: [speaker, text][] }.
// Paintings are the user's (assets/scenes/case5/).
import { nightArt } from '../art/scenes.js';
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { CUTSCENES as CASE1 } from '../case1/cutscenes.js';
import { FIELD_MARKS } from './scenes.js';

const painting = (name) => `<img src="assets/scenes/case5/${name}.webp" alt="" draggable="false">`;
const office = (t) => renderedPanel('office', t, { figures: [['peaches', FIG.peaches]] });
const field = (lit) => renderedPanel('field', 3, { variant: lit ? 'lit' : 'night', figures: [
  ['mendoza', FIG.thug, FIELD_MARKS.mendoza], ['ricky', FIG.ricky, FIELD_MARKS.ricky],
] });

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
      art: painting('tv-bail'),
      caption: 'Channel 12 · The courthouse steps',
      sounds: { 0: 'tv-click' },
      lines: [
        ['anchor', '*...released on bail this morning after an FBI laboratory found that one of the so-called "Marisol diamonds" seized last Wednesday is glass.*'],
        ['voss', 'My client is a businessman who was sold a story. Twelve famous diamonds? There are eleven stones and a piece of costume jewelry.'],
        ['voss', "On Thursday morning, I'll ask the court to stop wasting the taxpayers' money on a fairy tale."],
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
      art: painting('chair'),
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

  /** The stone comes out of the yogurt (the fridge, once everything is set up). */
  stone: () => [
    {
      art: painting('yogurt'),
      sounds: { 0: 'fridge-door' },
      lines: [
        ['shame', '*The fridge. The strawberry yogurt. Two fingers, and out comes four carats of trouble.*'],
        ['peaches', 'That was in my YOGURT?', 'surprised'],
        ['shame', 'Nobody touches your yogurt.'],
        ['peaches', "...That's actually really smart.", 'happy'],
        ['peaches', 'I hate it. You owe me two yogurts now.', 'angry'],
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

  // Dark field: the music drops out and the build rises; the lights cut it off with the hit.
  field: () => [
    {
      art: field(false),
      caption: 'Roxbury Little League field · Midnight',
      silence: true,
      stings: { 0: 'lights-on-build' },
      sounds: { 3: 'locker-open' },
      lines: [
        ['narr', "*Midnight on a Little League field. The bulbs Marcus bought are up in those towers. Diane's brother-in-law put them in this afternoon. Nobody's turned them on yet.*"],
        ['narr', "*Headlights. {mendoza} walks across the outfield in his cream suit, alone. Ricky trails behind him with a flashlight, looking at the grass.*"],
        ['mendoza', 'The light, Ricardo. Keep it on the door.'],
        ['narr', '*The locker in the home dugout. A velvet pouch on the shelf. He opens it, and the stone catches the flashlight.*'],
        ['mendoza', 'There you are.', 'happy'],
      ],
    },
    {
      art: field(true),
      stopStings: true,
      stings: { 0: 'lights-on-hit' },
      sounds: { 0: 'stadium-lights' },
      lines: [
        ['narr', '*I throw the breaker. With a deep clunk, the lights come on one tower at a time.*'],
        ['narr', '*{mendoza} is standing in the home dugout, holding the twelfth Marisol stone, lit up like a ballgame.*'],
      ],
    },
  ],

  closing: () => [
    {
      art: painting('tv-held'),
      caption: 'Thursday morning · The courthouse steps',
      sounds: { 0: 'tv-click' },
      lines: [
        ['narr', '*Voss walks out alone, past the cameras, saying nothing.*'],
        ['anchor', '*...held without bail after the twelfth Marisol diamond was recovered overnight. Prosecutors credited a tip from the widow of slain courier Marcus Bell...*'],
      ],
    },
    {
      art: painting('cap'),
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
      art: painting('file'),
      lines: [
        ['narr', '*Claim #89-0412. The Marisol family, Cartagena. Father, deceased. Son, Tomás, deceased, 1989. Daughter: Angela Marisol.*'],
        ['shame', '*Angela Marisol. They weren\'t stolen from strangers. They were stolen from her.*'],
      ],
    },
    {
      art: painting('postcard'),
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
      art: painting('tv-held'),
      caption: 'Thursday, 9:14 AM',
      sounds: { 0: 'tv-click' },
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
