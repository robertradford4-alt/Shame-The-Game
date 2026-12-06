// @ts-check
// Chapter 3 cutscenes. Each returns panels: { art, caption?, music?, lines: [speaker, text][] }.
import { nightArt, portraitPanel } from '../art/scenes.js';
import { renderedPanel, RENDERS } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { portrait } from '../art/portraits.js';
import { art } from '../art/sprites.js';
import { borderArt, rooftopArt } from '../art/case3art.js';
import { CUTSCENES as CASE1 } from '../case1/cutscenes.js';

// Silk and Deacon in Peaches' front doorway, where Chapter 2 left them; Lorraine behind the bar.
const DOORWAY = [
  ['silk', FIG.thug, { x: 262, y: 612, height: 345 }],
  ['deacon', FIG.thug, { x: 388, y: 618, height: 352 }],
];
const lorraine = () => ['lorraine', FIG.bartender, RENDERS.peaches.marks.bartender];

const BANTER = [
  [
    ['peaches', 'Three days. You know what I can do in three days? Nothing. I can do nothing in three days. Please hurry.'],
    ['shame', "I'm hurrying."],
    ['peaches', "You're drinking."],
    ['shame', "I'm hurrying with a drink."],
  ],
  [
    ['peaches', 'Lorraine called. The bartender. She asked if you were single.'],
    ['shame', 'What did she actually say?'],
    ['peaches', "She said your tab's still open. I read between the lines."],
  ],
  [
    ['peaches', "If you die in Mexico, I'm keeping the office. And the chair. ESPECIALLY the chair."],
  ],
];

const mendozaPanel = () => (art('mendoza')?.scene ? `<img src="${art('mendoza').scene}" alt="">` : portraitPanel(portrait('mendoza'), '#4a1010', '#000'));

export const CUTSCENES = {
  opening: () => [
    {
      art: renderedPanel('peaches', 3, { figures: [...DOORWAY, lorraine()] }),
      caption: 'Chapter 3 · Cantina El Faro',
      music: 'mendoza-theme',
      lines: [
        ['narr', '*The back door is still swinging. Ricky is gone. That leaves me, a bottle of whatever was cheap, and two men in long coats.*'],
        ['silk', 'That was rude. We only wanted to talk to him.'],
        ['shame', "He's shy. You can talk to me."],
        ['silk', 'We are talking to you, Mr. Shame. That was the other half of the errand.'],
        ['narr', '*The big one cracks his knuckles, one at a time. He hasn\'t blinked since he walked in. The thin one talks like he\'s reading a menu.*'],
      ],
    },
    {
      art: renderedPanel('peaches', 3, { figures: [...DOORWAY, lorraine()] }),
      lines: [
        ['silk', 'Mr. {mendoza} wants his property back. All twelve pieces. Your lady friend knows what that means.'],
        ['shame', "I haven't seen her in two weeks."],
        ['silk', 'Then you had better start looking. You have until Sunday.'],
        ['narr', '*The big one steps toward me. Behind the bar, two hammers cock.*'],
      ],
      sounds: { 3: 'shotgun-cock' },
    },
    {
      art: renderedPanel('peaches', 3, { figures: [...DOORWAY, lorraine()] }),
      lines: [
        ['lorraine', 'Not in my mother\'s bar.', 'firm'],
        ['narr', '*A sawed-off shotgun is resting on the bar between the peanuts and the ashtray. The bartender is holding the other end of it.*'],
        ['silk', 'Ma\'am.'],
        ['lorraine', "Out. And tell your boss his man Ricky's tab is still open.", 'firm'],
        ['silk', 'Sunday, Mr. Shame. After Sunday, we stop asking.'],
      ],
    },
    {
      art: renderedPanel('peaches', 3, { figures: [lorraine()] }),
      music: 'peaches-piano',
      sounds: { 0: 'door-close' },
      lines: [
        ['narr', '*They leave. The door closes. The piano player starts again like nothing happened.*'],
        ['shame', 'You keep that under the bar every night?'],
        ['lorraine', "Next to the peanuts. You're welcome.", 'welcoming'],
        ['shame', "*Twelve pieces. {mendoza} didn't lose one diamond. He lost twelve. And {angela} has them. Or she knows who does.*"],
      ],
    },
  ],

  nightfall: (g) => {
    const left = g.case.deadline.day - g.s.day;
    if (left <= 0) return [{ art: nightArt(), caption: `Day ${g.s.day} · Midnight`, lines: [
      ['peaches', "It's midnight, Shame. It's Monday. Tell me you're somewhere in Mexico."],
      ['shame', "*I wasn't. I was right here, out of time.*"],
    ] }];
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (left === 1) lines.push(['peaches', "Tomorrow's Sunday, Shame. Whatever you're doing, do it faster."]);
    if (g.s.heat >= 6) lines.push(['peaches', 'The sedan has a friend now. Two sedans. They take turns. Like a relay race for murder.']);
    return [{ art: nightArt(), caption: `Day ${g.s.day} · Night`, lines }];
  },

  border: () => [
    {
      art: borderArt(),
      caption: 'San Ysidro · Dusk',
      music: 'i-love-la',
      lines: [
        ['narr', "*Three lanes of brake lights, a sky the color of a bruise, and a black sedan four cars back that's been four cars back since Long Beach.*"],
        ['narr', "*Let him follow. I'm the bait. I just have to be faster than the hook.*"],
      ],
    },
  ],

  closing: () => [
    {
      art: renderedPanel('cantina', 3, { figures: [['deacon', FIG.thug, { x: 700, y: 612, height: 372 }], ['silk', FIG.thug, { x: 640, y: 626, height: 356 }], ['angela', FIG.angela]] }),
      sounds: { 0: 'footsteps-stairs', 2: 'car-horn' },
      lines: [
        ['narr', '*The door opens. Silk in the doorway. Deacon behind him, filling the hall.*'],
        ['silk', 'Mr. Shame. Miss Fleur. Thank you both for being so easy to find.'],
        ['narr', '*Down on the street, a car horn. Three short blasts. Silk\'s smile goes away.*'],
        ['silk', "That's ours."],
        ['deacon', "That's {wayman}."],
      ],
    },
    {
      art: renderedPanel('cantina', 3, { figures: [['angela', FIG.angela]] }),
      lines: [
        ['narr', '*The window. The fire escape. {angela} already has one leg over the sill.*'],
        ['angela', 'Come on, Shame. You always wanted to run away with me.', 'happy'],
      ],
    },
    {
      art: rooftopArt(),
      caption: 'To be continued · Chapter 4: The Exchange',
      lines: [
        ['narr', '*Eleven diamonds in a getaway car driven by a man who talks to satellites. One diamond in a velvet bag around the neck of the only woman I ever trusted, who has never once told me the truth.*'],
        ['narr', '*And behind us, every gun {mendoza} owns.*'],
        ['angela', 'Still can\'t stay out of trouble?'],
        ['shame', 'Neither can you, baby.'],
      ],
    },
  ],

  lose_burned: CASE1.lose_burned,
  lose_deadline: () => [
    { art: nightArt(), caption: 'Monday', lines: [['narr', '*Sunday came and went. I never made it to Tijuana.*']] },
    {
      art: mendozaPanel(),
      lines: [
        ['mendoza', 'Mr. Shame. I gave you until Sunday. I am a patient man, but I am not a calendar.'],
        ['mendoza', 'You will find her for me anyway. The hard way, now.'],
      ],
    },
  ],
};
