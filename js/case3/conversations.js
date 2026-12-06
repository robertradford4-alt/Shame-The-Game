// @ts-check
// Chapter 3 conversations. A choice's text is what Shame says out loud. Follows story/Chapter-2-3-Script.md.
import { readyToGo } from './scenes.js';

export const CONVERSATIONS = {
  // ---------------------------------------------------------------- Lorraine, behind the bar at Peaches
  lorraine: {
    who: 'lorraine',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('met_lorraine') ? [] : [['lorraine', "Still here? Most men run out the back after a night like that. You just stand there bleeding charm."]],
        do: (gg) => gg.set('met_lorraine'),
        choices: [
          { text: 'Thanks for the shotgun.', once: true, to: 'thanks' },
          { text: 'Ricky ever say where he goes when he runs?', once: true, to: 'ricky' },
          { text: 'What do you know about the thin one? Silk.', once: true, to: 'silk' },
          { text: "I'm going to Mexico. To find her.", if: (gg) => readyToGo(gg), once: true, to: 'mexico' },
          { text: 'Nothing. Just looking at the shotgun.', to: 'END' },
        ],
      }),
      thanks: {
        lines: [
          ['lorraine', "Don't thank me. Pay me. Eight for the bottle, forty for the excitement."],
          ['shame', '*She has a nice smile for somebody who just pointed a sawed-off at two professional killers.*'],
          ['lorraine', "And the name's Lorraine. Since you never asked."],
        ],
        do: (g) => g.money(-48, 'Eight for the bottle, forty for the excitement.'),
        next: 'hub',
      },
      ricky: {
        lines: [
          ['lorraine', "He talked about a boat once. His buddy's boat. Said someday he'd sail it to Ensenada and never come back."],
          ['lorraine', "He dropped half his pockets running out of here. Check the alley. The rats haven't eaten it yet, whatever it is."],
        ],
        next: 'hub',
      },
      silk: {
        lines: [
          ['lorraine', "He tips. Twenty percent, every time, never drinks what he orders. That's what scares me."],
          ['lorraine', "A man who tips that well is buying something. Usually your silence. Sometimes your funeral."],
        ],
        next: 'hub',
      },
      mexico: {
        lines: [
          ['lorraine', 'You find the girl, bring her by. I want to see the woman who is worth all this trouble.'],
          ['shame', "She's worth more trouble than this."],
          ['lorraine', 'Then bring a bigger gun than mine.'],
        ],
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
          'You came home with no new bruises. Either you won or you ran. Which one?',
          "Sunday. I've been counting the days. I've been counting OUT LOUD.",
          "That black sedan is back. It waved at me. Cars should not wave.",
          'What now? And do not say Mexico. Every time you say Mexico, I lose a year.',
        ])]],
        do: (gg) => gg.set('peaches_greeted_' + gg.s.day + '_' + gg.s.time),
        choices: [
          { text: 'What do you think, {peaches}?', to: 'hint' },
          { text: 'Can you run something on the computer?', to: 'computer' },
          { text: 'A bartender with a shotgun saved my life.', once: true, to: 'lorraine' },
          { text: "Her bar's named after her mother. Peaches.", if: (gg) => gg.flag('saw_lorraine_story'), once: true, to: 'name' },
          { text: "{mendoza} says {angela} took twelve diamonds.", if: (gg) => gg.has('C_marisol'), once: true, to: 'stones' },
          { text: "That's all.", to: 'END' },
        ],
      }),
      hint: (g) => ({ lines: [['peaches', g.case.hint(g)]], next: 'hub' }),
      computer: {
        lines: [['peaches', "Move. Don't touch the keyboard. Don't LOOK at the keyboard."]],
        end: true,
        onClose: (g) => g.computer(),
      },
      lorraine: {
        lines: [
          ['peaches', 'A woman? With a shotgun? I like her already.'],
          ['peaches', "Does she need an assistant? I'm asking for me."],
        ],
        do: (g) => g.set('saw_lorraine_story'),
        next: 'hub',
      },
      name: {
        lines: [['peaches', "...Fine. I'll allow it. ONE other Peaches. That is the limit for this city."]],
        next: 'hub',
      },
      stones: {
        lines: [
          ['peaches', 'Twelve. Not one diamond. Twelve. And she left you a phone number in lipstick instead of one tiny little stone.'],
          ['shame', "She's sentimental."],
          ['peaches', "She's a menace. I want to meet her. I want to yell at her. Then I want her skincare routine."],
        ],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Leaving for Tijuana (office door, once the board is done)
  goodbye: {
    who: 'peaches',
    start: 'go',
    nodes: {
      go: {
        lines: [
          ['peaches', "You're going to Mexico."],
          ['shame', "I'm going to Mexico."],
          ['peaches', 'With {mendoza} following you.'],
          ['shame', "That's the part I'm still working on."],
          ['peaches', "*(hands him a paper bag)* Two sandwiches, a roll of quarters and the number for the consulate. Don't look at me. I'm not crying. The sandwiches are onion."],
        ],
        choices: [
          { text: "Keep the office locked. I'll be back Monday.", to: 'leave' },
          { text: 'Not yet.', to: 'END' },
        ],
      },
      leave: {
        lines: [['peaches', 'You better be. The rent is due in three weeks and I am NOT paying it with sandwiches.']],
        end: true,
        // the drive south eats the day: Tijuana by nightfall
        onClose: (g) => g.cutscene('border', () => { g.s.time = 3; g.go('cantina'); }),
      },
    },
  },

  // ---------------------------------------------------------------- Detective Miller, at the Pelican Grill
  miller: {
    who: 'miller',
    start: 'hub',
    nodes: {
      hub: (g) => ({
        lines: g.flag('miller3') ? [] : [
          ['miller', "You were at Peaches the other night. Two of {mendoza}'s people walked out without a scratch, and the bartender won't tell my guys a thing.", 'irritated'],
          ['shame', "She's loyal."],
          ['miller', "She's armed. That's different."],
        ],
        do: (gg) => gg.set('miller3'),
        choices: [
          { text: 'Who are the two men in coats?', once: true, to: 'men' },
          { text: '{mendoza} gave me until Sunday.', if: (gg) => gg.has('S_silk'), once: true, to: 'deadline' },
          { text: 'The beach house safe. It was opened by combination, right?', once: true, to: 'safe' },
          { text: "Ricky's in the wind.", once: true, to: 'ricky' },
          { text: "You finally ordered the pie.", once: true, to: 'pie' },
          { text: "I'll be in touch.", to: 'END' },
        ],
      }),
      men: {
        lines: [
          ['miller', "The thin one's Silk. Real name Esteban Silva. Works {mendoza}'s collections. The big one they call Deacon. Used to be on the door at Club Mirage."],
          ['miller', 'Neither one has ever been convicted of anything, because nobody who saw them do anything ever showed up to court.'],
        ],
        after: (g) => g.give('S_men'),
        next: 'hub',
      },
      deadline: {
        lines: [
          ['miller', "Then you'd better be smarter than you've ever been. Sunday comes fast.", 'concerned'],
          ['miller', "Shame, if he wanted you dead, you'd be dead. He's letting you walk around because you're going to lead him somewhere.", 'concerned'],
          ['shame', 'To her.'],
          ['miller', 'To her. So think real hard about where you walk.', 'concerned'],
        ],
        after: (g) => g.give('S_lead'),
        next: 'hub',
      },
      safe: {
        lines: [
          ['miller', 'Funny you ask. Factory combination was changed three months ago. The lock company has the work order. Paid in cash.', 'suspicious'],
          ['miller', 'The name on it is "A. Fleur." Mean anything to you?', 'suspicious'],
          ['shame', "*It means she set the combination herself. And somebody else opened it.*"],
        ],
        after: (g) => g.give('C_lock'),
        next: 'hub',
      },
      ricky: {
        lines: [
          ['miller', "Then he's the smartest man in this story. He called the station at two this morning. Asked for you. Wouldn't leave a number."],
          ['miller', "Said he'd call your office tonight. Be by the phone, Shame. Scared men only call once."],
        ],
        do: (g) => g.set('ricky_will_call'),
        next: 'hub',
      },
      pie: {
        lines: [['miller', "Cherry. It's terrible. I've had four bites and I can't stop. That's what this job does to you."]],
        next: 'hub',
      },
    },
  },

  // ---------------------------------------------------------------- Ricky, on the office phone (evening or night)
  ricky: {
    who: 'ricky',
    wrongPresent: "What? I can't see what you're holding, man, this is a PHONE.",
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['peaches', "It's for you. He's breathing like he's in a phone booth with a bear."],
          ['ricky', "You're alive. Good. Good for you. Listen. I didn't get anybody hurt. I want that on the record.", 'wary'],
          ['shame', "There's no record, Ricky. There's just me."],
          ['ricky', "That's worse.", 'wary'],
        ],
        next: 'hub',
      },
      hub: (g) => ({
        choices: [
          { text: 'Bay 9. {wayman}\'s boat. You wrote it on a matchbook.', if: (gg) => gg.has('C_match') && !gg.flag('ricky_bay9'), to: 'bay9' },
          { text: 'Why does {mendoza} want the woman?', if: (gg) => gg.flag('ricky_bay9') && !gg.has('S_ricky'), to: 'woman' },
          { text: 'Twelve diamonds, Ricky. Your boss lost twelve diamonds.', if: (gg) => gg.has('C_marisol'), once: true, to: 'stones' },
          { text: 'Where are you going?', if: (gg) => gg.has('S_ricky'), to: 'bus' },
        ],
      }),
      bay9: {
        lines: [
          ['ricky', '...How do you DO that? Okay. Okay. Yeah. He was sleeping on a boat at Pier 9.', 'wary'],
          ['ricky', 'He was going to sell the stones back to the boss. Through me. Ten percent for me. "Bring the money first." Then he got scared and never showed.', 'wary'],
        ],
        do: (g) => g.set('ricky_bay9'),
        next: 'hub',
      },
      stones: {
        lines: [['ricky', "Don't say that on the phone! Don't say ANYTHING on the phone!", 'annoyed']],
        next: 'hub',
      },
      woman: {
        lines: [
          ['ricky', "Because {wayman} doesn't have all of them! He's got eleven. The boss counted.", 'wary'],
          ['ricky', "The twelfth one's the one she sent to the jeweler. She kept it. She's got it on her. That's why she's the key.", 'wary'],
        ],
        after: (g) => g.give('S_ricky'),
        next: 'hub',
      },
      bus: {
        lines: [
          ['ricky', "I'm getting on a bus, man. Don't look for me. If Silk asks, you never met me. Nobody ever met me."],
          ['shame', '*Click. The line goes dead. Good luck, Ricky. You were the smartest man in this story for about a day.*'],
        ],
        do: (g) => g.set('ricky_called'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Deacon, on the staff door at Club Mirage
  deacon: {
    who: 'deacon',
    start: 'sunday',
    nodes: {
      sunday: (g) => ({
        lines: [['deacon', 'Sunday.']],
        do: (gg) => { if (!gg.flag('met_deacon')) { gg.set('met_deacon'); gg.heat(1, 'Deacon will remember your face.'); } },
        end: true,
      }),
    },
  },

  // ---------------------------------------------------------------- The answering service at 555-0142
  service: {
    who: 'operator',
    start: 'ring',
    nodes: {
      ring: {
        lines: [
          ['operator', 'Usted ha llamado a Servicios Faro. You have reached Servicios Faro. Leave a message for the guest, and the guest will call you.'],
          ['shame', "*A long beat. I could hang up. I've hung up on her a hundred times in my head.*"],
          ['shame', "It's me. Twelve pieces. Sunday. You know who's asking."],
        ],
        after: (g) => g.give('C_faro'),
        end: true,
      },
    },
  },

  // ---------------------------------------------------------------- Angela, upstairs at Cantina El Faro (finale)
  angela: {
    who: 'angela',
    wrongPresent: "That's cute. You always did carry a lot of paper for a man who never reads it.",
    start: 'intro',
    nodes: {
      intro: {
        lines: [
          ['angela', 'You called my answering service. That was sweet. Stupid, but sweet.', 'happy'],
          ['shame', "You left your number in lipstick on a mirror. That's an invitation."],
          ['angela', 'It was a goodbye.'],
          ['shame', 'You never could spell.'],
        ],
        next: 'lie1',
      },
      lie1: {
        lines: [['angela', "And before you start, I didn't take anything from {mendoza}. Whatever he told you, he lies for a living."]],
        present: { C_marisol: 'break1' },
        presentText: 'Show her what she took',
        choices: [{ text: 'Then why is he spending this much money chasing you?', to: 'dodge1' }],
      },
      dodge1: {
        lines: [['angela', "Because he can't stand losing. Anything. Ask his ex-wives."]],
        next: 'lie1',
      },
      break1: {
        lines: [
          ['shame', 'Twelve diamonds. Cartagena, 1989. One of them walked into Valentin & Co. with your fake name on it.'],
          ['angela', '*(a long breath; she sits on the windowsill)* You always were good at the part where you ruin a nice evening.', 'angry'],
        ],
        next: 'lie2',
      },
      lie2: {
        lines: [['angela', "Fine. The stones. But {wayman} has nothing to do with it. He's a friend. That's all."]],
        present: { C_lock: 'break2', C_note: 'break2b' },
        presentText: "Show her she trusted {wayman} with more than friendship",
        choices: [{ text: "{wayman} doesn't have friends. He has frequencies.", to: 'dodge2' }],
      },
      dodge2: {
        lines: [['angela', "He has me. Had me. It's complicated."]],
        next: 'lie2',
      },
      break2: {
        lines: [
          ['shame', 'You changed the safe combination three months ago. You gave it to him. He was your hands.'],
          ['angela', 'He was supposed to move them south. That was all. Open, pack, drive.', 'angry'],
        ],
        next: 'lie3',
      },
      break2b: {
        lines: [
          ['shame', '"Fleur. I\'m sorry. I\'ll bring them to you." That\'s not a note from a friend. That\'s a note from a partner who got caught with his hand in the safe.'],
          ['angela', 'He was supposed to move them south. That was all. Open, pack, drive.', 'angry'],
        ],
        next: 'lie3',
      },
      lie3: {
        lines: [['angela', "And Marcus... the courier. That was an accident. I didn't know, Shame. I swear I didn't know.", 'surprised']],
        choices: [
          { text: 'You checked out at 8:47. Before he ever got there. You knew.', to: 'knew' },
          { text: 'I believe you.', to: 'believe' },
        ],
      },
      knew: {
        lines: [['angela', "I knew someone was watching the hotel. I thought they were watching me. I didn't think they'd go after the courier. I'll carry that."]],
        next: 'truth',
      },
      believe: {
        lines: [['angela', 'You always did. That was your problem.', 'happy']],
        next: 'truth',
      },
      truth: {
        lines: [
          ['angela', '{mendoza} killed my brother over those stones, Shame. Twelve years ago. I spent ten of them getting close enough to take them back.'],
          ['angela', "The beach house was the vault. {wayman} was supposed to move them. Instead he got greedy, then he got scared, and now he's on his way here to apologize."],
          ['shame', 'And the twelfth?'],
          ['angela', '*(touches the velvet pouch)* Insurance.'],
          ['shame', "{mendoza}'s men followed me down."],
          ['angela', 'I know. I watched you park. You still drive like a cop.', 'happy'],
        ],
        next: 'stairs',
      },
      stairs: {
        lines: [
          ['shame', '*Footsteps on the stairs. Heavy. Slow. Two sets.*'],
          ['angela', 'Is that {wayman}?', 'surprised'],
          ['shame', "{wayman} doesn't walk like that."],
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
