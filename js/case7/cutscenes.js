// @ts-check
// Chapter 7 cutscenes. Each returns panels:
// { art, caption?, music?, sounds?, stings?, silence?, stopStings?, lines: [speaker, text][] }.
// Painted panels live in assets/scenes/case7/; office and loss panels use the painted rooms.
import { renderedPanel } from '../art/rendered.js';
import { PEOPLE_FIG as FIG } from '../art/kit.js';

/** A painted Chapter 7 panel. */
const painted = (name) => `<img src="assets/scenes/case7/${name}.webp" alt="" draggable="false">`;

const office = (t) => renderedPanel('office', t, { figures: [['peaches', FIG.peaches]] });
const tossed = (t) => renderedPanel('officeTossed', t, { figures: [['peaches', FIG.peaches]] });
const roof = (people) => renderedPanel('roof', 3, { variant: 'night', figures: people });
const VOSS = ['voss', FIG.voss];
const TOMAS = ['tomas', FIG.mudo];
const ANGELA = ['angela', FIG.angela];
const SILK = ['silk', FIG.thug];

const BANTER = [
  [
    ['peaches', "I'm going home. I'm taking my diary. They can read the new one when I write it, and it's going to be about THEM."],
    ['shame', "*The office at night, with a new lock and an old couch held together with duct tape. Three more nights until the plane.*"],
  ],
  [
    ['peaches', 'If a long black car follows me home, I\'m calling you, and then I\'m calling Deacon, and Deacon is coming first.'],
    ['shame', 'That\'s fair.'],
  ],
  [
    ['shame', '*Wednesday night. The plane is at six. Whatever happens, it happens on that roof.*'],
  ],
];

