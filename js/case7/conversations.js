// @ts-check
// Chapter 7 conversations. A choice's text is what Shame says out loud. Follows story/Chapter-7-Script.md.
import { boardDone, setUp } from './scenes.js';

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Peaches, at her desk (hints and the computer)
  peaches: {
    who: 'peaches',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: !g.flag('peaches7') ? [
          ['peaches', 'They went through my DESK, Shame. They read my DIARY.', 'angry'],
          ['peaches', "There's nothing good in it, but still. What do you need?"],
        ] : setUp(g) && !g.flag('peaches_one') ? [
          ['peaches', "Shame. I'm coming. And before you say no, I have a valet vest too. Nico gave me one. It's very flattering."],
          ['shame', 'Somebody has to stay by the phone.'],
          ['peaches', 'I ALWAYS stay by the phone!', 'angry'],
          ['shame', "And every time, it's why I come back."],
          ['peaches', "...That's the nicest thing you ever said to me. Call by one.", 'surprised'],
        ] : g.flag('peaches_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['peaches', pick(g, [
          "I'm alphabetizing what's left of the files. They took the A's. Who takes the A's?",
          'You need something, or are you just standing in my light?',
          "Talk fast. The locksmith is coming back to fix the thing he fixed.",
          'Mm-hmm. What now?',
        ])]],
        do: (gg) => {
          gg.set('peaches7');
          gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time);
          if (setUp(gg)) gg.set('peaches_one');
        },
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Can you run something for me?', to: 'computer' },
          { text: 'Where did you get a new hat?', once: true, if: (g) => g.s.day >= 2, to: 'hat' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      computer: {
        lines: [['peaches', "Real internet, Shame. No screaming. I missed it so much I almost cried."]],
        end: true,
        onClose: (g) => g.computer(),
      },
      hat: {
        lines: [
          ['peaches', "I didn't. I'm still looking. The toucan's retired. He's on the coat rack. He's earned it."],
          ['shame', 'He was a good toucan.'],
          ['peaches', 'He was a GREAT toucan.', 'happy'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- The office phone
  phone: {
    who: 'shame',
    start: 'hub',
    nodes: {
      hub: {
        lines: [['shame', '*The phone. New cord. They cut the old one, which was rude, and also pointless, because I have a phone in my car.*']],
        choices: [
          { text: 'Call Miller.', silent: true, to: 'miller' },
          { text: 'Call Harlan Voss.', silent: true, if: (g) => !g.flag('meeting_set'), to: 'voss' },
          { text: 'Call Diane Bell.', silent: true, if: (g) => !g.flag('diane_called'), to: 'diane' },
          { text: 'Call {wayman}.', silent: true, once: true, to: 'wayman' },
          { text: 'Hang up.', silent: true, to: 'END' },
        ],
      },
      miller: { end: true, onClose: (g) => g.talk('millerCall') },
      voss: { end: true, onClose: (g) => g.talk('vossCall') },
      diane: { end: true, onClose: (g) => g.talk('dianeCall') },
      wayman: { end: true, onClose: (g) => g.talk('waymanCall') },
    },
  },

  millerCall: {
    who: 'miller',
    start: (g) => (boardDone(g) && g.flag('met_miller') && !g.flag('wired') ? 'wire' : g.flag('met_miller') ? 'again' : 'first'),
    nodes: {
      first: {
        lines: [
          ['miller', "You're back. Good. A man from Voss & Associates was in the captain's office this morning. They play golf.", 'irritated'],
          ['miller', "Did you know the captain plays golf? I didn't know the captain plays golf.", 'irritated'],
          ['shame', 'I need to see {mendoza}.'],
          ['miller', 'You need to come to the Grill and tell me why. In person. Phones in this town have ears now.', 'concerned'],
        ],
        end: true,
      },
      wire: {
        lines: [
          ['shame', "It's Voss. All of it. I can prove it on paper, and paper won't stop a plane."],
          ['miller', "Then I need him to say it. Out loud. On tape.", 'concerned'],
          ['miller', "I'm sending a uniform over with a box. Don't open it in front of {peaches}. The DA signs off if I tell him you're my consultant. You're my consultant.", 'irritated'],
          ['shame', '*Twenty minutes later, a nervous rookie hands {peaches} a shoebox. She opens it in front of me. It\'s a wire.*'],
        ],
        after: (g) => { g.give('S_miller_wire'); g.set('wired'); },
        end: true,
      },
      again: {
        lines: [['miller', "The Grill, Shame. Mornings and afternoons. I don't say important things on a phone a lawyer's been near.", 'irritated']],
        end: true,
      },
    },
  },

  vossCall: {
    who: 'voss',
    start: (g) => (boardDone(g) ? 'set' : 'early'),
    nodes: {
      early: {
        lines: [
          ['voss', "Mr. Shame. Have you come to your senses? It's early in the week. Take your time.", 'amused'],
          ['shame', "*Not yet. Right now he'd laugh at me, and then he'd move the plane up a day.*"],
        ],
        choices: [
          { text: "I'll take the check.", to: 'sure' },
          { text: 'Just checking you were still in town.', to: 'click' },
        ],
      },
      click: {
        lines: [['voss', 'Until Thursday, Mr. Shame. Then I\'m nowhere at all.', 'amused']],
        end: true,
      },
      sure: {
        lines: [
          ['voss', 'Wonderful. Bring the photograph to my office. Both halves. Silk will drive Tomás to the airport himself.', 'amused'],
          ['shame', '*Two hundred and fifty thousand dollars. And a man who learned to talk again last week, on a plane, with Silk.*'],
        ],
        choices: [
          { text: 'Yes. Deal.', to: 'deal' },
          { text: "No. I changed my mind.", to: 'click' },
        ],
      },
      deal: {
        lines: [['voss', 'I knew you were a sensible man. Most men are, eventually.', 'amused']],
        end: true,
        onClose: (g) => g.lose('money'),
      },
      set: {
        lines: [
          ['shame', "Wednesday night. I'll bring the photograph. Both halves."],
          ['voss', 'Both. How thoughtful. And the check?', 'amused'],
          ['shame', "I'll pick it up in person. I want to see your face when I do."],
          ['voss', "Everybody does, eventually. Midnight, Mr. Shame. The party's mostly over by then. I'd hate for you to frighten the guests."],
        ],
        do: (g) => g.set('meeting_set'),
        end: true,
      },
    },
  },

  dianeCall: {
    who: 'diane',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['diane', 'Mr. Shame. Marcus Jr. made All-Stars. Tasha wants to know if you\'re coming to the game.', 'happy'],
          ['diane', 'What do you need?'],
          ['shame', 'Your man in London. Hartwell & Lowe. I need a file from 1988.'],
          ['diane', 'Come by the house. Afternoons or evenings. I\'ll have the number ready.'],
        ],
        do: (g) => g.set('diane_called'),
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
          ['wayman', '{shame}! The satellites came back on Saturday at six-forty PM. Pacific. Right when your plane landed.', 'happy'],
          ['wayman', "I'm not saying it's connected. I'm saying I wrote it down."],
        ],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Peaches (the bar): Lorraine, Deacon, the Marisols, Silk
  lorraine: {
    who: 'lorraine',
    start: (g) => (g.flag('met_lorraine7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['lorraine', 'Your friends are fine. Nobody comes up those stairs I don\'t know. Nobody comes through that door Deacon doesn\'t know.', 'watchful'],
          ['lorraine', "The brother doesn't eat. Make him eat."],
        ],
        do: (g) => g.set('met_lorraine7'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: 'Thank you, Lorraine.', once: true, to: 'thanks' },
          { text: 'Anybody asking about them?', to: 'asking' },
          { text: "I'll see you.", to: 'END' },
        ],
      },
      thanks: {
        lines: [
          ['lorraine', "Don't. I had a girl upstairs once who got taken out of here in the middle of the night. It doesn't happen twice.", 'firm'],
        ],
        next: 'hub',
      },
      asking: (g) => ({
        lines: [['lorraine', boardDone(g)
          ? "A long black car in the alley out back, evenings. Deacon says it's the same one. Deacon's never wrong about cars."
          : "A man in a gray suit came in Sunday, ordered a club soda, didn't drink it, left a fifty. People who leave fifties want to be remembered.", 'uneasy']],
        next: 'hub',
      }),
    },
  },

  deacon: {
    who: 'deacon',
    start: (g) => (boardDone(g) ? 'after' : 'before'),
    nodes: {
      before: {
        lines: [['deacon', '...Black car. Twice.']],
        do: (g) => g.set('heard_blackcar'),
        end: true,
      },
      after: {
        lines: [['shame', 'Did he stop?'], ['deacon', 'No.']],
        end: true,
      },
    },
  },

  angela: {
    who: 'angela',
    start: (g) => (g.flag('met_angela7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['angela', 'I spent ten years in Los Angeles hunting {mendoza}, and the man who sent him was on the news every night.', 'angry'],
          ['angela', 'I watched him on television, Shame. I thought he had a nice voice.'],
        ],
        do: (g) => g.set('met_angela7'),
        next: 'hub',
      },
      hub: (g) => ({
        present: { C_offer: 'check' },
        presentText: 'Show her the check',
        choices: [
          { text: 'Tell me about the policy.', if: () => !g.has('S_angela_list'), to: 'policy' },
          { text: 'The ring. Tell me about the ring.', if: () => !g.has('S_angela_ring'), to: 'ring' },
          { text: 'How are you holding up?', once: true, to: 'holding' },
          { text: 'Get some rest.', to: 'END' },
        ],
      }),
      policy: {
        lines: [
          ['angela', 'Papá never trusted banks. An American came to the house in \'88 and said, "Señor, you need insurance, and you need a trust, and you need a friend in America."'],
          ['angela', 'He wrote everything down. He walked through the house with my father and wrote down where everything was. For the insurance company, he said.'],
          ['shame', 'Where everything was.'],
          ['angela', '...Including the safe.', 'surprised'],
        ],
        after: (g) => g.give('S_angela_list'),
        next: 'hub',
      },
      ring: {
        lines: [
          ['angela', 'He had a ring with a red stone. He let me hold it once. I was fourteen. He said it was made by the best jeweler in Beverly Hills, and someday I\'d have one just like it.'],
          ['angela', 'Valentin. He said Valentin.'],
        ],
        after: (g) => g.give('S_angela_ring'),
        next: 'hub',
      },
      holding: {
        lines: [
          ['angela', "He ate half a sandwich today. Lorraine cried. Deacon pretended he didn't see her cry. I've never been so happy about half a sandwich.", 'happy'],
        ],
        next: 'hub',
      },
      check: (g) => ({
        lines: g.flag('check_torn') ? [['angela', "It's still torn, Shame. I'm not taping it back together for you."]] : [
          ['angela', "A quarter of a million dollars. That's what my brother's voice is worth to him.", 'angry'],
          ['shame', '*She tears it in half.*'],
          ['angela', "Don't you DARE.", 'angry'],
          ['shame', 'That was evidence.'],
          ['angela', '...Now it matches the photograph.'],
        ],
        do: (gg) => gg.set('check_torn'),
        next: 'hub',
      }),
    },
  },

  tomas: {
    who: 'tomas',
    start: (g) => (g.flag('met_tomas7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['tomas', 'The cars are very big here. Everything is very big. Except this bar.', 'wary'],
          ['tomas', 'I like this bar.'],
        ],
        do: (g) => g.set('met_tomas7'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'Tell me about the wall. What did he say?', if: () => !g.has('S_tomas_english'), to: 'wall' },
          { text: 'Will you say it again? In front of him?', if: () => boardDone(g) && !g.flag('tomas_in'), to: 'again' },
          { text: 'Lorraine says you should eat something.', once: true, to: 'eat' },
          { text: "I'll let you rest.", to: 'END' },
        ],
      }),
      wall: {
        lines: [
          ['tomas', 'He stood by the cannon. He did not touch me. He never touched anything.', 'sad'],
          ['tomas', 'He said, "If the boy talks, the girl is next." In English, so {mendoza} and Rafael would not understand.'],
          ['tomas', 'But I understood. Papá made us learn English. For the friend in America.'],
        ],
        after: (g) => g.give('S_tomas_english'),
        next: 'hub',
      },
      again: {
        lines: [
          ['shame', '*A long time. He turns the glass of ginger ale around and around.*'],
          ['tomas', 'Twelve years, I carved a pelican every August, and I waited for him to come back to the wall.', 'sad'],
          ['tomas', "He's not coming. So I'll go to him."],
          ['angela', 'Not without me.', 'angry'],
          ['tomas', "I know. That's why I said yes.", 'speaking'],
        ],
        do: (g) => g.set('tomas_in'),
        next: 'hub',
      },
      eat: {
        lines: [
          ['tomas', 'Lorraine makes the sandwiches very big. Everything here is very big.', 'wary'],
          ['tomas', "...I'll eat half. Tell her half. She'll be happy with half."],
        ],
        next: 'hub',
      },
    },
  },

  silk: {
    who: 'silk',
    wrongPresent: 'Get out of the car, Mr. Shame.',
    start: (g) => (g.flag('met_silk7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['shame', '*The black car in the alley, engine running. I get in the passenger side. He doesn\'t look at me.*'],
          ['silk', "I'm supposed to bring the brother to the roof on Wednesday. Mr. Voss wants to say goodbye."],
          ['silk', "He didn't say goodbye to who."],
          ['shame', 'He paid you to drive.'],
          ['silk', 'He paid me a lot to drive.'],
        ],
        do: (g) => g.set('met_silk7'),
        next: 'hub',
      },
      hub: {
        present: { C_whole: 'out' },
        presentText: 'Show him who he works for',
        choices: [
          { text: 'You know what he did to that family.', to: 'know' },
          { text: "I'll get out.", to: 'END' },
        ],
      },
      know: {
        lines: [['silk', 'I know what I\'m paid to know, Mr. Shame. Show me something or get out of the car.']],
        next: 'hub',
      },
      out: {
        lines: [
          ['shame', "That's the man who sent {mendoza} to the Marisols' in 1989. {mendoza} sent you to Room 1114."],
          ['shame', "You've been working for him the whole time, Silas. You just didn't know his name."],
          ['silk', '...Last time I looked at the floor.'],
          ['shame', 'I remember.'],
          ['silk', "I'll look at the floor again."],
          ['silk', 'You still owe me a stone.'],
        ],
        do: (g) => g.set('silk_out'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Miller, at the Pelican Grill
  miller: {
    who: 'miller',
    start: (g) => (g.flag('met_miller') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['miller', 'Ortega\'s statement came in from Bogotá. Six hours. "El abogado." "The American." Not one name.', 'concerned'],
          ['miller', 'You know what a grand jury does with "the American"? It goes to lunch.', 'irritated'],
        ],
        do: (g) => g.set('met_miller'),
        next: 'hub',
      },
      hub: (g) => ({
        present: { C_flight: 'flight' },
        presentText: 'Show him the flight plan',
        choices: [
          { text: 'I need to see {mendoza}.', if: () => !g.flag('jail_pass'), to: 'jail' },
          { text: 'How do I stop him?', if: () => boardDone(g) && !g.flag('wired'), to: 'wire' },
          { text: 'Eat your eggs, Miller.', once: true, to: 'eggs' },
          { text: "I'll be in touch.", to: 'END' },
        ],
      }),
      jail: {
        lines: [
          ['miller', 'Voss is still his lawyer. Voss is going to know you were there before you sit down.', 'suspicious'],
          ['miller', "Fine. Visiting hours, afternoons. I'll put you on the list as my consultant. Don't make me regret it."],
          ['miller', "You'll make me regret it.", 'irritated'],
        ],
        do: (g) => g.set('jail_pass'),
        next: 'hub',
      },
      flight: {
        lines: [
          ['miller', 'Thursday, six AM. Grand Cayman.', 'suspicious'],
          ['shame', '*He finally puts the fork down.*'],
          ['miller', "The Caymans don't extradite on a 1989 robbery in another country. If he gets on that plane, he's a man with a boat and a tan for the rest of his life.", 'concerned'],
        ],
        next: 'hub',
      },
      wire: {
        lines: [
          ['miller', "You don't. I do. And I can't arrest a Beverly Hills lawyer over a photograph of a handshake."],
          ['miller', 'I need him to say it. Out loud. On tape.'],
          ['shame', '*He slides a small box across the table. A wire.*'],
          ['miller', "The DA signs off on this if I tell him you're my consultant. You're my consultant. Don't get it wet.", 'irritated'],
        ],
        after: (g) => { g.give('S_miller_wire'); g.set('wired'); },
        next: 'hub',
      },
      eggs: {
        lines: [['miller', "I'll eat my eggs when that man is in a cell. I'm going to be very thin, Shame.", 'irritated']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Mendoza, across the glass
  mendoza: {
    who: 'mendoza',
    start: (g) => (g.flag('met_mendoza7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['mendoza', 'Mr. Shame. You went to Cartagena and came back with a ghost. Everybody in here is talking about it.', 'happy'],
          ['mendoza', 'Even my lawyer.'],
        ],
        do: (g) => g.set('met_mendoza7'),
        next: 'hub',
      },
      hub: (g) => ({
        present: { C_flight: g.has('S_mendoza_plea') ? 'sold' : 'plea', C_policy: g.has('S_mendoza_knew') ? 'sold' : 'knew' },
        presentText: 'Hold it up to the glass',
        choices: [
          { text: 'How is your lawyer treating you?', once: true, to: 'lawyer' },
          { text: 'Goodbye, {mendoza}.', to: 'bye' },
        ],
      }),
      lawyer: {
        lines: [['mendoza', 'He comes Thursday. He\'s bringing the plea. He says it\'s a very good plea. He says that about all of them.']],
        next: 'hub',
      },
      plea: {
        lines: [
          ['mendoza', 'No. He comes Thursday. He\'s bringing the plea. Fifteen years, I say the robbery was mine, the boy was mine, the courier was mine. All mine. And then he...'],
          ['shame', '*He stops. He looks at the flight plan for a long time.*'],
          ['mendoza', 'Thursday at six. The plea is Thursday at nine.', 'angry'],
          ['shame', "He'll be over the Gulf of Mexico when you stand up in court."],
          ['mendoza', 'Twelve years I carried his things.'],
        ],
        after: (g) => g.give('S_mendoza_plea'),
        next: 'hub',
      },
      knew: {
        lines: [
          ['shame', '*A long silence. Then he laughs.*'],
          ['mendoza', 'You know already. You just want to hear me say it.', 'happy'],
          ['mendoza', 'He always knew where the stones were. In 1989 he knew which painting. In 2001 he knew which hotel room.'],
          ['mendoza', "How do you think I knew a courier would be on the Belcourt stairs at 8:40? Pruitt didn't read tea leaves, Mr. Shame. Voss called me."],
        ],
        after: (g) => g.give('S_mendoza_knew'),
        next: 'hub',
      },
      sold: {
        lines: [['mendoza', 'I heard you the first time, Mr. Shame. The walls in here are very thin, and my lawyer is very far away.']],
        next: 'hub',
      },
      bye: {
        lines: [['mendoza', 'Mr. Shame. When you see him, tell him I said hello. Tell him I said it in English.', 'happy']],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Diane Bell
  diane: {
    who: 'diane',
    start: (g) => (g.flag('met_diane7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['diane', 'I used the reward to fix the roof and pay off the car, and I put the rest away for college.'],
          ['diane', 'Marcus would have told me to buy something stupid. I bought the roof.', 'happy'],
        ],
        do: (g) => g.set('met_diane7'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'Can your man in London find a file from 1988?', if: () => g.flag('diane_called') && !g.has('C_policy'), to: 'london' },
          { text: 'Tell me about Marcus.', once: true, to: 'marcus' },
          { text: 'Take care, Diane.', to: 'END' },
        ],
      }),
      london: {
        lines: [
          ['diane', 'There\'s a man at Hartwell & Lowe, Mr. Ashworth, who calls me "Mrs. Bell" like it\'s a title. He handled the reward.'],
          ['diane', "He owes me one. Let's see if he knows it."],
          ['shame', '*She dials London. An hour goes by, and a pot of coffee, and then the fax machine in the hall starts to whine.*'],
          ['diane', "He found the original 1988 file. He said nobody's asked for it since 1990.", 'surprised'],
          ['diane', 'And the money went to a bank in Panama. Is that... somebody\'s handwriting?'],
        ],
        after: (g) => { g.give('C_policy'); g.give('S_diane_panama'); },
        next: 'hub',
      },
      marcus: {
        lines: [['diane', 'He used to say the Belcourt stairs were the safest part of the job. Nobody uses stairs in Beverly Hills.', 'sad']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Celeste Valentin
  celeste: {
    who: 'celeste',
    start: (g) => (g.flag('met_celeste7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [['celeste', "If you're here about the subpoena, it's over. If you're here about a ring, I'm listening. If you're here about {angela}, I'm closing early."]],
        do: (g) => g.set('met_celeste7'),
        next: 'hub',
      },
      hub: (g) => ({
        present: g.has('C_ledger') ? undefined : { C_right: g.has('S_angela_ring') ? 'ring' : 'noring', C_whole: g.has('S_angela_ring') ? 'ring' : 'noring' },
        presentText: 'Show her the ring in the photograph',
        choices: [
          { text: 'Business good?', once: true, to: 'business' },
          { text: 'Goodbye, Celeste.', to: 'END' },
        ],
      }),
      noring: {
        lines: [['celeste', "It's a ring, Mr. Shame. Half the men in Beverly Hills wear one. Tell me why I should care about this one.", 'folded']],
        next: 'hub',
      },
      ring: {
        lines: [
          ['shame', '*She takes the loupe.*'],
          ['celeste', 'Carnelian intaglio, eighteen-karat, a lion holding a key.', 'folded'],
          ['celeste', 'My father made that. I watched him cut the crest. I was twenty.', 'surprised'],
          ['shame', '*She goes to the back and comes out with a ledger bound in green cloth.*'],
          ['celeste', '1987. "Signet ring, 18k, carnelian intaglio, crest of lion and key. For Mr. Harlan Voss. Paid in cash."'],
          ['celeste', "He bought my father's work with cash. And then he sent {mendoza} to my shop with {angela}'s stones and let me lie about them on a tray.", 'angry'],
          ['celeste', "He's been standing behind my counter my whole life.", 'angry'],
        ],
        after: (g) => { g.give('C_ledger'); g.give('S_celeste_ring'); },
        next: 'hub',
      },
      business: {
        lines: [['celeste', 'Very good. Being on the news is wonderful for business. Nobody ever believes you\'re innocent, and everybody wants to buy something from a woman who might not be.', 'happy']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Wayman
  wayman: {
    who: 'wayman',
    start: (g) => (g.flag('met_wayman7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['wayman', 'Shame! Did you know the Belcourt roof has its own radio frequency? For the parties. Valets, security, the bar.', 'happy'],
          ['wayman', "I listen to it. It's mostly ice."],
        ],
        do: (g) => g.set('met_wayman7'),
        next: 'hub',
      },
      hub: (g) => ({
        present: g.has('C_whole') ? undefined : { C_left: g.has('C_right') ? 'join' : 'half', C_right: g.has('C_left') ? 'join' : 'half' },
        presentText: 'Show him the torn photograph',
        choices: [
          { text: 'Can you find out how Voss is leaving?', if: () => !g.has('C_flight'), to: 'flight' },
          { text: 'The black car outside Peaches.', if: () => g.flag('heard_blackcar') && !g.flag('silk_plate'), to: 'plate' },
          { text: 'See you, {wayman}.', to: 'END' },
        ],
      }),
      half: {
        lines: [['wayman', "That's half a picture, Shame. I can't do anything with half. Nobody can do anything with half."]],
        next: 'hub',
      },
      join: {
        lines: [
          ['wayman', 'Can I put a torn photograph back together? Shame. I put a satellite back together. Out of a toaster.', 'angry'],
          ['shame', '*An hour goes by. The enlarger hums.*'],
          ['wayman', 'Same paper. Same chemical, same year. The tear matches all the way down, fiber for fiber.'],
          ['wayman', "And look at the ring. In the right half it's on his hand. In the left half you can see the hand. It's the same hand, Shame. It's one picture.", 'surprised'],
        ],
        after: (g) => g.give('C_whole'),
        next: 'hub',
      },
      flight: {
        lines: [
          ['wayman', 'Oh, I already know. I listen to Van Nuys tower. Rich people say their tail numbers like they\'re ordering wine.', 'happy'],
          ['wayman', 'Gulfstream, registered to FM Holdings. Filed for Grand Cayman, Thursday, six AM. Two passengers.'],
          ['wayman', "One of them's a dog."],
        ],
        after: (g) => g.give('C_flight'),
        next: 'hub',
      },
      plate: {
        lines: [
          ['wayman', 'Plate\'s registered to Voss & Associates. Driver\'s license on the rental insurance: Silas Kincaid.'],
          ['wayman', "That's Silk, Shame. His name is SILAS.", 'surprised'],
        ],
        do: (g) => g.set('silk_plate'),
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Nico, at the Belcourt
  nico: {
    who: 'nico',
    start: (g) => (g.flag('met_nico7') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['nico', 'Mr. Shame! The last time you were here, a man died on the stairs and a lady disappeared from 1114 and I got a lot of questions.', 'surprised'],
          ['nico', "Please don't let it be like that again."],
        ],
        do: (g) => g.set('met_nico7'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: "Tell me about Voss's party.", if: () => !g.flag('on_list'), to: 'party' },
          { text: 'How are you, Nico?', once: true, to: 'how' },
          { text: 'Goodnight, Nico.', to: 'END' },
        ],
      }),
      party: {
        lines: [
          ['nico', 'Wednesday night, the roof. Two hundred guests, a string quartet, an ice sculpture of a lion holding a key.'],
          ['nico', 'Valets and security only on the service elevator.'],
          ['nico', 'You want to go up the service elevator.'],
        ],
        choices: [
          { text: 'I want to go up the service elevator.', to: 'list' },
          { text: 'Never mind.', to: 'hub' },
        ],
      },
      list: (g) => (g.s.money >= 50 ? {
        lines: [
          ['nico', "The valets are short two men for Wednesday. I'll put you on the list as a valet. You'll have to wear the vest."],
          ['nico', "It's fifty dollars for the vest. It's a very good vest.", 'happy'],
        ],
        do: (gg) => { gg.money(-50, 'The valet vest.'); gg.set('on_list'); },
        next: 'hub',
      } : {
        lines: [['nico', "The vest is fifty dollars, Mr. Shame. I'm sorry. Even the vests at the Belcourt are expensive."]],
        next: 'hub',
      }),
      how: {
        lines: [['nico', 'Better. I sleep now. I have a cat. The cat does not ask me questions about dead couriers.', 'happy']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Voss on the roof, at midnight (finale)
  vossFinal: {
    who: 'voss',
    music: 'voss-theme',   // the quartet theme carries on under the cross-examination
    composure: 5,
    wrongPresent: 'Objection, Mr. Shame. Relevance. I\'ve been doing this for thirty years.',
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['voss', 'Mr. Shame. You found the vest.', 'amused'],
          ['voss', "Tomás. You've grown. You were a skinny boy."],
          ['shame', '*Tomás says nothing. His hands are shaking. Angela is holding one of them.*'],
          ['voss', 'The photograph, please. Both halves. And then we can all go home. Some of us farther than others.', 'amused'],
        ],
        next: 'lie1',
      },
      lie1: {
        lines: [['voss', "I was the family's attorney. I wrote their policy. If I hadn't, Hartwell & Lowe would never have paid a penny. They should thank me."]],
        present: { C_policy: 'break1' },
        presentText: 'Show him what he wrote',
        choices: [{ text: 'You wrote a lot of things.', to: 'dodge1' }],
      },
      dodge1: {
        lines: [['voss', "That's the job, Mr. Shame. Lawyers write things. Detectives guess.", 'amused']],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', 'You wrote down which painting the safe was behind. In your own hand. "Agent of record, H. Voss."'],
          ['shame', 'A month after the policy, {mendoza} walked straight to that painting in the dark.'],
          ['voss', 'A schedule of valuables is a standard form, Mr. Shame. Anybody could have read it.'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [['voss', "And the money went to the family trust, exactly as it should. What the trustees did with it later isn't my concern."]],
        present: { C_deed: 'break2' },
        presentText: 'Tell him where he works',
        choices: [{ text: 'Who were the trustees?', to: 'dodge2' }],
      },
      dodge2: {
        lines: [['voss', 'Initials on a Colombian filing. Ask a Colombian.', 'cold']],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', "FM Holdings. Fideicomiso Marisol. You're standing on the roof of a hotel, but you go to work every morning in a building you bought with the Marisols' insurance money."],
          ['voss', "Real estate is a very good investment. I've always said so.", 'cold'],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['voss', 'A torn photograph of a handshake. I shook a lot of hands in 1989. It was a friendly year.', 'amused']],
        present: { C_whole: 'break3', C_ledger: 'break3' },
        presentText: 'Show him the ring',
        choices: [{ text: 'Friendly for you.', to: 'dodge3' }],
      },
      dodge3: {
        lines: [['voss', 'For everyone who was sensible.', 'amused']],
        next: 'lie3',
      },
      break3: {
        lines: [
          ['shame', "Celeste Valentin's father cut that crest. A lion holding a key. You paid him in cash in 1987."],
          ['shame', "It's on your hand in the picture, and it's on your hand right now."],
          ['voss', '...You should see the other rings.', 'angry'],
        ],
        next: 'lie4',
      },
      lie4: {
        lines: [
          ['voss', "{mendoza} is a violent man. Ortega is a corrupt one. They'll both say anything to get out of a cell. Juries know that."],
          ['voss', "And there's no one, Mr. Shame. No one who can stand in a courtroom and say I did anything but shake a hand.", 'cold'],
        ],
        present: { S_mendoza_knew: 'break4', S_mendoza_plea: 'break4' },
        presentText: 'Tell him what his client said',
        choices: [{ text: 'Your clients might.', to: 'dodge4' }],
      },
      dodge4: {
        lines: [['voss', 'My clients do what I tell them. That\'s what makes them my clients.', 'cold']],
        next: 'lie4',
      },
      break4: {
        lines: [
          ['shame', "{mendoza} knows about your plane. He knows he pleads at nine and you're over the Gulf by then. You sold him like you sold everybody else."],
          ['shame', 'He told me you called him the night Marcus Bell went down those stairs.'],
          ['shame', '*He sets down his glass.*'],
          ['voss', '{mendoza} has always had a vivid imagination.', 'cornered'],
        ],
        next: 'lie5',
      },
      lie5: {
        lines: [['voss', 'And you, Tomás. A boy who fell off a wall and lost his voice. Who would believe a boy?']],
        present: { S_tomas_english: 'break5' },
        presentText: 'Let Tomás answer',
        choices: [{ text: 'Ask him yourself.', to: 'dodge5' }],
      },
      dodge5: {
        lines: [['voss', "I don't need to ask him anything. He hasn't said a word to me in twelve years. Why start now?", 'amused']],
        next: 'lie5',
      },
      break5: {
        lines: [['shame', '*Tomás lets go of his sister\'s hand and steps forward.*']],
        end: true,
        onClose: (g) => g.cutscene('reveal', () => g.win()),
      },
      walkout: {
        lines: [
          ['voss', "That's enough, I think. Mr. Kincaid, would you ask security to come up?", 'cold'],
          ['voss', 'Goodnight, Mr. Shame. Do keep the vest.', 'amused'],
        ],
        end: true,
        onClose: (g) => g.lose('walked'),
      },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
