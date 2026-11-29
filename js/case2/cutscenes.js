// @ts-check
// Chapter 2 cutscenes. Each returns panels: { art, caption?, music?, lines: [speaker, text][] }.
import { nightArt } from '../art/scenes.js';
import { renderedPanel, closeupArt } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { CUTSCENES as CASE1 } from '../case1/cutscenes.js';

// Mendoza's two enforcers in the bar's front doorway (the bar hides them from the waist down).
// Drawn stand-ins until they get painted art (the thug art only has his newspaper pose).
const ENFORCERS = [
  ['enforcer', FIG.thug, { x: 282, y: 612, height: 345 }],
  ['enforcer', FIG.thug, { x: 372, y: 618, height: 352 }],
];

const BANTER = [
  [
    ['peaches', "How's the rib?"],
    ['shame', "Still attached."],
    ['peaches', "Good. I'm not paying for a new one. We just paid rent. We're poor in a whole new, responsible way."],
  ],
  [
    ['peaches', "I called every cantina in Tijuana."],
    ['shame', 'And?'],
    ['peaches', "And now I know how to order a beer in Spanish. That's all I know."],
  ],
  [
    ['peaches', "Some man called asking if you were 'the Shame.' I said there's only one, and he owes me money."],
    ['shame', "I don't owe you money."],
    ['peaches', "Emotionally, you do."],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: renderedPanel('grill', 0),
      caption: 'The Pelican Grill · On the water · Morning',
      lines: [
        ['narr', '*The air is thick with the smell of stale coffee and grilled fish. A few patrons murmur in the back.*'],
        ['narr', '*Me, a half-empty cup, and a bruised rib from my last run-in. Torn between a robbery and a missing person.*'],
      ],
    },
    {
      art: closeupArt('photo'),
      music: 'angela-theme',
      lines: [
        ['shame', "*Two weeks. No sign of {angela}. Her trail is colder than the fish in this place.*"],
        ['shame', "*And now I'm looking for clues in a simple robbery? Nothing about this feels simple.*"],
      ],
    },
    {
      art: renderedPanel('grill', 0, { figures: [['miller', FIG.miller]] }),
      caption: 'Chapter 2 · The Restaurant Visit',
      music: 'office-investigation',
      lines: [
        ['narr', '*Detective Miller slides into the booth across from me. Weary man, rumpled suit. He pushes a file across the table.*'],
        ['miller', "The beach house job. Just got the forensics back. It's... weird."],
      ],
    },
  ],

  nightfall: (g) => {
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (g.s.heat >= 4) lines.push(['peaches', "And a black sedan's been parked across the street since lunch. Same one as last week. Tell me that's a coincidence."]);
    return [{ art: nightArt(), caption: `Day ${g.s.day} · Night`, lines }];
  },

  closing: () => [
    {
      art: renderedPanel('peaches', 3, { figures: [...ENFORCERS, ['bartender', FIG.bartender], ['ricky', FIG.ricky]] }),
      music: 'mendoza-theme',
      lines: [
        ['narr', '*The front door swings open. Two large men in dark coats walk in.*'],
        ['narr', '*Their eyes lock on Ricky. And then on me. Ricky goes pale.*'],
        ['ricky', "Too late. We're both dead men."],
      ],
    },
    {
      art: renderedPanel('peaches', 3, { figures: [...ENFORCERS, ['bartender', FIG.bartender]] }),
      caption: 'To be continued',
      lines: [
        ['narr', '*I shove Ricky toward the back exit and stand to face the two enforcers.*'],
        ['narr', "*The robbery, {wayman}'s disappearance, {angela} in Mexico. All pieces of the same bloody puzzle.*"],
        ['narr', '*And I just walked into the middle of it.*'],
      ],
    },
  ],

  lose_burned: CASE1.lose_burned,
};
