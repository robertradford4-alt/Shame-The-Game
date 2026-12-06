// @ts-check
// Chapter 4 conversations. A choice's text is what Shame says out loud. Follows story/Chapter-4-Script.md.
export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Wayman, in the back room (hints, this chapter)
  wayman: {
    who: 'wayman',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('wayman_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['wayman', pick(g, [
          "{shame}. Close the door. No, open it. Halfway. You know the rules.",
          "I swept for bugs. Found two. Real ones. Cockroaches. They're cool. They don't talk.",
          "Tito says the lime truck guys are asking about us. Tito says that every day. Tito is a worrier.",
          "I keep thinking about {peaches}. She owes me twelve dollars. I don't even want it. I want her back yelling about it.",
        ])]],
        do: (gg) => gg.set('wayman_greeted_' + gg.s.day + '_' + gg.s.time),
        choices: [
          { text: "What do you think, {wayman}?", to: 'hint' },
          { text: 'Can you run something on the rig?', to: 'rig' },
          { text: 'You sold her out, {wayman}. Then you ran to her.', once: true, to: 'guilt' },
          { text: 'How did {mendoza} get this number?', once: true, to: 'number' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['wayman', g.case.hint(g)]], next: 'hub' }),
      rig: {
        lines: [['wayman', 'PEACHES-NET is a toaster. This is the CASTLE-NET. Three satellites and a man in Ohio. Every search takes a while. Ohio is slow.', 'happy']],
        end: true,
        onClose: (g) => g.computer(),
      },
      guilt: {
        lines: [
          ['wayman', "I know, man. I know. I got scared. {mendoza}'s people came to the laundromat, I saw the guns, and I thought, sell it back, everybody goes home.", 'angry'],
          ['wayman', "Then I thought about what he did to her brother. And I couldn't do it. So I got on a bus. Worst bus of my life. A man ate a whole fish."],
          ['shame', "*Eleven million dollars, and he ran it to her on a Greyhound. That's {wayman}. Wrong about everything except the people.*"],
        ],
        next: 'hub',
      },
      number: {
        lines: [
          ['wayman', "That's what I'm saying! NOBODY has this number. I don't have this number. I have to call the operator to find out what it is.", 'surprised'],
          ['shame', "*{mendoza} found the cantina. He found this phone. Somebody keeps telling him where we are. I have a bad feeling it's me.*"],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- The rig (the hotspot on the wall)
  rig: {
    who: 'wayman',
    start: 'go',
    nodes: {
      go: {
        lines: [['wayman', "Don't touch the satellites. They're shy.", 'happy']],
        end: true,
        onClose: (g) => g.computer(),
      },
    },
  },

  // ---------------------------------------------------------------- Angela, in the back room
  angela: {
    who: 'angela',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('angela4') ? [] : [
          ['angela', "You're staring."],
          ['shame', "I'm thinking."],
          ['angela', 'You stare when you think. You used to stare at me when you thought. I never knew which one it was.', 'happy'],
        ],
        do: (gg) => gg.set('angela4'),
        choices: [
          { text: '{mendoza} wants you at the exchange, too.', once: true, to: 'wants' },
          { text: 'Tell me about Marcus Bell.', once: true, to: 'marcus' },
          { text: "What's your plan for Wednesday?", once: true, to: 'plan' },
          { text: "Celeste Valentin made you twelve copies. Very good paste.", if: (gg) => gg.has('C_order'), once: true, to: 'paste' },
          { text: "I'm sorry I called that number. I led them to you.", if: (gg) => gg.deduced('D1'), once: true, to: 'sorry' },
          { text: 'Nothing.', to: 'END' },
        ],
      }),
      wants: {
        lines: [['angela', 'Of course he does. Twelve stones and the woman who took them. He wants to finish the set.']],
        next: 'hub',
      },
      marcus: {
        lines: [
          ['angela', '*(her face goes still)* Marcus brought the stone back to my room at 8:40. He was on time. He was always on time.'],
          ['angela', 'They caught him on the stairs on the way down.'],
          ['shame', 'So the case was never found because you had it.'],
          ['angela', 'I had the stone. I gave them the case. Empty. It was the only thing I could give him.', 'angry'],
        ],
        after: (g) => g.give('S_marcus'),
        next: 'hub',
      },
      plan: {
        lines: [
          ['angela', 'We give him what he wants, and we walk out.'],
          ['shame', 'Just like that.'],
          ['angela', 'Nothing about me is just like that, baby. You know that.', 'happy'],
        ],
        next: 'hub',
      },
      paste: {
        lines: [
          ['angela', '*(she keeps painting her nails)* Celeste talks too much for a woman who charges that much to keep quiet.'],
          ['shame', "You're going to hand him fakes."],
          ['angela', "I'm going to hand him exactly what he deserves. Shame, he killed my brother. He doesn't get to hold them. Not even for a minute.", 'angry'],
          ['shame', "*And if he walks out with paste, he walks out free. She knows that. She doesn't care. That's the difference between us.*"],
        ],
        next: 'hub',
      },
      sorry: {
        lines: [
          ['angela', 'You called because you wanted to hear my voice.'],
          ['shame', 'I called because I wanted to hear you lie to me one more time.'],
          ['angela', "*(a small smile)* Then you should've waited. I'd have called you back. Eventually.", 'happy'],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Sunny, on the office phone (once)
  sunny: {
    who: 'sunny',
    start: 'call',
    nodes: {
      call: {
        lines: [
          ['sunny', "Shame. I heard about {peaches}. The whole department heard."],
          ['sunny', "She bit a guy in the parking lot of the Mirage last night. He's getting stitches at County."],
          ['shame', 'The Mirage.'],
          ['sunny', "I didn't tell you that. I'm retired. I don't tell anybody anything. Go get her."],
        ],
        after: (g) => g.give('S_sunny'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Detective Miller, at the Pelican Grill
  miller: {
    who: 'miller',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('miller4') ? [] : [
          ['miller', "Two of {mendoza}'s cars came back over the border this morning. And you came back in a lime truck. Don't ask how I know about the limes.", 'irritated'],
          ['shame', '{mendoza} has {peaches}.'],
          ['miller', '*(a long beat)* Then we do this right, or we don\'t do it at all.', 'concerned'],
        ],
        do: (gg) => gg.set('miller4'),
        choices: [
          { text: "Pruitt named {mendoza}. Why isn't he in a cell?", once: true, to: 'pruitt' },
          { text: 'The Marisol stones. Are they still stolen?', once: true, to: 'stolen' },
          { text: 'If I tell you where and when, can you be there?', if: (gg) => !gg.flag('miller_in'), to: 'where' },
          { text: "I'll be in touch.", to: 'END' },
        ],
      }),
      pruitt: {
        lines: [
          ['miller', "Because Pruitt's word is a killer's word. A jury hears {mendoza} from Pruitt and they hear a man trying to cut a deal.", 'irritated'],
          ['miller', 'I need {mendoza} tied to those stones. Physically. In his hands.'],
        ],
        after: (g) => g.give('S_miller'),
        next: 'hub',
      },
      stolen: {
        lines: [
          ['miller', "Stolen in Colombia, smuggled into California. That's federal. There's a warrant from 1989 that never expired. Anyone caught with them goes away. Anyone."],
          ['shame', 'Even the person who stole them back?'],
          ['miller', "Don't ask me questions you don't want answered.", 'suspicious'],
        ],
        next: 'hub',
      },
      where: (g) => (g.has('S_terms') && g.has('S_miller')
        ? {
          lines: [
            ['shame', 'Valentin and Company. Wednesday, midnight. He wants all twelve on the tray.'],
            ['miller', "Give me an hour's warning. My people will be outside. Not inside. If he sees a badge before the stones are in his hand, your assistant is gone.", 'concerned'],
            ['shame', 'And if I find where they are holding her?'],
            ['miller', 'Then I get two teams. One for him, one for her. Call me when you call him.'],
          ],
          do: (gg) => gg.set('miller_in'),
          next: 'hub',
        }
        : {
          lines: [['miller', "Where and when what? Tell me what he wants, and tell me why a jury would care, and then we'll talk about where I stand.", 'suspicious']],
          next: 'hub',
        }),
    },
  },

  // ---------------------------------------------------------------- Celeste Valentin, at Valentin & Co.
  celeste: {
    who: 'celeste',
    wrongPresent: 'I appraise stones, Mr. Shame. Not paperwork.',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('celeste4') ? [] : [
          ['celeste', 'Mr. Shame. You have the same jacket. That is either loyalty or poverty.'],
          ['shame', "Both. {mendoza}'s using your shop on Wednesday night."],
          ['celeste', 'Mr. {mendoza} rents my shop, my scale, and my opinion. He pays very well for all three.', 'folded'],
        ],
        do: (gg) => gg.set('celeste4'),
        present: g.has('C_order') ? undefined : { C_case: 'order' },
        presentText: 'Show her what {angela} is carrying',
        choices: [
          { text: 'You knew the stone Marcus carried was stolen.', once: true, to: 'knew' },
          { text: 'Will you tell {mendoza} they are real?', if: (gg) => gg.has('C_order'), once: true, to: 'real' },
          { text: 'Good evening, Ms. Valentin.', to: 'END' },
        ],
      }),
      knew: {
        lines: [['celeste', 'I knew it was beautiful. What it was before it walked into my shop is not my business.', 'folded']],
        next: 'hub',
      },
      order: {
        lines: [
          ['shame', "{angela}'s makeup case has twelve stones in it. The real ones are somewhere else."],
          ['celeste', '*(a long pause)* ...Close the door.', 'surprised'],
          ['celeste', 'Three months ago, a woman ordered twelve copies. Old European cut. Paste, very good paste. Paid in cash.'],
          ['celeste', 'I sign my work, Mr. Shame. But very small.'],
        ],
        after: (g) => g.give('C_order'),
        next: 'hub',
      },
      real: {
        lines: [
          ['celeste', 'I will tell Mr. {mendoza} what I see. What I see depends a great deal on how my evening is going.', 'happy'],
          ['shame', "That's a dangerous game."],
          ['celeste', 'It is the only game in this business. Good evening, Mr. Shame. Gerald will show you out.', 'folded'],
        ],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Lorraine, behind the bar at Peaches
  lorraine: {
    who: 'lorraine',
    wrongPresent: "Honey, I pour drinks. I don't read evidence.",
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: [
          ...(g.flag('lorraine4') ? [] : [
            ['lorraine', 'I heard. Your Peaches. The one I\'m not allowed to be.', 'watchful'],
            ['shame', 'They\'ve got her at Club Mirage. I think.'],
            ['lorraine', "Think harder. {mendoza}'s people drink here when they want to talk where {mendoza} can't hear.", 'watchful'],
          ]),
          ...(g.flag('silk_note') ? [] : [
            ['lorraine', 'And the thin one left you this. *(slides a folded napkin across the bar)* He tipped well. I hate that.', 'uneasy'],
            ['shame', '*"Pier 9. Midnight. Alone. I am not working tonight. S."*'],
          ]),
        ],
        do: (gg) => { gg.set('lorraine4'); if (!gg.flag('silk_note')) { gg.set('silk_note'); } },
        present: g.has('S_lorraine') ? undefined : { C_pink: 'pink' },
        presentText: "Show her {peaches}' note",
        choices: [
          { text: 'I need a favor.', if: (gg) => gg.flag('miller_in') && !gg.flag('lorraine_in'), to: 'favor' },
          { text: "How's the shotgun?", once: true, to: 'shotgun' },
          { text: 'Nothing. Just a drink.', to: 'END' },
        ],
      }),
      pink: {
        lines: [
          ['shame', '"Pink matches." She wrote it on her calendar before they took her.'],
          ['lorraine', 'Mirage matchbooks are pink. But the girls at the Mirage only hand them out upstairs. The office floor.', 'uneasy'],
          ['lorraine', 'Nobody goes up there unless they\'re carried.', 'uneasy'],
        ],
        after: (g) => g.give('S_lorraine'),
        next: 'hub',
      },
      favor: {
        lines: [
          ['lorraine', "Everybody needs a favor. What's yours?"],
          ['shame', "On Wednesday night, I need somebody {mendoza} doesn't know to walk into Club Mirage, order a drink, and look up."],
          ['lorraine', "I'll bring my mother's purse. The heavy one.", 'firm'],
        ],
        do: (g) => g.set('lorraine_in'),
        next: 'hub',
      },
      shotgun: {
        lines: [['lorraine', 'Clean, loaded, and next to the peanuts. Same as me.', 'welcoming']],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Silk, alone at Pier 9 (night)
  silk: {
    who: 'silk',
    wrongPresent: 'Paper, Mr. Shame. I have a great deal of paper of my own.',
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['silk', 'Mr. Shame. You came alone. I like a man who follows instructions.'],
          ['shame', "Where's your big friend?"],
          ['silk', 'Deacon is watching a game show. He likes the ones with wheels.', 'amused'],
          ['silk', 'I will be brief. I have worked for Mr. {mendoza} for nineteen years. I know how this ends.'],
          ['silk', 'You bring him twelve stones. Miss Valentin weighs them. Mr. {mendoza} smiles. And then nobody in that room leaves except Mr. {mendoza}.'],
          ['shame', 'Including you?'],
          ['silk', 'Especially me. I am the man who knows where everything is buried. Literally.', 'angry'],
        ],
        next: 'hub',
      },
      hub: (g) => ({
        present: g.has('S_upstairs') ? undefined : { C_pink: 'upstairs', S_lorraine: 'upstairs', S_sunny: 'upstairs' },
        presentText: 'Ask him where {peaches} is',
        choices: [
          { text: 'How did you find the cantina?', once: true, to: 'found' },
          { text: 'What do you want?', once: true, to: 'want' },
          { text: "I'll see you Wednesday.", if: (gg) => gg.has('S_told') && gg.has('S_upstairs'), to: 'bye' },
        ],
      }),
      found: {
        lines: [
          ['silk', 'You told me. Servicios Faro. You left a message. "Twelve pieces. Sunday."', 'amused'],
          ['silk', 'Mr. {mendoza} paid the answering service more than they make in a year to play it for him.'],
          ['shame', '*I led them there. I did that.*'],
        ],
        after: (g) => g.give('S_told'),
        next: 'hub',
      },
      want: {
        lines: [
          ['silk', 'To walk out of that shop on my own feet, and to keep walking. A man needs a little money to keep walking.'],
          ['shame', 'One stone.'],
          ['silk', 'You are quicker than you look. Your jacket is very misleading.', 'amused'],
        ],
        next: 'hub',
      },
      upstairs: {
        lines: [
          ['shame', 'Where are they keeping her?'],
          ['silk', 'Upstairs at the Mirage. The office with the green carpet. Two men on the door until midnight Wednesday.'],
          ['silk', 'At midnight they bring her to Rodeo Drive. She bit one of them. He wants to quit. I may let him.', 'amused'],
        ],
        after: (g) => g.give('S_upstairs'),
        next: 'hub',
      },
      bye: {
        lines: [
          ['silk', "When the moment comes, Mr. Shame, I'll be looking at the floor. Make sure it's worth my while."],
          ['shame', '*He walks into the fog like he was never there. Men like Silk practice that.*'],
        ],
        do: (g) => { g.set('met_silk'); g.refreshScene(); },
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- The swap (the back room, night, everything set up)
  swap: {
    who: 'wayman',
    start: 'think',
    nodes: {
      think: {
        lines: [
          ['shame', "*{angela} asleep in the back, the velvet pouch around her neck. Eleven real stones in {wayman}'s sock. Twelve fakes in her makeup case.*"],
          ['shame', "*If {mendoza} walks out with paste, he walks out free. If he walks out with diamonds, he walks into Miller.*"],
        ],
        choices: [
          { text: '(Swap the stones.)', to: 'swap' },
          { text: '(Not yet.)', to: 'END' },
        ],
      },
      swap: {
        lines: [
          ['shame', "*Eleven pieces of paste into the sock. Eleven diamonds into the makeup case. One fake stays in the case. I'm not reaching into that pouch while she sleeps. I'm brave. I'm not stupid.*"],
          ['wayman', '*(whispering, from the doorway)* She is going to kill you.', 'surprised'],
          ['shame', 'Probably.'],
          ['wayman', "I'm going to tell her I was asleep."],
          ['shame', 'You were asleep.'],
          ['wayman', 'I was SO asleep.', 'happy'],
        ],
        do: (g) => { g.set('swapped'); g.refreshScene(); },
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- The call to Mendoza, then Miller (starts the finale)
  call: {
    who: 'mendoza',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['shame', "It's me. We're ready."],
          ['mendoza', 'One hour, Mr. Shame. Come in the front. Like a customer.', 'happy'],
          ['shame', '*Click. Then the other call.*'],
          ['miller', 'One team outside Valentin\'s. One team outside the Mirage. A bartender just walked in there with a purse the size of a suitcase. Yours?'],
          ['shame', 'Mine.'],
        ],
        end: true,
        onClose: (g) => g.cutscene('rodeo', () => { g.s.time = 3; g.go('exchange'); }),
      },
    },
  },

  // ---------------------------------------------------------------- Mendoza, at Valentin & Co. after hours (finale)
  mendoza: {
    who: 'mendoza',
    wrongPresent: 'Mr. Shame, I have lawyers who are paid to read paper. I am paid to ignore it.',
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['mendoza', 'Mr. Shame. Miss Fleur. Ten years you made me wait, Angela. I don\'t mind. Good things are worth waiting for.', 'happy'],
          ['angela', "Where's the woman?"],
          ['mendoza', 'In a car. When Miss Valentin is satisfied, the car comes to the door. Put them on the tray.'],
          ['shame', '*{angela} empties her makeup case onto the velvet: twelve stones. Celeste picks up her loupe, and takes her time.*'],
          ['angela', '*(barely moving her lips)* Tell him, Celeste.'],
          ['celeste', '*(a long look at the stones, one by one; she stops at the last; then a look at {angela})* ...They are real. All twelve.', 'surprised'],
          ['angela', '*(to Shame, under her breath)* You didn\'t.', 'angry'],
          ['shame', 'I did.'],
        ],
        // the exchange bed cuts out and the hit lands on Celeste's verdict
        stopMusic: 5,
        stings: { 5: 'the-exchange-hit' },
        next: 'lie1',
      },
      lie1: {
        lines: [['mendoza', 'These are my stones. I bought them honestly, a long time ago.', 'ring']],
        present: { C_marisol: 'break1' },
        presentText: 'Show him where the stones came from',
        choices: [{ text: 'Honestly. Sure.', to: 'dodge1' }],
      },
      dodge1: {
        lines: [['mendoza', 'Everything I own, I paid for. Sometimes other people paid, too.', 'happy']],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', "Cartagena, 1989. There's a federal warrant on these stones older than your suit. You didn't buy them. You took them from a family named Marisol."],
          ['mendoza', '*(his smile thins)* You have been reading, Mr. Shame. It doesn\'t suit you.', 'angry'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [['mendoza', 'And the courier, the unfortunate young man on the stairs. That was nothing to do with me.']],
        present: { S_marcus: 'break2' },
        presentText: 'Tell him what really happened to Marcus',
        choices: [{ text: 'Pruitt says different.', to: 'dodge2' }],
      },
      dodge2: {
        lines: [['mendoza', 'Pruitt says a great many things. He is a murderer. Who listens to murderers?', 'happy']],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', 'Marcus delivered the stone at 8:40 and walked down the stairs, and your man Pruitt was waiting. Pruitt says your name in his sleep.'],
          ['mendoza', '*(very still)* And your secretary, Mr. Shame? You have forgotten your secretary.', 'angry'],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['mendoza', 'One word from me, and that car never comes to the door.', 'angry']],
        present: { S_upstairs: 'break3', S_lorraine: 'break3', C_pink: 'break3' },
        presentText: "Tell him you know where {peaches} is",
        choices: [{ text: 'Let her go.', to: 'dodge3' }],
      },
      dodge3: {
        lines: [['mendoza', 'Begging does not suit you either, Mr. Shame.', 'happy']],
        next: 'lie3',
      },
      break3: {
        lines: [
          ['shame', "Upstairs at the Mirage. The office with the green carpet. Which, I'm told, is very ugly."],
          ['shame', '*The shop phone rings. Celeste answers, listens, and holds it out to me.*'],
          ['peaches', "Shame! A WOMAN WITH A SHOTGUN IN A PURSE! I love her! I'm keeping her! Tell Lorraine she can be a Peaches!", 'happy'],
          ['shame', "Assistant, Mr. {mendoza}. And she's not in your car."],
        ],
        next: 'turn',
      },
      turn: {
        lines: [
          ['mendoza', '*(very quiet)* Silk.'],
          ['silk', '*(looking at the floor)* Sir.', 'neutral'],
          ['mendoza', 'Silk. Deacon.', 'angry'],
          ['shame', '*Silk does not move. {mendoza} turns to Deacon. Deacon looks at him for a long time.*'],
          ['deacon', "Wheel of Fortune's on.", 'surprised'],
          ['shame', '*Deacon walks out the front door. The door swings. Detective Miller walks in through it.*'],
          ['miller', "Mr. {mendoza}. Don't get up. Actually, do get up. Hands where I can see them. That's a lot of diamonds for a businessman."],
          ['mendoza', '*(as they cuff him)* You think this is over, Mr. Shame?', 'angry'],
          ['shame', "I think it's Wednesday. I'll think about Thursday on Thursday."],
        ],
        sounds: { 5: 'door-swing', 7: 'handcuffs' },
        next: 'gone',
      },
      gone: {
        lines: [
          ['shame', '*I turn around. {angela} is gone. The back door of the showroom is swinging.*'],
          ['celeste', 'She went out the back. With your coat.', 'folded'],
          ['shame', "That's my good coat."],
          ['celeste', 'You have a good coat?', 'happy'],
        ],
        end: true,
        onClose: (g) => g.win(),
      },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
