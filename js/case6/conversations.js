// @ts-check
// Chapter 6 conversations. A choice's text is what Shame says out loud. Follows story/Chapter-6-Script.md.
// El Mudo ('mudo') writes on a slate: his lines show as chalk and are never voiced.
import { boardDone, setUp } from './scenes.js';

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Peaches, in the hotel room (hints and the computer)
  peaches: {
    who: 'peaches',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: !g.flag('peaches6') ? [
          ['peaches', "They ARRESTED her? We've been in this country nine hours!", 'angry'],
          ['peaches', "Okay. Okay. I'm calm. I'm on vacation. What do you need?"],
        ] : setUp(g) && !g.flag('peaches_one') ? [
          ['peaches', "Shame, I'm coming."],
          ['shame', 'No.'],
          ['peaches', 'I came to SOUTH AMERICA.', 'angry'],
          ['shame', "And somebody has to call Miller if I don't call by one."],
          ['peaches', '...Call by one, Shame.', 'surprised'],
        ] : g.flag('peaches_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['peaches', pick(g, [
          "What. I'm reading the phrasebook. Did you know there are four words for 'hot'? I need all four.",
          'You need something, or are you just standing there sweating at me?',
          "Talk fast. A mosquito the size of a hubcap is watching me.",
          'Mm-hmm. What now?',
        ])]],
        do: (gg) => {
          gg.set('peaches6');
          gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time);
          if (setUp(gg)) gg.set('peaches_one');
        },
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Can you run something on the lobby computer?', to: 'computer' },
          { text: 'Nice hat.', once: true, to: 'hat' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      computer: {
        lines: [['peaches', "It's dial-up, Shame. Go get a coffee. Get two. It takes a while."]],
        end: true,
        onClose: (g) => g.computer(),
      },
      hat: {
        lines: [
          ['peaches', "Thank you. It's a night hat AND a day hat. It's very versatile.", 'happy'],
          ['shame', 'It has a parrot on it.'],
          ['peaches', "It's a toucan. Educate yourself.", 'angry'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- The newspaper (Peaches reads over his shoulder)
  paper: {
    who: 'peaches',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['shame', '*El Universal. Page three: a photo of {angela} between two cops, and a lot of words with accents.*'],
          ['peaches', "My Spanish is from telenovelas. I think it says she's a jewel thief and also somebody's secret twin."],
          ['shame', "*Capitán Rafael Ortega. A request from Los Angeles. The Friday six o'clock flight, in his custody.*"],
        ],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- The hotel phone (long distance, and Ortega)
  phone: {
    who: 'shame',
    start: 'hub',
    nodes: {
      hub: {
        lines: [['shame', '*A black rotary phone that weighs about as much as {peaches}. Long distance clicks twice before it rings.*']],
        choices: [
          { text: 'Call Miller.', silent: true, to: 'miller' },
          { text: 'Call {mendoza}, through Miller.', silent: true, if: (g) => g.flag('miller_called') && g.s.day > g.flag('miller_called'), to: 'mendoza' },
          { text: 'Call {wayman}.', silent: true, once: true, to: 'wayman' },
          { text: 'Call Captain Ortega.', silent: true, if: (g) => !g.flag('meeting_set'), to: 'ortega' },
          { text: 'Hang up.', silent: true, to: 'END' },
        ],
      },
      miller: { end: true, onClose: (g) => g.talk('millerCall') },
      mendoza: { end: true, onClose: (g) => g.talk('mendozaCall') },
      wayman: { end: true, onClose: (g) => g.talk('waymanCall') },
      ortega: { end: true, onClose: (g) => g.talk('ortegaCall') },
    },
  },

  millerCall: {
    who: 'miller',
    start: (g) => (g.flag('miller_called') ? 'again' : 'first'),
    nodes: {
      first: {
        lines: [
          ['miller', 'Colombia. You went to Colombia. I have a man in a cell who wants to talk to you, by the way. He asks every day. It\'s creepy.', 'irritated'],
          ['shame', 'Put him on.'],
          ['miller', "It's not a phone booth, Shame. Call back tomorrow at noon. I'll be standing next to him, and I'll be listening.", 'irritated'],
        ],
        do: (g) => g.set('miller_called', g.s.day),
        end: true,
      },
      again: (g) => ({
        lines: g.s.day > g.flag('miller_called')
          ? [['miller', "He's right here. He's been combing his hair for an hour. Call through, I'll put him on.", 'irritated']]
          : [['miller', 'Tomorrow, Shame. Noon. I have a job that isn\'t you.', 'irritated']],
        end: true,
      }),
    },
  },

  mendozaCall: {
    who: 'mendoza',
    start: (g) => (g.has('S_mendoza_hands') ? 'done' : g.flag('mendoza_called') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['mendoza', "Mr. Shame. You're in Cartagena. It's beautiful in August. Hot. People fall off things.", 'happy'],
          ['shame', 'Like Tomás Marisol.'],
          ['mendoza', "I didn't push that boy."],
          ['shame', 'But you were there.'],
          ['mendoza', 'I was twenty-nine. I had a car and a cousin in the police. That is all I had.'],
        ],
        do: (g) => g.set('mendoza_called'),
        next: 'hub',
      },
      hub: (g) => ({
        present: { C_torn: 'hands' },
        presentText: 'Describe the torn photograph',
        choices: [
          { text: "That's all, {mendoza}.", to: 'bye' },
        ],
      }),
      hands: {
        lines: [
          ['shame', "You're holding the car door in this picture. Who's getting in?"],
          ['shame', '*A long silence on the line.*'],
          ['mendoza', "I was the hands, Mr. Shame. Hands don't plan. You've met the hands. You haven't met the head."],
          ['mendoza', "You won't like him. I don't.", 'happy'],
        ],
        after: (g) => g.give('S_mendoza_hands'),
        end: true,
      },
      bye: {
        lines: [['mendoza', 'Call me when you have something to show me, Mr. Shame. I have nothing but time.', 'happy']],
        end: true,
      },
      done: {
        lines: [['mendoza', 'I told you everything a man in my position can say on a telephone his lawyer pays for. Goodbye, Mr. Shame.']],
        end: true,
      },
    },
  },

  waymanCall: {
    who: 'wayman',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['wayman', "{shame}! You're in South America! The satellites went quiet two weeks ago, so I knew she was on a plane.", 'happy'],
          ['wayman', "Then they went quiet AGAIN last night. That's never happened. I think that's bad.", 'surprised'],
          ['wayman', "I'm going to go stand in the dryer for a while."],
        ],
        end: true,
      },
    },
  },

  ortegaCall: {
    who: 'ortega',
    start: (g) => (!boardDone(g) ? 'early' : 'set'),
    nodes: {
      early: {
        lines: [['shame', "*Not yet. If I call him now, all I've got is a schoolboy's notebook and a hunch. He'd laugh, and then he'd move up the flight.*"]],
        end: true,
      },
      set: {
        lines: [
          ['shame', "I have Tomás Marisol's notebook. The last page. The one with your name in it."],
          ['ortega', "My name isn't in it.", 'smiling'],
          ['shame', "Then you won't mind coming to get it. Bring {angela}. San Ignacio, midnight. You get the notebook, I get her, and we never see each other again."],
          ['ortega', "...You're very fond of walls, Mr. Shame."],
          ['shame', 'I hear they\'re very high.'],
        ],
        do: (g) => g.set('meeting_set'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Captain Ortega, in his office
  ortega: {
    who: 'ortega',
    start: (g) => (g.flag('met_ortega') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['ortega', 'Mr. Shame. Investigador privado. I hoped you would come. Please, sit.', 'smiling'],
          ['ortega', 'Coffee? Our coffee is the best in the world. Everyone says so, even people who hate us.', 'smiling'],
        ],
        do: (g) => g.set('met_ortega'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: 'Let me see {angela}.', to: 'see' },
          { text: 'Who asked for her arrest?', once: true, to: 'who' },
          { text: 'You were on the Marisol case in 1989.', once: true, if: (g) => g.has('C_torn'), to: 'case89' },
          { text: 'Why are you taking her to Los Angeles yourself?', if: (g) => !g.has('S_ortega_walls'), to: 'why' },
          { text: 'Good day, Captain.', to: 'END' },
        ],
      },
      see: (g) => (!g.flag('cell_' + g.s.day) ? {
        lines: [['ortega', "Five minutes. I'm not a monster.", 'smiling']],
        do: (gg) => gg.set('cell_' + gg.s.day),
        end: true,
        onClose: (gg) => gg.talk('angela'),
      } : g.flag('cell2_' + g.s.day) ? {
        lines: [['ortega', 'Tomorrow, Mr. Shame. Even monsters have visiting hours.', 'smiling']],
        next: 'hub',
      } : {
        lines: [['ortega', 'Again? The guard is a poor man. Poor men are very forgetful, for a hundred dollars.', 'smiling']],
        choices: [
          { text: '*(Put a hundred dollars on the desk.)*', silent: true, if: (gg) => gg.s.money >= 100, to: 'bribe' },
          { text: 'Never mind.', to: 'hub' },
        ],
      }),
      bribe: {
        lines: [['ortega', "I didn't see that. Nobody saw that. Five minutes.", 'smiling']],
        do: (g) => { g.money(-100, 'A forgetful guard.'); g.set('cell2_' + g.s.day); },
        end: true,
        onClose: (g) => g.talk('angela'),
      },
      who: {
        lines: [
          ['ortega', 'A request came through Interpol from Los Angeles. A lawyer named Voss, for his client, the businessman who was sold glass. Very serious.'],
          ['ortega', 'I only hold the handcuffs, Mr. Shame. Other people write the papers.', 'smiling'],
        ],
        after: (g) => g.give('S_ortega_voss'),
        next: 'hub',
      },
      case89: {
        lines: [
          ['shame', '*Something moves behind his smile, and then it is gone.*'],
          ['ortega', 'Everybody was on the Marisol case. I was a boy, my first year in uniform. I directed traffic.', 'smiling'],
          ['ortega', 'The robbers were a gang from Barranquilla. The case was closed. A tragedy for that family.'],
        ],
        after: (g) => g.give('S_ortega_1989'),
        next: 'hub',
      },
      why: {
        lines: [
          ['ortega', 'Because I take care of my prisoners.', 'smiling'],
          ['shame', '*He slides an envelope across the desk.*'],
          ['ortega', 'And because I would like to take care of you, too. A ticket home, first class, tomorrow. Your friend in the hat too.'],
          ['ortega', 'Nobody in Cartagena wants to see you get hurt in Cartagena.', 'smiling'],
        ],
        choices: [
          { text: 'Take the ticket.', to: 'ticket' },
          { text: 'I like it here.', to: 'stay' },
        ],
      },
      ticket: {
        lines: [
          ['ortega', 'A wise man. Have a safe flight, Mr. Shame. I will take very good care of her.', 'smiling'],
          ['shame', '*I put the envelope in my pocket. It weighs nothing at all.*'],
        ],
        end: true,
        onClose: (g) => g.lose('home'),
      },
      stay: {
        lines: [['ortega', "Then enjoy the walls, Mr. Shame. They're very old. Very high.", 'angry']],
        after: (g) => { g.give('S_ortega_walls'); g.heat(1, 'You turned down Ortega\'s ticket. He noticed.'); },
        next: 'hub',
      },
    },
  },

  /** The hall door: the guard sends Shame back to Ortega. */
  cellDoor: {
    who: 'ortega',
    start: 'go',
    nodes: {
      go: {
        lines: [['shame', '*A guard with a newspaper and a ring of keys. He points at the captain\'s desk without looking up. Everything here goes through Ortega.*']],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Angela, in a holding cell (five minutes)
  angela: {
    who: 'angela',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('cell_hello_' + g.s.day) ? [] : !g.flag('cell_met') ? [
          ['shame', "*A concrete cell with a high window. {angela} on the bench, still in last night's clothes, perfectly composed.*"],
          ['angela', "You're wearing the cistern."],
          ['shame', "I came straight from the hotel. It's a look."],
        ] : [['angela', pick(g, ['Five minutes, Shame. Make them count.', "You came back. You always came back. It's your worst quality.", 'Still here. The window is still high.'])]],
        do: (gg) => { gg.set('cell_met'); gg.set('cell_hello_' + gg.s.day); },
        present: g.flag('cell_pelican') ? undefined : { C_pelican: 'pelican' },
        presentText: 'Show her the carved pelican',
        choices: [
          { text: 'I found the tile.', once: true, if: (gg) => gg.has('C_notebook'), to: 'tile' },
          { text: "Who's the American?", once: true, to: 'american' },
          { text: "Ortega says you'll be on the Friday flight.", once: true, to: 'friday' },
          { text: 'Hang on, Angela.', to: 'bye' },
        ],
      }),
      tile: {
        lines: [
          ['angela', 'You read it.'],
          ['angela', '"A. must not come looking." He wrote that about me. Twelve years I\'ve been looking.'],
          ['angela', "He'd have hated that."],
        ],
        next: 'hub',
      },
      american: {
        lines: [
          ['angela', 'I was seventeen. I remember a tall man who brought me chocolates from Miami and called my father "partner."'],
          ['angela', "I don't remember his face. I've tried for twelve years. That's why I needed the photograph.", 'angry'],
        ],
        after: (g) => g.give('S_angela_partner'),
        next: 'hub',
      },
      friday: {
        lines: [
          ['angela', "Ortega held the door in 1989. He knows I know. I don't think I'm getting on a plane, Shame."],
          ['angela', "I think I'm getting in a car, and the car is going to take a long way to the airport."],
        ],
        next: 'hub',
      },
      pelican: {
        lines: [
          ['shame', '*She takes it. Turns it over. Runs her thumb along the notch in the beak. Her face doesn\'t move, but her hand does.*'],
          ['angela', 'Where did you get this?', 'surprised'],
          ['shame', 'A man on the docks. Five thousand pesos.'],
          ['angela', 'Tomás carved them like this. Lots of people carve pelicans.'],
          ['angela', "Lots of people. Go, Shame. The guard's coming."],
        ],
        do: (g) => g.set('cell_pelican'),
        end: true,
      },
      bye: {
        lines: [['angela', 'Go. And Shame? Find the man in the photograph.']],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Doña Inés, at her juice cart
  ines: {
    who: 'ines',
    wrongPresent: 'I sell juice, mijo. I don\'t read papers.',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('met_ines') ? [] : [
          ['ines', "You're the American from last night. The one who hid in the cistern.", 'sharp'],
          ['shame', 'How do you know that?'],
          ['ines', 'Everybody in Cartagena knows everything by breakfast.', 'sharp'],
          ['ines', 'Sit. You look terrible. Mango or lulo?', 'warm'],
        ],
        do: (gg) => gg.set('met_ines'),
        present: g.flag('ines_bird') ? undefined : { C_photo88: 'bird', C_pelican: 'bird' },
        presentText: 'Show her the boy with the bird',
        choices: [
          { text: 'You worked for the Marisols.', once: true, to: 'worked' },
          { text: 'What happened the night Tomás died?', once: true, to: 'night' },
          { text: 'Who was the American?', once: true, if: (gg) => gg.has('S_ines_lawyer'), to: 'american' },
          { text: 'Does anybody visit the wall where he fell?', once: true, to: 'wall' },
          { text: "I need somebody with a camera at the wall at midnight. Somebody Ortega doesn't own.", if: (gg) => boardDone(gg) && !gg.flag('julio_in'), to: 'julio' },
          { text: 'Gracias, Doña Inés.', to: 'END' },
        ],
      }),
      worked: {
        lines: [
          ['ines', 'Twenty years. I carried {angela} to her baptism. I carried Tomás home from school when he broke his arm falling off the wall.'],
          ['ines', 'He was always on that wall. He carved birds and watched the boats.'],
          ['ines', 'He was a good boy who asked too many questions.', 'sad'],
        ],
        next: 'hub',
      },
      night: {
        lines: [
          ['ines', 'He came into my kitchen at ten o\'clock with his good shirt on. I said, where are you going like that?', 'sad'],
          ['ines', 'He said, "To see the American lawyer, Inés. The one who wrote Papá\'s papers." He kissed me on the head.', 'sad'],
          ['ines', 'He never came back.', 'sad'],
        ],
        after: (g) => g.give('S_ines_lawyer'),
        next: 'hub',
      },
      american: {
        lines: [
          ['ines', 'A tall man with nice teeth and nice shoes. He came the year before the robbery. He told Señor Marisol the stones were not safe without a big policy, from London.', 'sharp'],
          ['ines', 'Then the stones were stolen, and London paid, and the money went into a trust, and the American ran the trust.', 'sharp'],
          ['shame', '*She cuts the mango very hard.*'],
          ['ines', 'And then there was no more money. I never knew his name. Señor called him "el abogado." The lawyer.'],
        ],
        do: (g) => g.set('heard_american'),
        next: 'hub',
      },
      wall: {
        lines: [
          ['ines', 'Every year, on the ninth of August, somebody leaves a little wooden pelican on the wall at San Ignacio, right where he fell.', 'warm'],
          ['ines', 'Twelve years. Twelve pelicans. I always thought it was {angela}.'],
          ['ines', 'But {angela} was in California.', 'surprised'],
        ],
        after: (g) => g.give('S_ines_pelican'),
        next: 'hub',
      },
      bird: {
        lines: [
          ['ines', 'A pelican. He carved them for everybody. He carved one for me.', 'surprised'],
          ['shame', '*She touches a little wooden bird hanging from the umbrella.*'],
          ['ines', "Fourteen years I've had it.", 'warm'],
        ],
        do: (g) => g.set('ines_bird'),
        next: 'hub',
      },
      julio: {
        lines: [
          ['ines', 'My nephew Julio. El Universal, the night desk. He takes pictures of drunks and car accidents.', 'sharp'],
          ['ines', "He's been waiting his whole life for something better."],
          ['ines', 'And Señor Shame? If you see the boy who leaves the pelicans...'],
          ['ines', 'Tell him Inés kept his bird.', 'warm'],
        ],
        do: (g) => g.set('julio_in'),
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- A fisherman (first visit to the docks)
  fisherman: {
    who: 'fisherman',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['shame', "*The morning catch is in. Boats with names painted on the bows. Pelicans on every post. At the end of the dock, a man on an upturned bucket, carving a wooden bird. A slate hangs around his neck.*"],
          ['shame', "*He doesn't look up when I walk over. He doesn't look up for anyone.*"],
          ['fisherman', "That's El Mudo. He doesn't talk. Not since the sea gave him back."],
        ],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- El Mudo, on the docks (he answers in chalk)
  mudo: {
    who: 'mudo',
    wrongPresent: '?',
    start: (g) => (g.flag('tomas_in') ? 'done' : g.flag('met_mudo') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['shame', 'Nice bird.'],
          ['mudo', '5,000 PESOS.'],
        ],
        do: (g) => g.set('met_mudo'),
        next: 'hub',
      },
      hub: (g) => ({
        present: boardDone(g) ? { C_torn: 'torn', C_photo88: 'photo' } : { C_photo88: 'photo', C_torn: 'early' },
        presentText: 'Show him a photograph',
        choices: [
          { text: 'How long have you been carving?', once: true, to: 'carving' },
          { text: 'Do you know the Marisol family?', once: true, to: 'family' },
          { text: "I'll come back.", to: 'END' },
        ],
      }),
      carving: { lines: [['mudo', 'ALWAYS.']], next: 'hub' },
      family: {
        lines: [['shame', '*He stops carving. Wipes the slate with his sleeve. Writes nothing. Goes back to carving.*']],
        next: 'hub',
      },
      photo: {
        lines: [
          ['shame', "*He looks at the photo for a long time. He doesn't touch it.*"],
          ['mudo', 'GO HOME, AMERICAN.'],
        ],
        next: 'hub',
      },
      early: {
        lines: [
          ['shame', '*His knife stops. Then it starts again, faster.*'],
          ['mudo', 'GO HOME, AMERICAN.'],
          ['shame', "*Not yet. I don't know enough yet to ask him for what I need.*"],
        ],
        next: 'hub',
      },
      torn: {
        lines: [
          ['shame', '*He looks at it. Then he reaches inside his shirt and takes out a plastic bag, worn soft with years. Inside, the other half of the photograph. He doesn\'t show it. He puts it back.*'],
          ['shame', 'I know who you are, Tomás. So will Ortega, soon.'],
          ['mudo', 'IF I TALK THEY KILL HER.'],
          ['shame', "They're going to kill her anyway. Friday, on the long way to the airport."],
          ['shame', '*A long silence. Pelicans. He wipes the slate. Writes.*'],
          ['mudo', 'WHERE.'],
          ['shame', 'The wall. Where you fell.'],
          ['shame', '*He nods once.*'],
        ],
        do: (g) => g.set('tomas_in'),
        end: true,
      },
      done: {
        lines: [['mudo', 'MIDNIGHT.']],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Ortega on the wall, at midnight (finale)
  ortegaFinal: {
    who: 'ortega',
    composure: 4,
    music: null,   // "Thirteen Pelicans" is still building from the wall cutscene
    wrongPresent: 'Paper, Mr. Shame. You Americans love paper. In Cartagena, paper blows into the sea.',
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['ortega', 'Mr. Shame. You came alone. That was either brave or American.', 'smiling'],
          ['shame', 'Let her go.'],
          ['ortega', 'The notebook first.'],
          ['angela', "Don't give it to him, Shame."],
          ['ortega', 'Señorita, please. The grown-ups are talking.', 'smiling'],
        ],
        next: 'lie1',
      },
      lie1: {
        lines: [['ortega', 'Señorita Marisol is a thief with an Interpol notice. I am a police captain. You are a tourist.', 'smiling']],
        present: { C_complaint: 'break1' },
        presentText: 'Show him who asked for the notice',
        choices: [{ text: 'A tourist with a notebook.', to: 'dodge1' }],
      },
      dodge1: {
        lines: [['ortega', 'Then give it to me, and go and be a tourist somewhere else.', 'smiling']],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', "The notice came from {mendoza}'s lawyer. The man calling her a thief is the man who stole her family's stones."],
          ['shame', "You're not arresting a criminal, Captain. You're returning a package."],
          ['ortega', 'Packages, criminals. At the airport, everything goes through the same door.', 'angry'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [['ortega', 'The Marisol robbery was solved in 1989. A gang from Barranquilla. I directed traffic.']],
        present: { C_torn: 'break2' },
        presentText: 'Show him the photograph',
        choices: [{ text: 'Where?', to: 'dodge2' }],
      },
      dodge2: {
        lines: [['ortega', 'Everywhere, Mr. Shame. Traffic is everywhere in Cartagena.', 'smiling']],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', "Funny place to direct traffic, the Marisols' front door. That's you, holding it open. Your first year. {mendoza}'s holding the car."],
          ['ortega', '...Lots of policemen have mustaches.', 'cornered'],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['ortega', 'The boy fell. The walls are high. Boys are foolish. Everyone knows this.', 'angry']],
        present: { C_notebook: 'break3', S_ines_lawyer: 'break3' },
        presentText: 'Tell him who Tomás came here to meet',
        choices: [{ text: 'Was he foolish?', to: 'dodge3' }],
      },
      dodge3: {
        lines: [['ortega', 'He climbed a wall at night to argue with grown men. You tell me.', 'angry']],
        next: 'lie3',
      },
      break3: {
        lines: [
          ['shame', 'He came up here at ten o\'clock in his good shirt to meet the American. And the American didn\'t come alone.'],
          ['shame', 'He brought his driver, and his doorman.'],
          ['ortega', "That is a schoolboy's diary.", 'angry'],
        ],
        next: 'lie4',
      },
      lie4: {
        lines: [['ortega', 'There is no one alive who can say what happened on this wall. No one, Mr. Shame. I promise you.']],
        present: { C_pelican: 'break4' },
        presentText: 'Put the pelican with the others',
        choices: [{ text: 'You sound very sure.', to: 'dodge4' }],
      },
      dodge4: {
        lines: [['ortega', 'I was there. That is how I am sure.', 'cornered']],
        next: 'lie4',
      },
      break4: {
        lines: [
          ['shame', '*I set the bird down in the cannon slot, next to the other twelve.*'],
          ['shame', "Then who's been leaving these?"],
        ],
        end: true,
        onClose: (g) => g.cutscene('reveal', () => g.win()),
      },
      walkout: {
        lines: [
          ['ortega', 'Enough. You have nothing, Mr. Shame. A diary and a bird.', 'angry'],
          ['shame', '*He takes {angela} by the arm and walks her back down the ramp. His men close in behind them.*'],
        ],
        end: true,
        onClose: (g) => g.lose('taken'),
      },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
