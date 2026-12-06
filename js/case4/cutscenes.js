// @ts-check
// Chapter 4 cutscenes. Each returns panels: { art, caption?, music?, sounds?, lines: [speaker, text][] }.
import { nightArt, portraitPanel } from '../art/scenes.js';
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { portrait } from '../art/portraits.js';
import { art } from '../art/sprites.js';

// The user's paintings for this chapter's cutscenes.
const painting = (name) => `<img src="assets/scenes/case4/${name}.webp" alt="" draggable="false">`;
import { CUTSCENES as CASE1 } from '../case1/cutscenes.js';

const mendozaPanel = () => (art('mendoza')?.scene ? `<img src="${art('mendoza').scene}" alt="">` : portraitPanel(portrait('mendoza'), '#4a1010', '#000'));
const hideout = (withAngela = true) => renderedPanel('wayman', 3, { figures: [['wayman', { ...FIG.wayman, seated: true }], withAngela && ['angela', FIG.angela, { x: 1240, y: 800, height: 360 }]] });

const BANTER = [
  [
    ['wayman', "I made up the couch for you. It's the good couch. The bad couch is also this couch."],
    ['shame', "*No {peaches} to tell me to go home. The quiet is the worst part.*"],
  ],
  [
    ['wayman', 'Tito called. He says a black sedan drove past the laundromat four times. Slow. I told him maybe they need laundry.'],
    ['angela', 'Go to sleep, {wayman}.'],
  ],
  [
    ['angela', "*(from the dark)* You still sleep with one shoe on."],
    ['shame', 'Old habit.'],
    ['angela', "It's a good habit. Keep it."],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: painting('getaway'),
      caption: 'Chapter 4 · The Exchange',
      sounds: { 0: 'horn-stuck' },
      lines: [
        ['narr', "*{wayman} drives like the road owes him money. The horn hasn't stopped since the cantina.*"],
        ['wayman', "It's stuck! It's been stuck since 1994! I'm not doing it on purpose!"],
        ['angela', 'Then hit it.'],
        ['wayman', 'I AM hitting it! It likes it!'],
        ['narr', "*Behind us, two headlights that won't go away.*"],
      ],
    },
    {
      art: painting('lime-truck'),
      caption: 'San Ysidro · Dawn',
      lines: [
        ['wayman', 'My cousin Tito drives limes across twice a week. Nobody searches limes.'],
        ['angela', 'It smells like a margarita died in here.'],
        ['narr', "*Eleven diamonds in a sock in {wayman}'s boot. One around {angela}'s neck. Nobody searches limes.*"],
      ],
    },
    {
      art: hideout(),
      caption: "{wayman}'s Laundromat · Monday morning",
      music: 'the-hideout',
      lines: [
        ['wayman', "Welcome to the Castle. Dryers on the front for noise. Satellites on the roof. They can't hear us in here."],
        ['shame', 'Who\'s "they"?'],
        ['wayman', 'Exactly.'],
        ['narr', '*Then the phone on top of the old TV rings.*'],
        ['wayman', 'Nobody has this number.'],
        ['shame', 'Somebody does.'],
      ],
    },
    {
      art: mendozaPanel(),
      music: 'mendoza-theme',
      sounds: { 0: 'phone-ring' },
      lines: [
        ['mendoza', 'Mr. Shame. You ran out of a very nice cantina. I paid for the room.'],
        ['shame', 'Put it on my tab.'],
        ['mendoza', 'I have something of yours. Say hello, Miss Peaches.'],
        ['peaches', "Shame, I'm FINE, these people are animals, one of them ate my yogurt, I KNOW it was him, he has a FACE like a yogurt thief!"],
        ['mendoza', 'She talks a great deal.'],
        ['shame', "She's the best thing in my life. If you touch her..."],
        ['mendoza', 'I will touch nothing. I am a businessman. All twelve stones. Wednesday, midnight. Valentin and Company, Rodeo Drive. Miss Valentin will tell me they are real. Then you get your secretary back.'],
        ['shame', 'Assistant.'],
        ['mendoza', 'Wednesday, Mr. Shame. Bring all twelve. Bring the woman. Call this number when you are ready, and I will meet you within the hour.'],
      ],
    },
    {
      art: hideout(),
      music: 'the-hideout',
      lines: [
        ['narr', "*He's got {peaches}. And he picked Celeste Valentin's shop. Nothing {mendoza} does is an accident.*"],
        ['angela', "I'm sorry about your girl."],
        ['shame', "She's not my girl. She's my assistant. She's worse. She's family."],
      ],
    },
  ],

  nightfall: (g) => {
    const left = g.case.deadline.day - g.s.day;
    if (left <= 0) return [{ art: nightArt(), caption: `Day ${g.s.day} · Midnight`, lines: [
      ['narr', "*Midnight on Wednesday. The phone on the old TV stays quiet. That's worse than ringing.*"],
    ] }];
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (left === 1) lines.push(['wayman', "Tomorrow's Wednesday, {shame}. Whatever the plan is, it better be a good one."]);
    if (g.s.heat >= 6) lines.push(['wayman', "That sedan has a friend now. I named them. Chuck and Other Chuck."]);
    return [{ art: hideout(false), caption: `Day ${g.s.day} · Night`, lines }];
  },

  rodeo: () => [
    {
      art: renderedPanel('valentin', 3, { variant: 'night' }),
      caption: 'Rodeo Drive · Midnight',
      lines: [
        ['narr', "*Rodeo Drive at midnight. All the windows are lit and none of the stores are open. That's Beverly Hills: everything's for sale, nothing's for sale to you.*"],
        ['angela', 'Let me do the talking.'],
        ['shame', 'You always say that.'],
        ['angela', 'And you never let me.', 'happy'],
      ],
    },
  ],

  closing: () => [
    {
      art: renderedPanel('office', 0, { figures: [['peaches', FIG.peaches], ['lorraine', FIG.bartender, { x: 600, y: 830, height: 430 }]] }),
      caption: 'The office · Thursday morning',
      music: 'happy-ending',
      lines: [
        ['peaches', 'I bit him, Shame. I BIT him. Tell everybody.', 'happy'],
        ['shame', "I'll put it on the door."],
        ['peaches', 'And they owe me a yogurt.', 'angry'],
        ['lorraine', 'She talked the whole way out of the Mirage. Two of his men cried. I think from relief.', 'welcoming'],
      ],
    },
    {
      art: painting('pocket'),
      lines: [
        ['narr', '*My coat is back on the hook. Somebody brought it back. In the pocket: one diamond, old European cut, and a Valentin & Co. card with a lipstick kiss.*'],
        ['narr', '*"For Marcus\'s family. You\'ll know what to do. You always did. A."*'],
        ['shame', "*The twelfth stone. Miller counted twelve on the tray, so nobody's looking for it. She left me the one piece he doesn't know about.*"],
        ['shame', '*Ten years she chased a man for her brother. And she gave the last piece away.*'],
      ],
    },
    {
      art: nightArt(),
      caption: 'The End · The Marisol Stones',
      sounds: { 2: 'car-horn' },
      lines: [
        ['shame', '*Still can\'t stay out of trouble, {angela}.*'],
        ['shame', 'Neither can I, baby.'],
        ['narr', '*Outside, a car horn. Three short blasts. Somewhere, a man in a beanie waves at a satellite.*'],
      ],
    },
  ],

  lose_burned: CASE1.lose_burned,
  lose_deadline: () => [
    { art: nightArt(), caption: 'Thursday', lines: [['narr', '*Wednesday came and went.*']] },
    {
      art: mendozaPanel(),
      lines: [
        ['mendoza', 'You missed your appointment, Mr. Shame. Miss Peaches is very disappointed. So am I.'],
        ['mendoza', 'She is alive. For now, that is the only good news I have for you.'],
      ],
    },
  ],
};
