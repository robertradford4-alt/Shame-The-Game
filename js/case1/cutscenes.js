// @ts-check
// Case 1 cutscenes. Each returns panels: { art, caption?, lines: [speaker, text][] }.
import { portraitPanel, nightArt, chaseArt } from '../art/scenes.js';
import { renderedPanel, rendered, closeupArt } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';
import { mirrorArt } from '../art/closeups.js';
import { portrait } from '../art/portraits.js';
import { art, walkOn, SPRITE_DEFS } from '../art/sprites.js';
import { VB } from '../art/kit.js';
import { CONFIG } from '../config.js';

/** The office at night with Mendoza walking in past the door, behind the desk. */
function mendozaArrives() {
  const l = rendered('office', 3);
  const walk = walkOn('mendoza', { fromX: -160, toX: 600, y: 604, height: 372, secs: 3.0, delay: 0.6, light: 'brightness(0.62) saturate(0.85)' });
  if (!walk) return null;
  return l.back + `<svg ${VB}>${SPRITE_DEFS}${walk}</svg>` + (l.front || '');
}

const firstName =() => CONFIG.names.shameFull.split(' ')[0];

const BANTER = [
  [
    ['peaches', 'You know what your problem is?'],
    ['shame', 'My problem is you keep asking me that.'],
    ['peaches', "Your problem is you think you're cool. You're not cool. You're cold. Turn the heat on. Oh wait. We can't afford heat."],
  ],
  [
    ['peaches', "I fixed the coffee machine. With a fork. Don't ask."],
    ['shame', "I wasn't going to."],
    ['peaches', "You were going to. I saw your face."],
  ],
  [
    ['peaches', 'If we get this money, I want a raise.'],
    ['shame', 'You want a raise on a job that pays nothing?'],
    ['peaches', 'Then double nothing. I want to see it on paper.'],
  ],
  [
    ['peaches', 'Your ex called. Hung up when I answered.'],
    ['shame', 'How do you know it was her?'],
    ['peaches', 'Because she breathes expensive.'],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: renderedPanel('office', 3, { figures: [['peaches', FIG.peaches]] }),
      caption: 'Beverly Hills · Wilshire Blvd · 11:40 PM',
      lines: [
        ['narr', '*Rain on Wilshire. The lights flicker. Nobody paid the power bill.*'],
        ['peaches', "*(on the phone)* No, he's not here. No, I don't know when he'll be back. No... sir, is that a threat? Because it sounded like a threat."],
        ['shame', 'Landlord?'],
        ['peaches', "Landlord. Power company. Some man selling knives. It's a full-service night."],
      ],
    },
    {
      art: portraitPanel(portrait('sunny', 'neutral'), '#2d3a2a', '#000'),
      lines: [
        ['narr', '*The door opens. {sunny}. Wet coat, same tired face. My old captain. The only one who believed me when they threw me off the force.*'],
        ['sunny', "Courier's dead at the Belcourt. Downtown says he slipped. I say he got pushed. Close it quiet and there's two grand in it."],
        ['shame', 'Why bring it to me?'],
        ['sunny', "Because you don't exist anymore, Shame. Ghosts are useful."],
      ],
    },
    {
      art: closeupArt('photo'),
      music: 'angela-theme',
      lines: [
        ['sunny', "One more thing. Same block, same night. Thought you'd want to know who's back in town."],
        ['shame', '*...{angela}.*'],
      ],
    },
    {
      art: portraitPanel(portrait('peaches'), '#5a2a3a', '#000'),
      lines: [
        ['peaches', 'Oh no. Uh-uh. That\'s the ex. We are NOT doing the ex.'],
        ['shame', "We're doing the two grand, {peaches}. The ex is a bonus."],
        ['peaches', "Mm-hmm. \"Bonus.\" That's what you said last time, and I had to change my phone number."],
      ],
    },
    {
      art: portraitPanel(portrait('sunny', 'neutral'), '#2d3a2a', '#000'),
      caption: 'Case 1 · The Rodeo Drive Sighting',
      lines: [
        ['sunny', "Word is {mendoza}'s people are asking about a woman in a white hat."],
        ['shame', '{mendoza}.'],
        ['sunny', 'Yeah. Him. The man who put you in the hospital and took your badge. So be smart for once.'],
      ],
    },
  ],

  nightfall: (g) => {
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (g.s.heat >= 3) lines.push(['peaches', "Oh, and {wayman} called. Says a black sedan's been parked outside his place two nights. Real subtle. {mendoza}'s people are looking."]);
    const rentLeft = CONFIG.economy.rentDay - (g.s.day + 1);
    if (rentLeft > 0 && rentLeft <= 2) lines.push(['peaches', `Rent's due in ${rentLeft} day${rentLeft === 1 ? '' : 's'}. Just so we're clear. Six hundred.`]);
    return [{ art: nightArt(), caption: `Day ${g.s.day} · Night`, lines }];
  },

  closing: () => [
    {
      art: portraitPanel(portrait('sunny'), '#2d3a2a', '#000'),
      lines: [['sunny', "Pruitt's in cuffs. Talked for an hour. Said he never meant to kill anybody. Just wanted the address. They always say that."], ['sunny', "And Shame? He kept saying one name. {mendoza}."]],
    },
    {
      art: renderedPanel('room1114', 3, { variant: 'tossed' }),
      caption: 'Room 1114 · Midnight',
      lines: [
        ['narr', '*I went back to Room 1114. Somebody got there first.*'],
        ['shame', "{mendoza}'s people. Looking for whatever she left behind."],
      ],
    },
    {
      art: mirrorArt(firstName()),
      lines: [
        ['narr', '*They missed the mirror.*'],
        ['shame', 'Sable Rouge. A phone number. And a note.'],
        ['shame', `*"Still can't stay out of trouble, ${firstName()}."*`],
        ['shame', 'Neither can you, baby.'],
      ],
    },
    {
      art: nightArt(),
      caption: 'To be continued · Chapter 2: Old Friends, New Lies',
      lines: [['narr', '*Outside, a car starts its engine. It doesn\'t turn its lights on.*']],
    },
  ],

  lose_burned: () => [
    { art: chaseArt(), caption: 'Burned', lines: [['narr', '*Too much noise, too many days. They found me first.*']] },
    ...(mendozaArrives() ? [{
      art: mendozaArrives(),
      lines: [
        ['narr', '*The office door. I always meant to fix that lock.*'],
        ['mendoza', 'Mr. Shame. You always did go looking for things that weren\'t yours.'],
      ],
    }] : []),
    {
      art: art('mendoza')?.scene ? `<img src="${art('mendoza').scene}" alt="">` : portraitPanel(portrait('mendoza'), '#4a1010', '#000'),
      lines: [mendozaArrives()
        ? ['mendoza', 'Relax. If I wanted you dead, you wouldn\'t have heard me coming. Let\'s talk about my diamonds.']
        : ['mendoza', 'Mr. Shame. You always did go looking for things that weren\'t yours.']],
    },
  ],
  lose_evicted: () => [
    {
      art: renderedPanel('office', 0, { figures: [['peaches', FIG.peaches]] }),
      caption: 'Day 7',
      lines: [['narr', '*The landlord brought a locksmith and a smile.*'], ['peaches', 'I TOLD you to take the cheating-husband case!']],
    },
  ],
  lose_pulled: () => [
    {
      art: portraitPanel(portrait('sunny'), '#2d3a2a', '#000'),
      lines: [
        ['sunny', "That's three wrong calls, Shame. I can't cover you anymore. I'm giving it to Downtown."],
        ['shame', '{sunny}...'],
        ['sunny', 'Go home.'],
      ],
    },
  ],
};
