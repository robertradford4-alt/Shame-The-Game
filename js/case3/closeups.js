// @ts-check
// Chapter 3 close-ups. Click inside them to find clues.
import { mirrorArt } from '../art/closeups.js';
import { matchbookArt, ledgerArt, noteArt, ticketArt } from '../art/case3art.js';
import { CONFIG } from '../config.js';

const firstName = () => CONFIG.names.shameFull.split(' ')[0];

export const CLOSEUPS = {
  matchbook: {
    title: 'In the puddle',
    art: () => matchbookArt(),
    text: (g) => (g.has('C_match') ? g.case.clues.C_match.desc : 'Something pink and soggy in the puddle, right where Ricky slipped.'),
    hotspots: [
      {
        x: 420, y: 280, w: 800, h: 360, kind: 'look', label: 'Matchbook',
        do: (g, ui) => {
          g.give('C_match');
          ui.caption('Club Mirage. Inside, in pencil: "Bay 9." Ricky wrote down something he was scared to forget.');
        },
      },
    ],
  },

  mirror: {
    title: 'Polaroid of the mirror',
    art: () => mirrorArt(firstName()),
    text: "The Polaroid I took in Room 1114. Sable Rouge on a mirror. A phone number. Two weeks I've carried it around like a bad habit. I never called it.",
    hotspots: [
      {
        x: 560, y: 320, w: 480, h: 120, kind: 'use', label: 'Call the number',
        do: (g, ui) => {
          if (!g.has('S_silk')) return ui.caption("Not yet. If I call her, I need something to say.");
          if (g.has('C_faro')) return ui.caption('Servicios Faro. I left my message. Now the guest calls me. Or she doesn\'t.');
          ui.close();
          g.talk('service');
        },
      },
    ],
  },

  ledger: {
    title: 'Delivery ledger',
    art: () => ledgerArt(),
    text: (g) => (g.has('C_pickup') ? g.case.clues.C_pickup.desc : "A clipboard of deliveries. Linens, limes, napkins. {mendoza}'s club runs on a lot of napkins."),
    hotspots: [
      {
        x: 490, y: 440, w: 680, h: 80, kind: 'look', label: 'Friday',
        do: (g, ui) => {
          g.give('C_pickup');
          ui.caption('"Fri. Boat pickup, Pier 9, slip 9, midnight. S." Silk. They already know about the boat.');
        },
      },
    ],
  },

  note: {
    title: 'The porthole',
    art: () => noteArt(),
    text: (g) => (g.has('C_note') ? g.case.clues.C_note.desc : 'A folded note stuck inside the porthole glass, facing out. Meant to be found.'),
    hotspots: [
      {
        x: 560, y: 260, w: 480, h: 380, kind: 'look', label: 'Note',
        do: (g, ui) => {
          g.give('C_note');
          ui.caption('"Fleur. I\'m sorry. I\'ll bring them to you. Faro, Sunday." He ran to her. Eleven diamonds and a guilty conscience.');
        },
      },
    ],
  },

  ticket: {
    title: 'Cockpit bench',
    art: () => ticketArt(),
    text: (g) => (g.has('C_ticket') ? g.case.clues.C_ticket.desc : 'A ticket stub on the cushion. Somebody left in a hurry and still kept the receipt. That\'s {wayman}.'),
    hotspots: [
      {
        x: 430, y: 280, w: 760, h: 360, kind: 'look', label: 'Bus ticket',
        do: (g, ui) => {
          g.give('C_ticket');
          ui.caption('San Diego to the San Ysidro crossing. One way. He took the bus to the border.');
        },
      },
    ],
  },
};
