// @ts-check
// Chapter 5 conversations. A choice's text is what Shame says out loud. Follows story/Chapter-5-Script.md.
import { boardDone } from './scenes.js';

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Peaches, at her desk (hints and the computer)
  peaches: {
    who: 'peaches',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('peaches5') ? (g.flag('peaches_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['peaches', pick(g, [
          "What. I'm busy. I'm always busy. Somebody has to run this place while you stare at the fridge.",
          'You need something, or are you just standing there looking guilty?',
          'Talk fast. My knuckles hurt and I want to complain about it.',
          'Mm-hmm. What now?',
        ])]]) : [
          ['peaches', "Miller wants you at the Grill. And somebody's been parked across the street since Saturday."],
          ['peaches', "Brown car, one hubcap. Either he's watching us, or he's the saddest man in Beverly Hills."],
        ],
        do: (gg) => { gg.set('peaches5'); gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time); },
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Can you run something on the computer?', to: 'computer' },
          { text: 'How are the knuckles?', once: true, to: 'knuckles' },
          { text: 'About the yogurt...', once: true, if: (gg) => !gg.flag('stone'), to: 'yogurt' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      computer: {
        lines: [['peaches', 'Move. Let a professional work.']],
        end: true,
        onClose: (g) => g.computer(),
      },
      knuckles: {
        lines: [
          ['peaches', "I bit one and punched one. The puncher's worse. Biting is free. Punching, you pay for.", 'happy'],
          ['shame', 'You were brave.'],
          ['peaches', 'I was ANGRY. It looks the same from the outside.', 'angry'],
        ],
        next: 'hub',
      },
      yogurt: {
        lines: [
          ['shame', "Don't eat the strawberry."],
          ['peaches', "I don't eat the strawberry. I eat the strawberry when I'm SAD. Am I sad, Shame?", 'surprised'],
          ['shame', 'Stay happy.'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Detective Miller, at the Pelican Grill
  miller: {
    who: 'miller',
    start: (g) => (g.has('C_lab') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['miller', 'Eleven real diamonds and one piece of glass. Do you know what a defense lawyer does with one piece of glass, Shame?', 'irritated'],
          ['shame', 'Buys a bigger boat?'],
          ['miller', 'He says the whole set is a story. No twelve stones, no Marisol theft, no motive for Marcus Bell. And then Pruitt is just a security guard with a grudge.'],
          ['miller', 'Thursday morning, Voss asks the judge to drop the Marisol count. The judge will say yes.', 'concerned'],
        ],
        after: (g) => g.give('C_lab'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: 'What if the real twelfth stone turned up?', once: true, to: 'twelfth' },
          { text: "Who's Harlan Voss?", once: true, to: 'voss' },
          { text: "{mendoza}'s out. Is anybody watching him?", once: true, to: 'watching' },
          { text: "I'll be in touch.", to: 'END' },
        ],
      },
      twelfth: {
        lines: [
          ['miller', "Then I'd have twelve real Marisol stones, a dead courier, and a man who can't explain either. Then he never sees daylight.", 'suspicious'],
          ['shame', 'Hypothetically.'],
          ['miller', "Hypothetically, if somebody walked into my evidence room with it before Thursday, I wouldn't ask where it had been. Hypothetically, if I found it in somebody's office, I'd ask a lot.", 'suspicious'],
        ],
        after: (g) => g.give('S_miller'),
        next: 'hub',
      },
      voss: {
        lines: [['miller', "The lawyer you hire when the other lawyers say no. He got a man off for murder in '91 by proving the victim was rude.", 'irritated']],
        next: 'hub',
      },
      watching: {
        lines: [
          ['miller', "Two of my guys, on his house. He hasn't left it. He doesn't have to. A man like that has people."],
          ['shame', 'Not anymore. Silk walked. Deacon walked.'],
          ['miller', "Then he's got somebody new. Or he's coming himself. I don't know which is worse.", 'concerned'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Miller, on the office phone (after the board)
  millerPhone: {
    who: 'miller',
    start: (g) => (g.flag('miller_in') ? 'done' : boardDone(g) ? 'call' : 'early'),
    nodes: {
      early: {
        lines: [['miller', "Call me when you know where he'll be, not where he might be.", 'irritated']],
        end: true,
      },
      done: {
        lines: [['miller', "I said I'd have people in the bleachers. Stop calling me. Go.", 'irritated']],
        end: true,
      },
      call: {
        lines: [
          ['shame', "Wednesday night. The Roxbury Little League field. {mendoza}'s going to open a locker in the home dugout, and he's going to find the twelfth stone in it."],
          ['miller', "You're going to put a four-carat diamond in a high-school-quality locker and let {mendoza} take it.", 'concerned'],
          ['shame', 'You said you needed him holding the stones.'],
          ['miller', "...I'll have people in the bleachers. Mrs. Bell gives a statement first, so it's her recovery, on paper, before anybody touches anything."],
          ['miller', "And Shame? If he gets in his car with it, I can't promise anything.", 'concerned'],
        ],
        do: (g) => g.set('miller_in'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Diane Bell, at home
  diane: {
    who: 'diane',
    wrongPresent: "I grade spelling tests, Mr. Shame. That doesn't spell anything I want to read.",
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('met_diane') ? [] : [
          ['diane', "If you're from the newspaper, the answer is still no."],
          ['shame', "I'm a private investigator. I worked your husband's case."],
          ['diane', "The man who proved he didn't fall. Detective Miller told me."],
          ['diane', "Come in. Don't step on the Legos. They're load-bearing."],
        ],
        do: (gg) => gg.set('met_diane'),
        present: g.flag('diane_in') ? undefined : { C_card: 'card', C_reward: 'reward' },
        presentText: g.flag('diane_card') ? "Show her a way she doesn't have to keep it" : 'Show her what {angela} left',
        choices: [
          { text: 'Tell me about Marcus.', once: true, to: 'marcus' },
          { text: 'Has anyone else come asking about him?', once: true, to: 'asked' },
          { text: "It's time. Your kids should go to your mother's.", if: (gg) => gg.flag('diane_in') && boardDone(gg) && !gg.flag('diane_key'), to: 'key' },
          { text: 'Take care, Mrs. Bell.', to: 'END' },
        ],
      }),
      marcus: {
        lines: [
          ['diane', 'He was on time. Every day of his life. He coached the Roxbury Bulldogs for six years, on his own money.'],
          ['diane', 'Last spring the field lights broke, and the city said "next year." He bought the bulbs himself. He was going to put them in after that last delivery.'],
          ['diane', 'The lights are still broken.', 'sad'],
        ],
        do: (g) => g.set('heard_marcus'),
        next: 'hub',
      },
      asked: {
        lines: [
          ['diane', 'A man on Saturday. Said he was from the insurance company. Curly hair, gold chain, shirt the color of a bad bruise.', 'angry'],
          ['diane', 'He wanted to know if Marcus left anything at the house. "Small. Valuable. Maybe in a pouch." I told him Marcus left two kids and a mortgage.', 'angry'],
        ],
        after: (g) => g.give('S_diane'),
        next: 'hub',
      },
      card: {
        lines: [
          ['shame', 'Somebody wanted your family to have something.'],
          ['diane', '"For Marcus\'s family." Is this about the diamonds? The ones on the news?', 'surprised'],
          ['shame', "It's about one of them."],
          ['diane', "Then I don't want it. My husband died on a staircase over those things. I'm not keeping one in my sock drawer and waiting for that man to come and get it.", 'angry'],
          ['shame', "*She's right. A stolen diamond doesn't make you rich. It makes you a target.*"],
        ],
        do: (g) => g.set('diane_card'),
        next: 'hub',
      },
      reward: {
        lines: [
          ['shame', "What if you didn't have to keep it?"],
          ['diane', '...If I walk it into a police station, he goes back to prison?'],
          ['shame', 'He goes back to prison.'],
          ['diane', 'And the money pays for things Marcus would have paid for.'],
          ['shame', 'Field lights. College. Legos.'],
          ['diane', "Then I'll do it. But not with my kids in this house. They go to my mother's in Glendale, and I'm not doing anything until you tell me it's safe."],
        ],
        do: (g) => g.set('diane_in'),
        next: 'hub',
      },
      key: {
        lines: [
          ['diane', "They're packed. My mother's making up the spare room. She thinks we have termites."],
          ['diane', 'He had two keys. One was on his key ring when they found him. This is the other one.'],
          ['diane', 'Put the lights on, Mr. Shame. He bought the bulbs.', 'sad'],
        ],
        do: (g) => g.set('diane_key'),
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Celeste Valentin, under subpoena
  celeste: {
    who: 'celeste',
    wrongPresent: 'I appraise stones, Mr. Shame. Not paperwork.',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('celeste5') ? [] : [
          ['celeste', "Mr. Shame. The FBI says I can't tell glass from a diamond. Thirty years in this business.", 'angry'],
          ['celeste', 'On Thursday, Mr. Voss will ask me under oath how a woman who signs her paste copies missed one on her own tray.', 'angry'],
          ['shame', 'What will you tell him?'],
          ['celeste', 'That depends on whether the real one turns up before then.', 'folded'],
        ],
        do: (gg) => gg.set('celeste5'),
        choices: [
          { text: '{mendoza} came to see you.', once: true, to: 'came' },
          { text: "The Marisol stones were insured, weren't they?", if: (gg) => gg.has('C_lab'), once: true, to: 'insured' },
          { text: "What's one stone worth?", once: true, to: 'worth' },
          { text: 'Good afternoon, Ms. Valentin.', to: 'END' },
        ],
      }),
      came: {
        lines: [
          ['celeste', 'Saturday. He was very polite. He asked who walked out of my shop with your coat. I told him {angela}.'],
          ['celeste', 'I did not tell him the coat came back. I sold her that card, Mr. Shame. I know where it went.', 'folded'],
        ],
        after: (g) => g.give('S_angela'),
        next: 'hub',
      },
      insured: {
        lines: [
          ['celeste', "Every stone that size is insured. Hartwell & Lowe, London. In 1989 they paid the family's claim, and they posted a reward."],
          ['celeste', 'Ten percent of the value of any stone recovered, to whoever brings it in. Rewards like that never expire. Underwriters have long memories and short arms.'],
          ['shame', 'Whoever brings it in.'],
          ['celeste', 'Through the police, with a name on the paperwork. Not through my back door.', 'folded'],
        ],
        after: (g) => g.give('S_reward'),
        next: 'hub',
      },
      worth: {
        lines: [['celeste', 'Four carats, that color, that history? Ten percent of it is a house in the flats. With a yard.', 'happy']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Lorraine, behind the bar
  lorraine: {
    who: 'lorraine',
    wrongPresent: "Honey, I pour drinks. I don't read evidence.",
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('lorraine5') ? [] : [
          ['shame', 'Deacon.'],
          ['deacon', 'Door.'],
          ['lorraine', "He works the door now. Nobody starts anything. He doesn't even have to stand up.", 'welcoming'],
          ['shame', 'Does he talk?'],
          ['lorraine', 'On Fridays.'],
          ['lorraine', 'Your friend is back, by the way. *(she tilts her head toward the end of the bar)* One whiskey, three hours, tips like a priest.', 'watchful'],
        ],
        do: (gg) => gg.set('lorraine5'),
        choices: [
          { text: 'Has Ricky been talking?', once: true, to: 'ricky' },
          { text: 'Has {peaches} been by? My {peaches}.', once: true, to: 'peaches' },
          { text: 'Nothing. Just a drink.', to: 'END' },
        ],
      }),
      ricky: {
        lines: [
          ['lorraine', 'To the pay phone. Every night at ten. Short calls. "Nothing yet. Nothing yet."', 'watchful'],
          ['lorraine', 'Last night it was a long call, and he looked like he was going to throw up.', 'uneasy'],
        ],
        after: (g) => g.give('S_lorraine'),
        next: 'hub',
      },
      peaches: {
        lines: [['lorraine', 'She sent me a fruit basket with a card that said "Thank you for the shotgun." I\'m framing it.', 'welcoming']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Deacon, at the door
  deacon: {
    who: 'deacon',
    start: 'go',
    nodes: {
      go: (g) => ({
        lines: g.flag('deacon5') ? [['deacon', 'Shh.']] : [
          ['shame', '*He points at the TV over the bar. Wheel of Fortune.*'],
          ['deacon', 'Shh.'],
        ],
        do: (gg) => gg.set('deacon5'),
        end: true,
      }),
    },
  },

  // ---------------------------------------------------------------- Ricky Salas, at the end of the bar (interrogation)
  ricky: {
    who: 'ricky',
    composure: 3,
    wrongPresent: "That's not anything, man. That's a piece of paper.",
    closed: "Ricky's in the bathroom. He's been in the bathroom for an hour. He's done for today.",
    start: (g) => (g.has('S_ricky') ? 'hub' : 'intro'),
    nodes: {
      intro: {
        lines: [
          ['ricky', "Shame! My man. You look good. You look rested. I'm not following you.", 'relaxed'],
          ['shame', "I didn't say you were."],
          ['ricky', "...I'm just saying it, in general, as a fact.", 'wary'],
        ],
        next: 'lie1',
      },
      lie1: {
        lines: [['ricky', "I'm a free man. I drink where I want. I park where I want.", 'relaxed']],
        present: { C_ricky: 'break1', C_car: 'nocar' },
        presentText: 'Show him who owns the car',
        choices: [
          { text: 'Nice shirt.', to: 'dodge1' },
          { text: "I'll come back.", to: 'END' },
        ],
      },
      nocar: {
        lines: [['ricky', 'A brown car? Shame. This is L.A. Half the cars are brown. The other half are brown with a different color on top.', 'amused']],
        next: 'lie1',
      },
      dodge1: {
        lines: [['ricky', "Thank you. It's maroon. People say purple. People are wrong.", 'amused']],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', "Ricardo Salas. Brown hatchback, one hubcap. You've been parked outside my office since Saturday, reading Friday's paper."],
          ['ricky', "It's a good paper.", 'annoyed'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [
          ['ricky', "I don't work for nobody anymore. Silk's gone. Deacon's...", 'wary'],
          ['shame', '*Deacon looks over from the door.*'],
          ['ricky', "...Deacon's doing great.", 'wary'],
        ],
        present: { S_diane: 'break2' },
        presentText: 'Tell him who he talked to on Saturday',
        choices: [
          { text: "Sure you don't.", to: 'dodge2' },
          { text: "I'll come back.", to: 'END' },
        ],
      },
      dodge2: {
        lines: [["ricky", "I'm freelance. I'm a consultant. I consult.", 'relaxed']],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', 'Gold chain, curly hair. You told a widow you were from the insurance company. You asked her what her husband left her.'],
          ['ricky', "*(very quiet)* That wasn't my idea, man.", 'wary'],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['ricky', "You can't prove I talk to him.", 'annoyed']],
        present: { S_lorraine: 'break3' },
        presentText: 'Tell him about the pay phone',
        choices: [
          { text: 'Who said anything about him?', to: 'dodge3' },
          { text: "I'll come back.", to: 'END' },
        ],
      },
      dodge3: {
        lines: [['ricky', 'Nobody. Nobody said him. I said him. Forget I said him.', 'wary']],
        next: 'lie3',
      },
      break3: {
        lines: [
          ['shame', 'Every night at ten, on that pay phone. "Nothing yet." Last night was a long one.'],
          ['ricky', "...He's not like before, Shame. Before, he had Silk to talk and Deacon to hit people. Now he's got me, and he knows what I am."],
          ['ricky', "He's scared. A scared man with money is the worst thing in L.A.", 'wary'],
          ['ricky', 'He thinks {angela} gave it to the widow. Who else would she give it to?'],
          ['ricky', "Wednesday night, after the kids are asleep, he's going over there himself. He doesn't trust me to do it. *(a beat)* He's right not to."],
        ],
        after: (g) => { g.give('S_ricky'); g.set('ricky_hub_' + g.s.day); },
        next: 'hub',
      },
      hub: (g) => ({
        lines: g.flag('ricky_hub_' + g.s.day) ? [] : [['ricky', g.flag('ricky_turned') ? "I'm looking at the floor already. Practicing." : 'Still here. Still one whiskey.', 'relaxed']],
        do: (gg) => gg.set('ricky_hub_' + gg.s.day),
        choices: [
          { text: "Then you're going to tell him something for me.", if: (gg) => boardDone(gg) && !gg.flag('ricky_turned'), to: 'turn' },
          { text: 'Why do you still work for him?', once: true, to: 'why' },
          { text: 'See you around, Ricky.', to: 'END' },
        ],
      }),
      why: {
        lines: [['ricky', 'Because he pays, and nobody else is hiring a guy whose last job was "stood by a door." It\'s a tough market, Shame.', 'annoyed']],
        next: 'hub',
      },
      turn: {
        lines: [
          ['ricky', 'What?', 'wary'],
          ['shame', "That she doesn't keep it in the house. That it's in Marcus's locker in the dugout at the Roxbury field, because that's the last place he was going to go."],
          ['ricky', 'And if he finds out I lied?'],
          ['shame', "He won't be in a position to do anything about it."],
          ['ricky', "When it goes down, I'm looking at the floor. Like Silk. I learned that from Silk.", 'relaxed'],
        ],
        do: (g) => g.set('ricky_turned'),
        next: 'hub',
      },
      walkout: {
        lines: [['ricky', "I gotta go to the bathroom. For, like, the rest of the night. Don't wait up.", 'annoyed']],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Wayman, in the back room (runs the plate)
  wayman: {
    who: 'wayman',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('wayman5') ? [] : [
          ['wayman', "{shame}! You came to see the Castle! {angela}'s couch is still made up. I didn't touch it. I'm keeping it like a museum.", 'happy'],
        ],
        do: (gg) => gg.set('wayman5'),
        present: g.has('C_ricky') ? undefined : { C_car: 'plate' },
        presentText: 'Show him the partial plate',
        choices: [
          { text: 'Can your rig run a partial plate?', if: (gg) => gg.has('C_car') && !gg.has('C_ricky'), to: 'plate' },
          { text: 'Heard from {angela}?', once: true, to: 'angela' },
          { text: 'Heard from Silk?', once: true, to: 'silk' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      plate: {
        lines: [
          ['wayman', 'Can it run a partial plate. Can the man in Ohio run a partial plate.', 'happy'],
          ['shame', '*Typing. The dish rotates. Something sparks.*'],
          ['wayman', "Two-L, brown, hatchback, ends in nine... Ricardo Salas. Twelve parking tickets, all outside Club Mirage. Ricky, man. Of course it's Ricky.", 'surprised'],
        ],
        after: (g) => {
          g.s.clues = g.s.clues.filter((id) => id !== 'C_car');
          g.give('C_ricky');
        },
        next: 'hub',
      },
      angela: {
        lines: [['wayman', "No. But the satellites went quiet Thursday night. They only go quiet when she's on a plane."]],
        next: 'hub',
      },
      silk: {
        lines: [
          ['wayman', "A postcard came here, for you. I didn't read it. I read it a little."],
          ['shame', '*A cactus at sunset. "Phoenix is very hot. I am still walking. You still owe me a stone. S."*'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Mendoza in Shame's chair (mid-chapter)
  visit: {
    who: 'mendoza',
    start: 'offer',
    nodes: {
      offer: {
        lines: [
          ['mendoza', 'Miss Fleur took your coat. Coats come back. Like dogs. Like old friends.'],
          ['shame', "I don't know what you mean."],
          ['mendoza', "Then I'll be plain. One stone is missing. Without it, on Thursday, I go home a free man. With it, I am very rich. Either way I win."],
          ['mendoza', "I would like it, please. I'll pay ten percent. That's more than anyone has ever paid you for anything.", 'happy'],
        ],
        choices: [
          { text: 'Take the money.', to: 'sold' },
          { text: 'Get out of my chair.', to: 'leave' },
        ],
      },
      sold: {
        lines: [
          ['mendoza', 'A sensible man. I always knew there was one in there, under the jacket.', 'happy'],
          ['peaches', '...Shame?', 'surprised'],
        ],
        end: true,
        onClose: (g) => g.lose('sold'),
      },
      leave: {
        lines: [
          ['mendoza', '*(rising, buttoning his jacket)* Of course.'],
          ['mendoza', "You know, Mr. Shame, I only want one thing in this life, and it's very small. It fits in a pocket. A pouch. A sock drawer."],
          ['mendoza', "I always find what's mine.", 'ring'],
          ['peaches', "*(lowering the stapler)* I'm putting a lock on that fridge.", 'angry'],
          ['shame', "*He doesn't know where it is. He knows I know.*"],
        ],
        after: (g) => g.give('S_mendoza'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- The stone comes out of the yogurt (after setting it up)
  stone: {
    who: 'peaches',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['shame', '*The fridge. The strawberry yogurt. Two fingers, and out comes four carats of trouble.*'],
          ['peaches', 'That was in my YOGURT?', 'surprised'],
          ['shame', 'Nobody touches your yogurt.'],
          ['peaches', "...That's actually really smart.", 'happy'],
          ['peaches', 'I hate it. You owe me two yogurts now.', 'angry'],
        ],
        sounds: { 0: 'dryer-door' },
        do: (g) => g.set('stone'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Mendoza in the dugout, under the lights (finale)
  mendoza: {
    who: 'mendoza',
    composure: 4,
    wrongPresent: 'Mr. Shame, I have a lawyer who charges nine hundred dollars an hour to read paper. I am paid to ignore it.',
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['shame', 'Evening.'],
          ['mendoza', "Mr. Shame. You're very fond of theater.", 'surprised'],
          ['shame', "These are Marcus Bell's lights. I wanted him to see this."],
        ],
        next: 'lie1',
      },
      lie1: {
        lines: [['mendoza', 'I came to look at a baseball field. I am a fan of the sport.', 'happy']],
        present: { C_card: 'break1', S_mendoza: 'break1' },
        presentText: 'Show him what he came for',
        choices: [{ text: "Who's your team?", to: 'dodge1' }],
      },
      dodge1: {
        lines: [['mendoza', 'Whoever is winning, Mr. Shame. Always whoever is winning.', 'happy']],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', "You came for the stone {angela} left for Marcus's family. You told me so in my own office. In my chair."],
          ['mendoza', '*(he closes his hand around the pouch)* A man may say a great many things in a comfortable chair.', 'angry'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [['mendoza', 'This stone is nothing. A trinket. On Thursday it will be a piece of glass in the eyes of the law.']],
        present: { C_lab: 'break2' },
        presentText: 'Show him what the lab found',
        choices: [{ text: 'Then give it to me.', to: 'dodge2' }],
      },
      dodge2: {
        lines: [['mendoza', 'Nothing is free, Mr. Shame. Not even nothing.', 'happy']],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', "Eleven real stones and one fake. And now you're holding the real twelfth. That's all twelve, {mendoza}. The fairy tale's true."],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['mendoza', 'There is no witness here. Ricardo saw nothing.', 'angry']],
        present: { S_ricky: 'break3' },
        presentText: 'Ask Ricky what he saw',
        choices: [{ text: 'Ricky?', to: 'dodge3' }],
      },
      dodge3: {
        lines: [['mendoza', 'Ricardo is a loyal man. Loyal men see nothing. It is their best quality.', 'happy']],
        next: 'lie3',
      },
      break3: {
        lines: [
          ['shame', "\"Wednesday night. He's going himself.\" That's what you told me, Ricky."],
          ['ricky', "*(looking at the floor)* I'm looking at the floor, Mr. {mendoza}. Silk taught me.", 'wary'],
        ],
        next: 'lie4',
      },
      lie4: {
        lines: [['mendoza', '*(very quiet)* My bail is a piece of paper. Paper burns.', 'angry']],
        present: { C_reward: 'break4' },
        presentText: 'Show him whose name is on the paper',
        choices: [{ text: 'So does a cream suit.', to: 'dodge4' }],
      },
      dodge4: {
        lines: [['mendoza', 'You will not be the first man to threaten my suit, Mr. Shame. You will not be the last.', 'happy']],
        next: 'lie4',
      },
      break4: {
        lines: [
          ['shame', "Paper's the whole point. That stone was recovered at 11:52 tonight on the information of Mrs. Diane Bell."],
          ['shame', "It's got her name on it. Not yours. Not mine. Hers."],
        ],
        next: 'arrest',
      },
      arrest: {
        lines: [
          ['shame', '*Miller walks down out of the bleachers with four uniformed officers.*'],
          ['miller', "Mr. {mendoza}. Out on bail for less than three days, and you're holding stolen federal property in a dugout. That's a new record."],
          ['miller', 'My last record was a man who robbed a bank on his way home from court.', 'irritated'],
          ['mendoza', "*(as they cuff him)* I always find what's mine.", 'angry'],
          ['shame', 'It was never yours.'],
          ['shame', "*{mendoza} is walked out under the lights. Ricky lets out a breath like he's been holding it since Chapter 2.*"],
          ['ricky', 'Am I under arrest?', 'relaxed'],
          ['miller', 'Go home, Ricky.', 'irritated'],
          ['ricky', "I don't really have a home. I have a car."],
          ['miller', 'Then go sit in your car.'],
        ],
        sounds: { 3: 'handcuffs' },
        end: true,
        onClose: (g) => g.win(),
      },
      walkout: {
        lines: [
          ['mendoza', 'Enough theater. Ricardo, the car.', 'angry'],
          ['shame', "*He walks out of the dugout with the stone in his fist. Miller's people are still coming down the bleachers when his car door shuts.*"],
        ],
        end: true,
        onClose: (g) => g.lose('escaped'),
      },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
