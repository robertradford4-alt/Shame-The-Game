// @ts-check
// Case 1 close-ups. Click inside them to find clues.
// Art is rendered in Blender (blender/build_closeups.py); click areas come from the tagged objects in each set.
import { closeupArt, spot } from '../art/rendered.js';

export const CLOSEUPS = {
  scuffs: {
    title: 'The service stairs',
    art: (g) => closeupArt('scuffs', g.has('C1') ? ['marker'] : []),
    text: (g) => (g.has('C1') ? g.case.clues.C1.desc : 'Concrete steps, still damp from the mop. Something dark on the treads.'),
    hotspots: [
      {
        ...spot('cu_scuffs', 'marks', { x: 560, y: 0, w: 480, h: 900 }), kind: 'look', label: 'Dark marks',
        do: (g, ui) => {
          if (g.give('C1')) ui.refresh();
          ui.caption("Heel scuffs. Two lines, side by side, running UP the stairs. You don't fall upstairs. Somebody dragged him.");
        },
      },
    ],
  },

  bag: {
    title: "Marcus Bell's belongings",
    art: () => closeupArt('bag'),
    text: 'Wallet, pen, a receipt, a wristwatch... and his socks, for some reason. Five minutes. Make them count.',
    hotspots: [
      {
        ...spot('cu_bag', 'watch', { x: 700, y: 180, w: 240, h: 420 }), kind: 'look', label: 'Wristwatch',
        do: (g, ui) => {
          if (g.give('C2')) ui.refresh();
          ui.caption('His watch. Crystal cracked, stopped at 9:12. The porter found him at 9:40. So what happened in those 28 minutes?');
        },
      },
      {
        ...spot('cu_bag', 'sock', { x: 980, y: 330, w: 320, h: 330 }), kind: 'look', label: 'Sock',
        do: (g, ui) => {
          if (g.give('C4')) ui.refresh();
          ui.caption('A Belcourt key card, tucked inside his sock. Room 1114. Couriers hide what matters.');
        },
      },
      { ...spot('cu_bag', 'wallet', { x: 300, y: 300, w: 260, h: 180 }), kind: 'look', label: 'Wallet',
        do: (g, ui) => ui.caption('Wallet. Forty dollars and a photo of two kids in Little League uniforms. Nobody robbed him for cash.') },
      { ...spot('cu_bag', 'receipt', { x: 290, y: 600, w: 250, h: 150 }), kind: 'look', label: 'Receipt',
        do: (g, ui) => ui.caption('"Valentin & Co. Delivery 9:00 PM. Sign on receipt." He was on a job for the jeweler on Rodeo.') },
    ],
  },

  log: {
    title: 'Security log',
    art: () => closeupArt('log'),
    text: (g) => (g.has('C3') ? g.case.clues.C3.desc : "Pruitt's daily log. Neat handwriting. Too neat."),
    hotspots: [
      {
        ...spot('cu_log', 'entries', { x: 290, y: 100, w: 1020, h: 720 }), kind: 'look', label: 'Read the entries',
        do: (g, ui) => {
          g.give('C3');
          ui.caption('9:05 to 9:35 PM: "Cameras offline, scheduled maintenance." Signed Pruitt. There\'s nothing on the maintenance calendar. And at 9:40, a body.');
        },
      },
    ],
  },

  glass: {
    title: 'Champagne glass',
    art: () => closeupArt('glass'),
    text: 'One glass. Not two. She drank alone.',
    hotspots: [
      {
        ...spot('cu_glass', 'lipstick', { x: 560, y: 100, w: 480, h: 600 }), kind: 'look', label: 'Lipstick',
        do: (g, ui) => {
          g.give('G1');
          ui.caption("Lipstick on the rim. Deep plum-red. I know that color. I just can't prove it. {peaches} could.");
        },
      },
    ],
  },

  envelope: {
    title: 'Concierge desk drawer',
    art: () => closeupArt('envelope'),
    text: 'Nico left in such a hurry he forgot his drawer.',
    hotspots: [
      {
        ...spot('cu_envelope', 'envelope', { x: 400, y: 150, w: 1000, h: 650 }), kind: 'look', label: 'Envelope',
        do: (g, ui) => {
          g.give('C9');
          ui.caption('A cash envelope, a few hundreds left, and a Club Mirage matchbook. Somebody paid Nico. Somebody from Club Mirage.');
        },
      },
    ],
  },

  rent: {
    title: 'Final notice',
    art: () => closeupArt('rent'),
    text: '$600 by day 7. {peaches} drew a little skull in the corner. Helpful.',
  },

  photo: {
    title: "{sunny}'s photo",
    art: () => closeupArt('photo'),
    text: 'Rodeo Drive, two nights ago. White hat, that walk. I\'d know her anywhere. {angela}.',
  },
};
