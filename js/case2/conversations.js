// @ts-check
// Chapter 2 conversations. A choice's text is what Shame says out loud.
// Miller and Ricky follow the Chapter 2 script ("The Restaurant Visit"); the player picks the order where it makes sense.

const met = (key, intro) => (g) => (g.flag(key) ? 'hub' : intro);

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Detective Miller, at the Pelican Grill
  miller: {
    who: 'miller',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('miller_done') ? [['miller', 'Still here, Shame. The coffee keeps me honest. Mostly it keeps me awake.']] : [],
        choices: [
          { text: 'Weird how? They take the family silver and leave the cash?', once: true, to: 'weird' },
          { text: "Who's the owner?", if: (gg) => gg.has('F1'), once: true, to: 'owner' },
          { text: '{wayman}. He used to run with {mendoza}. He was my best lead on {angela}. Where the heck is he? When did you last see him?', if: (gg) => gg.flag('heard_peaches'), once: true, to: 'wayman' },
          { text: 'What is she doing in Mexico?', if: (gg) => gg.has('P1'), once: true, to: 'mexico' },
          { text: "Let me see that photo again.", if: (gg) => gg.flag('saw_tj') && !gg.has('P1'), to: 'photo' },
          { text: "Peaches. You said {mendoza}'s man is there?", if: (gg) => gg.flag('asked_mexico'), once: true, to: 'ricky' },
          { text: 'How do you know {sunny}?', tag: 'charm', once: true, to: 'sunny' },
          { text: 'Is the fish any good here?', once: true, to: 'fish' },
          { text: "I'll be in touch.", to: 'END' },
        ],
      }),
      weird: {
        lines: [
          ['miller', "Weirder. It was a crackdown, Shame. Not a robbery. No forced entry, but the place was tossed. Professional. Like they were looking for something specific. Something they didn't find."],
          ['shame', '*He slides the file across the table. I read it while my coffee gets colder.*'],
        ],
        after: (g) => g.give('F1'),
        next: 'hub',
      },
      owner: {
        lines: [
          ['miller', "A shell company. Owned by another shell company. You know the drill. But the neighbors... they saw a man matching {mendoza}'s description leaving the scene a day before the break-in. Just a look-see, they said. A warning."],
          ['shame', '{mendoza}. So this isn\'t a robbery. It\'s a message. Or a search.'],
          ['miller', "That's not all. We got a tail on one of {mendoza}'s men. He's been spending a lot of time at a place called \"Peaches.\" A bar down on the waterfront. Maybe your crackdown and my missing person are connected."],
          ['shame', '*{mendoza}. The name is a curse in this city.*'],
        ],
        after: (g) => { g.give('S_neighbors'); g.set('heard_peaches'); },
        next: 'hub',
      },
      wayman: {
        lines: [
          ['miller', "{wayman}? He's gone dark. No one's seen him for a week. His apartment is clean. Too clean. If he's smart, he's in the wind. If he's not... he's in a shallow grave."],
          ['miller', '*(slides another photo from his pocket)* And we just got this from a CI in Tijuana. You tell me.'],
        ],
        after: (g) => { g.give('T_gone'); g.set('saw_tj'); },
        end: true,
        onClose: (g) => g.closeup('tijuana'),
      },
      photo: {
        lines: [['miller', 'Take a good look. Long lens, bad light. But you knew her better than anybody.']],
        end: true,
        onClose: (g) => g.closeup('tijuana'),
      },
      mexico: {
        lines: [
          ['shame', '{angela}... What is she doing in Mexico?'],
          ['miller', "That's the million-dollar question. My guess? She's not on vacation. She's running. Either from {mendoza} or to him. The border patrol is on high alert, but nothing yet."],
          ['shame', "*{angela}'s alive, but in the wind. {wayman}'s missing. And {mendoza} is making moves. This robbery case just turned into a web.*"],
        ],
        do: (g) => g.set('asked_mexico'),
        next: 'hub',
      },
      ricky: {
        lines: [
          ['miller', "Yeah. Name's Ricky. Low-level muscle. He's been asking about {wayman}, too. He's sloppy. Might be a good place to start."],
          ['shame', "The robbery was a search. {wayman} is gone. {angela} is in Mexico. And {mendoza}'s goon is sniffing around a bar called Peaches. It's all connected. I need to find Ricky before someone else does."],
          ['miller', "Be careful, Shame. {mendoza}'s men don't leave loose ends. If you're looking for {wayman}, you might end up in the same place he is."],
          ['shame', "*I'm not just looking for a thief anymore. I'm tracking a ghost, a missing man, and a conspiracy that runs south of the border.*"],
        ],
        after: (g) => { g.give('T_ricky'); g.set('miller_done'); },
        next: 'hub',
      },
      sunny: {
        lines: [
          ['miller', "{sunny} trained me. Twelve years ago. Told me the job's ninety percent waiting and ten percent being right about the waiting."],
          ['miller', "He also told me you were the best detective he ever fired. His words."],
        ],
        do: (g) => g.rep('police', 1),
        next: 'hub',
      },
      fish: {
        lines: [['miller', "The fish is from Tuesday. Which Tuesday, nobody's sure. Stick to the pie."]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Peaches, at the office
  peaches: {
    who: 'peaches',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('peaches_greeted_' + g.s.day + '_' + g.s.time) ? [] : [['peaches', pick(g, [
          "Look who's walking funny. How's the rib?",
          'What. I am busy. I am ALWAYS busy.',
          "You need something, or are you just here to stand in my light?",
          'Mm-hmm. What now?',
        ])]],
        do: (gg) => gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time),
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Can you run something on the computer?', to: 'computer' },
          { text: "There's a bar on the waterfront called Peaches.", if: (gg) => gg.flag('heard_peaches'), once: true, to: 'bar' },
          { text: "{angela}'s in Tijuana.", if: (gg) => gg.has('P1'), once: true, to: 'tijuana' },
          { text: '{wayman} is missing.', if: (gg) => gg.has('T_gone'), once: true, to: 'wayman' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      computer: {
        lines: [['peaches', "Move. And don't lean on the desk, you'll break the desk. Then your rib. In that order."]],
        end: true,
        onClose: (g) => g.computer(),
      },
      bar: {
        lines: [
          ['peaches', 'Excuse me? A bar. Named Peaches. On the waterfront.'],
          ['shame', "{mendoza}'s muscle drinks there."],
          ['peaches', "So they stole my name AND gave it to thugs? I want royalties. I want a lawyer. I want a stool with my name on it, and nobody sits on it."],
        ],
        next: 'hub',
      },
      tijuana: {
        lines: [
          ['peaches', "Tijuana. Of course. The woman can't just leave town like a normal person. She has to leave the COUNTRY."],
          ['peaches', "...Is she okay?"],
          ['shame', "She's alive. That's all I know."],
          ['peaches', "Then that's enough for today. Don't do anything stupid. Do something smart for once. I'll faint, but do it."],
        ],
        next: 'hub',
      },
      wayman: {
        lines: [
          ['peaches', "Missing? {wayman}? He owes me twelve dollars. He can't be missing. That's not how owing works."],
          ['peaches', "Go check that laundromat. Miller's a cop. Cops check apartments. {wayman} never kept anything real in his apartment."],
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
        lines: g.flag('sunny_called_' + g.s.day) ? [] : [['sunny', "{sunny}. Make it quick. Pruitt's lawyer has been in my office all morning."]],
        do: (gg) => gg.set('sunny_called_' + gg.s.day),
        choices: [
          { text: 'You sent Miller my way?', once: true, to: 'miller' },
          { text: "{angela}'s in Tijuana.", if: (gg) => gg.has('P1'), once: true, to: 'angela' },
          { text: 'You know a punk named Ricky?', if: (gg) => gg.has('T_ricky'), once: true, to: 'ricky' },
          { text: 'Later, {sunny}.', to: 'END' },
        ],
      }),
      miller: {
        lines: [
          ['sunny', "Miller's good police. He's got eight years to his pension and he'd like to live through all of them."],
          ['sunny', "So whatever you're about to do, don't drag him into it."],
        ],
        next: 'hub',
      },
      angela: {
        lines: [['sunny', "Tijuana. Then she's either very smart or very scared. With her, usually both."], ['sunny', "Find out what she took, Shame. Everybody else already knows she took something."]],
        next: 'hub',
      },
      ricky: {
        lines: [['sunny', "Ricky Salas. Works the door at Club Mirage. Dumb enough to be dangerous, scared enough to talk."], ['sunny', "If {mendoza}'s people figure out he's talking, he won't be talking long."]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- The bartender at Peaches
  bartender: {
    who: 'bartender',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('met_bartender') ? [] : [['bartender', "What'll it be?"]],
        do: (gg) => gg.set('met_bartender'),
        choices: [
          { text: "Whatever's cheap. And leave the bottle.", if: (gg) => !gg.flag('poured'), to: 'pour' },
          { text: "Who's the guy at the end of the bar?", once: true, to: 'who' },
          { text: 'Seen a guy in a beanie and a loud shirt? Talks about satellites.', once: true, to: 'wayman' },
          { text: 'Nice name for a bar.', once: true, to: 'name' },
          { text: "I'm good.", to: 'END' },
        ],
      }),
      pour: {
        do: (g) => { g.money(-8, 'Whatever was cheap.'); g.set('poured'); },
        lines: [
          ['bartender', '*(slides a glass and a bottle down the bar)* Eight bucks. Bottle stays where I can see it.'],
          ['shame', '*I pour slow. Two stools down, the man in the leather jacket is pretending not to watch me.*'],
        ],
        next: 'hub',
      },
      who: {
        lines: [['bartender', "Ricky. Comes in every night, orders one whiskey, makes it last three hours. Tips like a priest."], ['bartender', "Last Thursday he waited on somebody till closing. Nobody came. He's been jumpy ever since."]],
        next: 'hub',
      },
      wayman: {
        lines: [['bartender', "Satellites guy? Came in once, two weeks back. Asked for a napkin and a pen, wrote something down, didn't buy a drink."], ['bartender', "I remember people who don't buy drinks."]],
        next: 'hub',
      },
      name: {
        lines: [['bartender', "Named after my mother. She ran this place thirty years. Broke three noses and one jukebox."], ['shame', "*I know a Peaches like that.*"]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Ricky
  ricky: {
    who: 'ricky',
    composure: 3,
    closed: "Ricky's staring into his glass. He's done talking to me tonight.",
    wrongPresent: "Man, I don't know what that is. Get it out of my face.",
    start: met('met_ricky', 'intro'),
    nodes: {
      intro: {
        lines: [
          ['shame', '*(voice low and casual)* You look like a man waiting for someone.'],
          ['ricky', '*(flinches, his hand tightening around his glass)* I mind my own business. You should too.'],
        ],
        do: (g) => g.set('met_ricky'),
        after: (g) => g.give('S_ricky'),
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: "I'm not here for you, Ricky. I'm looking for {wayman}. I hear you're looking for him too.", once: true, to: 'wayman' },
          {
            text: "The beach house. {mendoza}'s crackdown. Word is, it was a search. A search for something {wayman} had. Now he's missing, and you're asking questions. That puts you in a bad spot. {mendoza} doesn't like loose ends.",
            tag: 'pressure', if: (gg) => gg.flag('ricky_asked') && gg.deduced('D1') && gg.deduced('D3'), to: 'crumble',
          },
          { text: 'Buy you another one?', tag: 'charm', once: true, to: 'charm' },
          { text: "Bad night to be {mendoza}'s errand boy.", tag: 'pressure', pressure: 1, once: true, to: 'press' },
          { text: "Enjoy your drink.", to: 'END' },
        ],
        present: g.flag('ricky_asked') && !g.flag('ricky_napkin') ? { W2: 'napkin' } : undefined,
        presentText: 'Present evidence that he knows {wayman}',
      }),
      wayman: {
        lines: [['ricky', "*(eyes widen; he glances around the bar)* I don't know what you're talking about. Get lost."]],
        do: (g) => g.set('ricky_asked'),
        next: 'hub',
      },
      charm: {
        lines: [['ricky', "I'm good. I'm real good. Look at me. Never been better."], ['shame', '*His hands are shaking. That glass has been empty for ten minutes.*']],
        next: 'hub',
      },
      press: {
        lines: [['ricky', 'Keep talking, old man. See what happens.']],
        next: 'hub',
      },
      napkin: {
        lines: [
          ['shame', '"R. Thursday, ten o\'clock. Bring the money first." {wayman} wrote that on one of these napkins. He stood you up, didn\'t he?'],
          ['ricky', "...Where'd you get that? Put it away. PUT IT AWAY."],
        ],
        do: (g) => { g.set('ricky_napkin'); g.s.composure.ricky = Math.max(1, (g.s.composure.ricky ?? 3) - 1); },
        next: 'hub',
      },
      crumble: {
        lines: [
          ['ricky', "*(his bravado crumbles; he leans in, a terrified whisper)* Look, I... I was just supposed to find him. That's all. {wayman} got spooked. He took something. Something important. He was supposed to meet me, but he never showed."],
        ],
        choices: [{ text: 'What did he take?', to: 'took' }],
      },
      took: {
        lines: [
          ['ricky', "I don't know! But it's got {mendoza} in a panic. And the boss... he's asking about some woman. An American. He says she's the key."],
          ['shame', "*My blood runs cold. The woman. {angela}.*"],
        ],
        after: (g) => g.give('T_ricky_talks'),
        choices: [{ text: "What woman? What's her name?", to: 'name' }],
      },
      name: {
        lines: [['shame', "*(grabbing Ricky's arm)* What woman? What's her name?"]],
        end: true,
        onClose: (g) => g.win(),
      },
      walkout: { lines: [['ricky', "*(drains the glass)* We're done. Don't follow me, man. I mean it."]], end: true },
    },
  },
};

function pick(g, list) {
  return list[(g.s.day * 4 + g.s.time) % list.length];
}