export const CUTSCENES = {
  opening: () => [
    {
      art: painted('lax'),
      caption: 'Chapter 7 · Closing Argument',
      lines: [
        ['narr', '*Four of us came off Flight 914. One of them had been dead for twelve years. One of them was wanted by Interpol. One of them was wearing a toucan.*'],
        ['narr', '*A tall man in a gray suit at the bottom of the escalator, holding a sign. He lowers it.*'],
        ['silk', 'Mr. Shame.'],
        ['shame', "Silk. Phoenix didn't work out?"],
        ['silk', 'Phoenix is hot.'],
        ['silk', 'You still owe me a stone.'],
        ['peaches', "Oh, absolutely not. We're taking a cab.", 'angry'],
        ['silk', 'Nobody takes a cab in Los Angeles, Miss.'],
        ['peaches', "That's twice now. Somebody's writing these people's lines.", 'surprised'],
      ],
    },
    {
      art: painted('voss-office'),
      caption: 'Voss & Associates · 9440 Wilshire',
      lines: [
        ['narr', '*The top floor. Glass on three sides, the city lit up below, moving boxes against the wall. Harlan Voss behind a desk with nothing on it but a fountain pen and a check.*'],
        ['voss', "Mr. Shame. Sit down. You've had a long flight, and I won't keep you.", 'amused'],
        ['shame', "You're moving."],
        ['voss', "Retiring. Thirty years of other people's problems. I've earned a beach."],
        ['voss', 'Two hundred and fifty thousand dollars. Yours.'],
        ['shame', 'For what?'],
        ['voss', "For being a sensible man. Miss Marisol's Interpol notice goes away on Monday. Her brother gets a ticket home and a little apartment in Bocagrande."],
        ['voss', "And a piece of an old photograph, which can't prove anything anyway, goes into my shredder, where it can't upset anybody."],
        ['shame', 'And if I say no?'],
        ['voss', "Then you'll spend this week finding out how many friends a lawyer makes in thirty years.", 'cold'],
        ['voss', 'My party is Wednesday night. The Belcourt roof. Bring the photograph and you can pick up the check. Bring anything else and you can explain it to the Beverly Hills police.', 'amused'],
        ['narr', "*He caps the fountain pen. The ring catches the light. A man who shows you the evidence is a man who thinks he's already won.*"],
      ],
    },
    {
      art: tossed(3),
      caption: 'Shame Investigations · Saturday, midnight',
      sounds: { 0: 'door-close' },
      lines: [
        ['narr', '*The door is open. The lock has been drilled. Every drawer is on the floor.*'],
        ['peaches', 'They went through my DESK, Shame. They read my DIARY.', 'angry'],
        ['shame', 'They were looking for the photograph.'],
        ['peaches', 'Where is it?'],
        ['shame', "Where it's been since Cartagena."],
      ],
    },
    {
      art: tossed(0),
      caption: 'Monday morning',
      lines: [
        ['narr', "*Sunday, we moved {angela} and Tomás three times. The third time was Lorraine's, at Peaches, with Deacon on the door. Deacon looked at Tomás for a long time, nodded once, and went back to Wheel of Fortune. That's Deacon's highest honor.*"],
        ['narr', "*Four days until Voss's plane. He's got the money, the lawyers, and both of the men who could put him away. I've got a torn photograph and a man who learned to talk again last week.*"],
      ],
    },
  ],

  nightfall: (g) => {
    const left = g.case.deadline.day - g.s.day;
    if (left <= 0) return [{ art: office(3), caption: `Day ${g.s.day} · Midnight`, lines: [
      ['narr', '*Midnight. The plane is at six. And I\'m in my office, listening to the duct tape on the couch.*'],
    ] }];
    const lines = [...BANTER[(g.s.day - 1) % BANTER.length]];
    if (left === 1) lines.push(['peaches', "Tomorrow's Wednesday, Shame. The party's Wednesday night. The plane's Thursday at six. That's it. That's the whole week."]);
    if (g.s.heat >= 6) lines.push(['peaches', 'There was a police car outside my apartment last night. He waved. Policemen in Beverly Hills wave now.']);
    return [{ art: office(3), caption: `Day ${g.s.day} · Night`, lines }];
  },

  /** Midnight on the Belcourt roof: the party is over. */
  roof: () => [
    {
      art: painted('roof-arrival'),
      caption: 'Hotel Belcourt · The roof · Midnight',
      sounds: { 0: 'elevator-ding', 1: 'champagne-cork' },
      lines: [
        ['narr', '*Midnight on the Belcourt. This is where it started: a man on the stairs, a woman in 1114, a diamond nobody could find.*'],
        ['narr', '*Six weeks and two countries later, the man who started it is standing twenty floors above the stairs, drinking champagne.*'],
      ],
    },
    {
      art: roof([VOSS, TOMAS, ANGELA, SILK]),
      lines: [
        ['narr', '*The quartet packs up. The last guests go down the main elevator. The service door opens, and Silk comes through it with Tomás, a hand on his arm, and {angela} right behind them.*'],
        ['narr', '*Silk stops by the door, folds his hands, and looks at the floor. Under my red valet vest, the wire is taped to my ribs, and it itches.*'],
      ],
    },
  ],

  /** Tomás speaks, Voss says one sentence too many, and Miller comes up the slow elevator. */
  reveal: () => [
    {
      art: painted('tomas-speaks'),
      lines: [
        ['narr', "*He's shaking, but his voice is steady. The rasp is a little smoother than it was in Cartagena.*"],
        ['tomas', '"If the boy talks, the girl is next." You said it in English. So Rafael and {mendoza} wouldn\'t understand.', 'speaking'],
        ['tomas', 'Papá made us learn English, Harlan. For the friend in America.', 'speaking'],
        ['narr', '*A long silence. The pool lights ripple on his face. For the first time, the smile is gone.*'],
        ['voss', '...You should have hit the rocks.', 'cornered'],
      ],
    },
    {
      art: painted('wire'),
      sounds: { 0: 'wire-tape' },
      lines: [
        ['narr', '*Nobody moves. Then I unbutton the red vest and show him the wire.*'],
        ['shame', "That's the sentence."],
        ['voss', 'Mr. Kincaid. The gentleman is leaving.', 'angry'],
        ['silk', "No, sir. I don't think he is."],
      ],
    },
    {
      art: painted('arrest'),
      sounds: { 0: 'door-close' },
      lines: [
        ['narr', '*The service door opens again. Miller, four uniforms, and the captain who plays golf, looking like he\'d rather be anywhere else.*'],
        ['miller', "Harlan Voss, you're under arrest. Conspiracy to commit robbery, conspiracy to commit murder. Marcus Bell, for starters. I've got a list.", 'irritated'],
        ['miller', "You couldn't do this on the ground floor, Shame? Do you know how slow that service elevator is?", 'irritated'],
        ['voss', "I'll be out by Friday.", 'cold'],
        ['miller', 'Your plane leaves Thursday.'],
        ['voss', '...Yes. It does.', 'cornered'],
      ],
    },
    {
      art: painted('rail'),
      music: 'happy-ending',
      lines: [
        ['narr', "*They take him down in the slow elevator. {angela} doesn't watch him go. She's watching her brother, who has walked to the rail and is looking out at the lights.*"],
        ['angela', 'Are you all right?'],
        ['tomas', "It's very big. Everything is very big.", 'speaking'],
        ['tomas', "I think I'd like to see the ocean from here. The friendly one.", 'speaking'],
        ['narr', '*Some cases end with a gunshot. This one ended with a lawyer saying one sentence too many. The best ones usually do.*'],
      ],
    },
  ],

  closing: () => [
    {
      art: office(0),
      caption: 'Shame Investigations · Thursday morning',
      music: 'happy-ending',
      lines: [
        ['peaches', "It's a closing-argument hat. I bought it at six AM. I watched the clock the whole time, and the plane didn't go.", 'happy'],
        ['shame', "It's a good hat."],
        ['peaches', "You've never said that about any hat.", 'surprised'],
        ['shame', "I've never liked any hat."],
      ],
    },
    {
      art: office(0),
      lines: [
        ['anchor', '...arraigned this morning on charges dating back to 1989. Prosecutors say a key witness, believed dead for twelve years...'],
        ['peaches', 'That\'s Tomás! They said "key witness"!', 'happy'],
        ['peaches', "He's going to hate that."],
      ],
    },
    {
      art: office(0),
      sounds: { 0: 'phone-ring' },
      lines: [
        ['peaches', 'Shame Investigations. Captain Ortega? From Colombia? He says he\'s calling to say he fired his lawyer.', 'surprised'],
        ['ortega', 'Mr. Shame. A prosecutor from Bogotá would like your notebook. And my mother would like you to know she is praying for you.', 'smiling'],
        ['ortega', "She doesn't know why. I told her you're very fond of walls."],
      ],
    },
    {
      art: office(0),
      lines: [
        ['narr', '*Later. The door opens. {angela} in sunglasses, and Tomás in a new shirt that still has the fold lines.*'],
        ['angela', "Miller's giving the eleven stones back to the family. Back to us. The twelfth stays with the Bells. Tomás says that's how Papá would have wanted it."],
        ['angela', "Tomás says a lot of things now. It's exhausting.", 'happy'],
        ['tomas', "Twelve years of things. I'm behind.", 'speaking'],
        ['angela', 'We\'re going home. To the house. Inés is already cleaning it. She called four times.'],
        ['angela', 'Come with us. Cartagena has walls. You like walls.'],
        ['shame', 'Somebody has to answer the phone.'],
        ['angela', 'You always say that.', 'happy'],
        ['shame', "It's always true."],
      ],
    },
    {
      art: painted('pelican'),
      lines: [
        ['narr', '*She kisses me on the cheek, leaves a lipstick mark, and goes. Tomás stops in the doorway and sets something on {peaches}\' desk: a small wooden pelican, the paint still fresh. A notch in the beak.*'],
        ['tomas', 'For the one who stays by the phone.', 'speaking'],
        ['peaches', '...Oh.', 'surprised'],
      ],
    },
    {
      art: office(0),
      caption: 'The End · Shame: Beverly Hills Heat',
      music: 'closing-credits',
      sounds: { 0: 'phone-ring' },
      lines: [
        ['narr', '*They\'re gone. {peaches} puts the pelican next to her yogurt. The office is quiet. Then the phone rings.*'],
        ['peaches', 'Shame Investigations. Uh-huh. A missing what?'],
        ['peaches', "Shame. It's a woman in Malibu. She says it's about a horse.", 'happy'],
        ['narr', '*Six weeks. Two countries. Twelve stones, one ghost, and a lawyer who said one sentence too many.*'],
        ['narr', '*I picked up the phone.*'],
      ],
    },
  ],

  lose_deadline: () => [
    {
      art: office(0),
      caption: 'Thursday, 6 AM · Van Nuys',
      lines: [
        ['narr', '*A Gulfstream climbs into a clear sky. Grand Cayman is a long way from a 1989 robbery in Colombia.*'],
        ['peaches', "They're saying on the news he waved.", 'angry'],
        ['narr', '*{mendoza} pleads at nine. Fifteen years. The Caymans send a polite letter.*'],
      ],
    },
  ],
  lose_money: () => [
    {
      art: office(0),
      caption: 'Paid in full',
      lines: [
        ['narr', '*The check cleared on Monday. Tomás got a ticket home. In September, a two-line story in El Universal: a man with a scar on his throat, found below San Ignacio.*'],
        ['peaches', "Don't talk to me. Don't talk to me for a long time.", 'angry'],
      ],
    },
  ],
  lose_walked: () => [
    {
      art: roof([TOMAS, ANGELA]),
      caption: 'Objection sustained',
      lines: [
        ['narr', '*He smiled, called security, and walked to the main elevator.*'],
        ['narr', '*The wire got all of it. None of it was a crime.*'],
        ['narr', '*At six, the plane left.*'],
      ],
    },
  ],
  lose_burned: () => [
    {
      art: office(3),
      caption: 'Burned',
      lines: [
        ['narr', '*Beverly Hills police picked me up on Rodeo Drive with a restraining order Voss\'s office drafted on Sunday.*'],
        ['narr', '*I spent Wednesday night in a cell, four blocks from the Belcourt. I heard the plane go over at six. Or I told myself I did.*'],
      ],
    },
  ],
};
