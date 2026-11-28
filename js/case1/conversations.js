// @ts-check
// Case 1 conversations. A choice's text is what Shame says out loud.
// Tags: charm / pressure / bluff / money. `pressure: n` lowers the witness's composure.
// `present` on a node maps evidence ids to the node that plays when you show that evidence.

const met = (key, intro) => (g) => (g.flag(key) ? 'hub' : intro);

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Peaches
  peaches: {
    who: 'peaches',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('peaches_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['peaches', pick(g, [
          'What. I\'m busy. I\'m always busy. Somebody has to run this place.',
          'You need something, or are you just standing there looking expensive?',
          'Talk fast. I\'m on hold with the power company and they play Kenny G.',
          'Mm-hmm. What now?',
        ])]],
        do: (gg) => gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time),
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Take a look at this glass.', if: (gg) => gg.has('G1') && !gg.has('C6'), to: 'glass' },
          { text: 'Can you run something on the computer?', to: 'computer' },
          { text: 'About {angela}...', once: true, to: 'angela' },
          { text: 'Rent\'s due on day 7, huh?', once: true, to: 'rent' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      glass: {
        lines: [
          ['peaches', '*(holds it up to the lamp)* Okay. First of all, gross. Second of all...'],
          ['peaches', "That's Sable Rouge. Discontinued in '91. There's one woman in this city who bought every tube that was left, and you used to date her."],
          ['shame', 'You remember her lipstick?'],
          ['peaches', 'I remember everything about her, because I\'m the one who had to hear about her for two years.'],
        ],
        after: (g) => g.give('C6'),
        next: 'hub',
      },
      computer: {
        lines: [['peaches', 'Move. Let a professional work.']],
        end: true,
        onClose: (g) => g.computer(),
      },
      angela: {
        lines: [
          ['peaches', 'You want to know what I think? I think she\'s trouble in a nice hat.'],
          ['shame', "She's IN trouble."],
          ['peaches', 'With her that\'s the same thing. Just... be careful. Who\'s gonna sign my checks?'],
        ],
        next: 'hub',
      },
      rent: {
        lines: [
          ['peaches', "Six hundred dollars, day 7. We've got... *(checks drawer)* ...not that."],
          ['peaches', "So solve the case, get paid, and don't spend it on cologne. I can smell the last bottle from here."],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Sunny (phone)
  sunny: {
    who: 'sunny',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('sunny_called_' + g.s.day) ? [] : [['sunny', '{sunny}. Talk fast, I\'m at my desk and the walls have ears.']],
        do: (gg) => gg.set('sunny_called_' + gg.s.day),
        choices: [
          { text: "The cop on the stairs won't let me near the evidence.", if: (gg) => gg.flag('visited:stairwell') && !gg.flag('sunny_cleared') && !gg.flag('bag_open'), to: 'clear' },
          { text: "I've got a theory.", to: 'theory' },
          { text: 'Any word on {angela}?', once: true, to: 'angela' },
          { text: 'What do you know about Club Mirage?', if: (gg) => gg.has('C9') || gg.has('T_wayman'), once: true, to: 'mirage' },
          { text: "How's Downtown treating you?", once: true, to: 'downtown' },
          { text: 'Later, {sunny}.', to: 'END' },
        ],
      }),
      clear: {
        lines: [['sunny', 'Daniels. Good cop, no imagination. I\'ll call him. You owe me.'], ['shame', 'Put it on my tab.'], ['sunny', 'Your tab could buy me a boat.']],
        do: (g) => g.set('sunny_cleared'),
        next: 'hub',
      },
      theory: {
        lines: [['sunny', "Let's hear it. And Shame? Every piece needs proof, or Downtown laughs me out of the building."]],
        end: true,
        onClose: (g) => g.theory(),
      },
      angela: {
        lines: [['sunny', 'Nothing official. Unofficially, a lot of people are asking about her. None of them nice.'], ['sunny', 'Find out what she\'s into before they do.']],
        next: 'hub',
      },
      mirage: {
        lines: [['sunny', "Club Mirage. On paper it's owned by nobody. In real life, everybody knows it's {mendoza}'s."], ['sunny', "Prove somebody took his money and I can do something with it."]],
        next: 'hub',
      },
      downtown: {
        lines: [['sunny', "Same as always. Like I'm the only grown-up in a kindergarten full of guns."]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Officer Daniels
  daniels: {
    who: 'daniels',
    composure: 3,
    closed: 'Daniels told me to come back tomorrow. He meant it.',
    start: met('met_daniels', 'intro'),
    nodes: {
      intro: {
        lines: [['daniels', "Scene's closed, pal."], ['shame', '{shameFull}. I used to wear the badge.'], ['daniels', 'Used to. Keep walking.']],
        do: (g) => g.set('met_daniels'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: '{sunny} says I get a look at the evidence.', if: (g) => g.flag('sunny_cleared') && !g.flag('bag_open'), to: 'cleared' },
          { text: '{sunny} sent me. He wants a second pair of eyes on that bag.', tag: 'bluff', if: (g) => !g.flag('bag_open') && !g.flag('sunny_cleared'), to: 'bluff' },
          { text: 'Long shift?', tag: 'charm', once: true, to: 'charm' },
          { text: "I'm looking at that bag either way.", tag: 'pressure', pressure: 2, once: true, if: (g) => !g.flag('bag_open'), to: 'press' },
          { text: 'Mind if I look at the bag again?', if: (g) => g.flag('bag_open'), to: 'again' },
          { text: "I'll let you get back to guarding.", to: 'END' },
        ],
      },
      cleared: {
        lines: [['daniels', "Yeah, he called. Five minutes. Don't touch nothing."], ['daniels', 'Touch everything with your eyes.']],
        do: (g) => g.set('bag_open'),
        end: true,
        onClose: (g) => g.closeup('bag'),
      },
      bluff: {
        lines: [['daniels', '...{sunny} sent you? He didn\'t call me.'], ['shame', "He's a busy man. You want me to tell him you said no?"], ['daniels', 'Fine. Five minutes. If this comes back on me, I know where you live. Over that dentist on Wilshire.']],
        do: (g) => { g.set('bag_open'); g.rep('police', -1); },
        end: true,
        onClose: (g) => g.closeup('bag'),
      },
      charm: {
        lines: [
          ['daniels', "Every shift's long when all you got is stairs and a chalk outline."],
          ['daniels', "Guy didn't even fall right. You fall down stairs, you land face down. He's face up, arms all neat. But what do I know. I just guard stuff."],
        ],
        next: 'hub',
      },
      press: {
        lines: [['daniels', "Try it. I'll arrest you right here on the stairs. Watch your step."]],
        next: 'hub',
      },
      again: { lines: [['daniels', 'Make it quick.']], end: true, onClose: (g) => g.closeup('bag') },
      walkout: {
        lines: [['daniels', "That's it. Off my stairs. Come back tomorrow when I'm in a better mood. I won't be."]],
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Gil Pruitt
  pruitt: {
    who: 'pruitt',
    composure: 4,
    closed: "Pruitt's done with me for today. He's got his hand on the phone.",
    wrongPresent: "And what's that supposed to prove? I've got work to do.",
    start: (g) => (g.flag('pruitt_banned') ? 'banned' : g.flag('met_pruitt') ? 'hub' : 'intro'),
    nodes: {
      banned: { lines: [['pruitt', 'You! Out. Before I call real cops.']], end: true },
      intro: {
        lines: [
          ['pruitt', 'Help you?'],
          ['shame', "{shameFull}. Private. I'm looking into the courier."],
          ['pruitt', "Gil Pruitt, head of security. Terrible thing. Those stairs are a death trap. I've told management a hundred times."],
        ],
        do: (g) => g.set('met_pruitt'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'Where were you at nine last night?', once: true, to: 'alibi' },
          { text: 'Nice setup. You must see everything in this hotel.', tag: 'charm', once: true, to: 'brag' },
          { text: 'Who found the body?', once: true, to: 'body' },
          { text: 'Can I see last night\'s camera footage?', once: true, to: 'footage' },
          { text: 'A man died on your watch, Pruitt.', tag: 'pressure', pressure: 2, once: true, to: 'press' },
          { text: "That's all for now.", to: 'END' },
        ],
        present: g.has('S_pruitt') ? { C3: 'c3', C7: 'c7' } : undefined,
        presentText: 'Present evidence against his story',
      }),
      alibi: {
        lines: [['pruitt', 'Right here. In that chair, watching those monitors. All night. Didn\'t see a thing.']],
        after: (g) => g.give('S_pruitt'),
        next: 'hub',
      },
      brag: {
        lines: [['pruitt', 'Twelve cameras. Every door, every hallway. Nothing moves in the Belcourt without Gil Pruitt knowing about it.'], ['shame', '*Nothing. Huh.*']],
        next: 'hub',
      },
      body: {
        lines: [['pruitt', 'Night porter found him at 9:40. Called it in. I secured the scene myself.'], ['shame', 'Yourself.'], ['pruitt', "That's the job."]],
        next: 'hub',
      },
      footage: {
        lines: [['pruitt', 'Tapes went downtown with the police. Standard procedure.'], ['shame', '*Convenient.*']],
        next: 'hub',
      },
      press: {
        lines: [['pruitt', "Watch your tone. I've got friends downtown."], ['shame', "Everybody's got friends downtown. I used to BE downtown."]],
        next: 'hub',
      },
      c3: {
        lines: [
          ['pruitt', 'Routine maintenance. Happens every month.'],
          ['shame', 'At nine at night? The same thirty minutes a man died on your stairs?'],
          ['pruitt', '...Coincidence.'],
        ],
        do: (g) => { g.s.composure.pruitt = Math.max(1, (g.s.composure.pruitt ?? 4) - 1); g.set('pruitt_c3'); },
        next: 'hub',
      },
      c7: {
        lines: [
          ['shame', "Funny thing. Your key card opened the stairwell door at 9:08. Four minutes before his watch stopped."],
          ['pruitt', "Where'd you get that? That's private hotel data!"],
          ['pruitt', "Get out. GET OUT. You come back here, I'll have you arrested."],
          ['shame', '*He didn\'t say I was wrong.*'],
        ],
        do: (g) => g.set('pruitt_banned'),
        after: (g) => g.heat(2, 'Pruitt is making phone calls.'),
        end: true,
      },
      walkout: { lines: [['pruitt', "We're done. Get out of my office."]], end: true },
    },
  },

  // ---------------------------------------------------------------- Nico
  nico: {
    who: 'nico',
    composure: 3,
    closed: "Nico's \"on his break.\" For the rest of the day, apparently.",
    wrongPresent: "I... don't know what that is, sir.",
    start: met('met_nico', 'intro'),
    nodes: {
      intro: {
        lines: [
          ['nico', 'Welcome to the Belcourt, sir. How may I... oh. You\'re not a guest.'],
          ['shame', 'Observant. I like that. You work the desk at nine last night?'],
          ['nico', 'Every night, sir. Six to two.'],
        ],
        do: (g) => g.set('met_nico'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'Did you see the courier come in?', once: true, to: 'nosee' },
          { text: 'Who was staying in Room 1114?', if: (gg) => (gg.has('C4') || gg.has('C5')) && !gg.has('T_registry'), to: 'reg' },
          { text: 'Rough night, huh?', tag: 'charm', once: true, to: 'charm' },
          { text: "You're sweating, Nico.", tag: 'pressure', pressure: 1, once: true, to: 'press' },
          { text: 'Thanks, Nico.', to: 'END' },
        ],
        present: g.has('S_nico') && !g.flag('nico_confessed') ? { T_dez: 'crack' } : undefined,
        presentText: "Present evidence that he's lying",
      }),
      nosee: {
        lines: [['nico', 'I never saw the courier. Not once. It was very busy.']],
        after: (g) => g.give('S_nico'),
        next: 'hub',
      },
      reg: {
        lines: [['nico', "I can't discuss guests, sir. Hotel policy."]],
        choices: [
          { text: "Here's forty reasons to discuss it.", tag: 'money', if: (g) => g.s.money >= 40, to: 'bribe' },
          { text: 'Never mind.', to: 'hub' },
        ],
      },
      bribe: {
        do: (g) => { g.money(-40, "Nico's \"discretion fee.\""); g.heat(1, 'Bribes get talked about.'); },
        lines: [['nico', '*(pockets it fast)* ...Room 1114. "A. Fleur." Checked out at 8:47. Paid cash. A very elegant lady.']],
        after: (g) => g.give('T_registry'),
        next: 'hub',
      },
      charm: {
        lines: [
          ['nico', 'Sir, you have no idea. The police, the manager, and now a man in sunglasses. Indoors. At night.'],
          ['shame', "They're prescription."],
          ['nico', '...Are they?'],
          ['shame', 'No.'],
        ],
        next: 'hub',
      },
      press: {
        lines: [['nico', "It's a hotel, sir. People die in hotels. Not usually! But they do."]],
        next: 'hub',
      },
      crack: {
        lines: [
          ['shame', 'Dez says you sent the courier to the service stairs. Not the elevators. Why?'],
          ['nico', '...Oh, God.'],
          ['nico', "A man gave me five hundred dollars. He wanted Room 1114's number, and he said if a courier came, send him up the stairs. I didn't know! I swear I didn't know!"],
          ['shame', 'What man?'],
          ['nico', "He didn't give a name. Big. Polite. Scary polite. He left the money in this."],
        ],
        after: (g) => { g.set('nico_confessed'); g.give('T_nico'); g.give('C9'); },
        next: 'hub',
      },
      walkout: { lines: [['nico', "I... I'm on my break. I'm on my break now. Goodbye."]], end: true },
    },
  },

  // ---------------------------------------------------------------- Celeste Valentin
  celeste: {
    who: 'celeste',
    composure: 3,
    closed: 'Celeste has nothing more to say to me today. Her face says so in two languages.',
    wrongPresent: 'Is that supposed to mean something to me, Mr. Shame?',
    start: met('met_celeste', 'intro'),
    nodes: {
      intro: {
        lines: [
          ['celeste', 'Valentin and Company. Appointments only.'],
          ['shame', "I'm here about Marcus Bell."],
          ['celeste', '...Then make it quick. The police have already been.'],
        ],
        do: (g) => g.set('met_celeste'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'What was Marcus carrying last night?', once: true, to: 'paper' },
          { text: 'Who was the client?', once: true, to: 'client' },
          { text: 'Beautiful place. Bet you sell to half of Beverly Hills.', tag: 'charm', once: true, to: 'charm' },
          { text: 'Your insurance company already told me about the stone.', tag: 'bluff', if: (gg) => gg.has('S_celeste') && !gg.flag('celeste_told') && !gg.flag('celeste_bluffed'), to: 'bluff' },
          { text: 'Thank you for your time.', to: 'END' },
        ],
        present: g.has('S_celeste') && !g.flag('celeste_told') ? { C4: 'told_card' } : undefined,
        presentText: 'Present evidence that he carried more than paper',
      }),
      paper: {
        lines: [['celeste', 'Paperwork. A courier carries paperwork. Nothing of value.']],
        after: (g) => g.give('S_celeste'),
        next: 'hub',
      },
      client: {
        lines: [['celeste', 'Our clients pay for discretion, Mr. Shame. Mostly in cash.']],
        next: 'hub',
      },
      charm: {
        lines: [['celeste', 'The better half.'], ['celeste', '*(almost smiles)* You have good manners for a man in that jacket.']],
        do: (g) => g.rep('society', 1),
        next: 'hub',
      },
      bluff: (g) => (g.s.rep.society >= 1
        ? { do: (gg) => gg.set('celeste_bluffed'), lines: [['celeste', '...They called you? Of course they did. Fine.']], next: 'told' }
        : {
          do: (gg) => { gg.set('celeste_bluffed'); gg.s.composure.celeste = Math.max(1, (gg.s.composure.celeste ?? 3) - 1); },
          lines: [['celeste', "My insurers don't talk to men like you, Mr. Shame. Nice try."], ['shame', '*She didn\'t buy it. Maybe if she liked me a little more.*']],
          next: 'hub',
        }),
      told_card: {
        lines: [['shame', 'Marcus hid a hotel key in his sock. Men don\'t hide paperwork, Ms. Valentin.'], ['celeste', '*(long pause)* ...Close the door.']],
        next: 'told',
      },
      told: {
        lines: [
          ['celeste', 'A woman brought in one stone. 4.1 carats, D color, flawless. Old European cut. I\'ve never seen work like it outside a museum.'],
          ['celeste', 'She wanted it appraised and returned to her hotel by courier. Marcus left with the stone and the papers at 8:30. The case was never found.'],
          ['celeste', "If the stone was stolen in my care, my insurer pays. If the police call it evidence in a murder, they freeze everything. So you never heard this from me."],
          ['shame', 'Heard what?'],
        ],
        after: (g) => { g.set('celeste_told'); g.give('C5'); },
        next: 'hub',
      },
      walkout: { lines: [['celeste', 'This conversation is over. Gerald will show you out.']], end: true },
    },
  },

  // ---------------------------------------------------------------- Dez
  dez: {
    who: 'dez',
    start: met('met_dez', 'intro'),
    nodes: {
      intro: {
        lines: [
          ['dez', 'Valet! Or, you know, an actor. Valet for now. You need a car? I can get you a car. Not yours, but a car.'],
          ['shame', 'I need information.'],
          ['dez', 'Ooh. Like a scene. Okay. Okay, I\'m ready. What\'s my motivation?'],
          ['shame', 'Twenty bucks.'],
          ['dez', 'Strong motivation. I can work with that.'],
        ],
        do: (g) => g.set('met_dez'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: 'Did you see a woman leave last night? White hat.', once: true, to: 'white' },
          { text: 'What about the courier?', once: true, to: 'courier' },
          { text: "You've got a face for the movies, Dez.", tag: 'charm', once: true, to: 'charm' },
          { text: 'Thanks, Dez.', to: 'END' },
        ],
      },
      white: {
        lines: [
          ['dez', 'A woman in white, man. Like a movie. She tipped me fifty and said, "You never saw me." So naturally I\'m telling everybody.'],
          ['shame', 'What time?'],
          ['dez', "8:50. I remember 'cause my audition was at nine and I missed it. For her. That's love."],
          ['dez', 'Here, I still got her ticket stub. Keep it. It\'s a prop now.'],
        ],
        after: (g) => g.give('C8'),
        next: 'hub',
      },
      courier: {
        lines: [
          ['dez', 'Courier came in around nine, little silver case. Nico at the desk pointed him to the service stairs. Not the elevators. The STAIRS.'],
          ['dez', "Who sends a man to the stairs in a hotel with six elevators? That's a plot hole, man."],
        ],
        after: (g) => g.give('T_dez'),
        next: 'hub',
      },
      charm: {
        lines: [['dez', 'I KNOW, right? Tell my agent.'], ['dez', "I don't have an agent. Tell somebody's agent."]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Wayman
  wayman: {
    who: 'wayman',
    start: met('met_wayman', 'intro'),
    nodes: {
      intro: {
        lines: [
          ['wayman', '{shame}! Close the door. No, open it. Close it halfway. They watch the doors.'],
          ['shame', "Who's they?"],
          ['wayman', 'Exactly.'],
        ],
        do: (g) => g.set('met_wayman'),
        next: 'hub',
      },
      hub: {
        choices: [
          { text: 'What do you know about the Belcourt?', if: (g) => !g.has('T_wayman'), to: 'price' },
          { text: 'Seen {angela} around?', once: true, to: 'angela' },
          { text: '{peaches} says hi.', once: true, to: 'peaches' },
          { text: "What's with the tinfoil?", once: true, to: 'foil' },
          { text: 'Later, {wayman}.', to: 'END' },
        ],
      },
      price: {
        lines: [['wayman', 'Information costs, my brother. A hundred. Inflation. Blame the government. Blame the moon.']],
        choices: [
          { text: "Here's a hundred.", tag: 'money', if: (g) => g.s.money >= 100, to: 'tip' },
          { text: 'Too rich for me.', to: 'hub' },
        ],
      },
      tip: {
        do: (g) => { g.money(-100, '{wayman} counts it twice.'); g.rep('street', 1); },
        lines: [
          ['wayman', 'Belcourt security got new friends at Club Mirage. Big tipper in a uniform. Bald on top, bad mustache, carries a flashlight like a baseball bat.'],
          ['wayman', "Club Mirage, that's {mendoza}'s place. On paper it ain't. On paper nothing's anybody's."],
        ],
        after: (g) => { g.give('T_wayman'); g.heat(1, "{wayman}'s mouth runs both ways."); },
        next: 'hub',
      },
      angela: {
        lines: [['wayman', "The lady in white? Everybody's seen her, nobody's seen her. That's a ghost, man. Ghosts and diamonds. Bad combination."]],
        next: 'hub',
      },
      peaches: {
        lines: [['wayman', '{peaches} is my heart. {peaches} also owes me twelve dollars. Tell her I said that with love. And interest.']],
        next: 'hub',
      },
      foil: {
        lines: [['wayman', 'Satellites.'], ['shame', 'Satellites.'], ['wayman', 'You laugh. You laugh now.']],
        next: 'hub',
      },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
