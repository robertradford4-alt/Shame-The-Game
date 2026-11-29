// @ts-check
// Chapter 2 close-ups. Click inside them to find clues.
import { closeupArt } from '../art/rendered.js';
import { fileArt, tijuanaArt, napkinArt, keyArt } from '../art/case2art.js';

export const CLOSEUPS = {
  photo: {
    title: "{angela}'s photo",
    art: () => closeupArt('photo'),
    text: "Two weeks since the Belcourt. No sign of {angela}. Her smile's a ghost. I keep this photo the way some guys keep a lucky coin. It hasn't been lucky.",
  },

  file: {
    title: 'Beach house forensics',
    art: () => fileArt(),
    text: (g) => g.case.clues.F1.desc,
    hotspots: [
      {
        x: 420, y: 140, w: 820, h: 690, kind: 'look', label: 'Read the report',
        do: (g, ui) => {
          g.give('F1');
          ui.caption("No forced entry. Safe opened by somebody who knew the combination. Cash left in the kitchen drawer. Robbers take cash. Searchers don't care about it.");
        },
      },
    ],
  },

  tijuana: {
    title: 'Photo from Tijuana',
    art: () => tijuanaArt(),
    text: "Dark hair, sunglasses, that jacket. Stepping out of a cantina like she owns it. {angela}. Alive.",
    hotspots: [
      {
        x: 900, y: 240, w: 300, h: 540, kind: 'look', label: 'The woman',
        do: (g, ui) => {
          g.give('P1');
          ui.caption("It's her. Nobody else walks like that. She's not on vacation. Nobody goes to Cantina El Faro on vacation.");
        },
      },
      {
        x: 520, y: 240, w: 380, h: 120, kind: 'look', label: 'Cantina sign',
        do: (g, ui) => ui.caption('Cantina El Faro. "The Lighthouse." Avenida Revolución, three days ago.'),
      },
    ],
  },

  key: {
    title: 'Washing machine number three',
    art: () => keyArt(),
    text: (g) => (g.has('W1') ? g.case.clues.W1.desc : "Machine number three. Still on spin. Something rattles in the drum that is not laundry."),
    hotspots: [
      {
        x: 280, y: 300, w: 820, h: 330, kind: 'look', label: 'Key',
        do: (g, ui) => {
          if (g.give('W1')) ui.refresh();
          ui.caption('A house key, taped inside the drum. The tag says "Malibu, 2214 Pelican." That\'s the beach house. {wayman} had a key to the place {mendoza} tore apart.');
        },
      },
    ],
  },

  napkin: {
    title: "{wayman}'s conspiracy wall",
    art: () => napkinArt(),
    text: (g) => (g.has('W2') ? g.case.clues.W2.desc : 'Pinned under a clipping about satellites: a cocktail napkin.'),
    hotspots: [
      {
        x: 480, y: 160, w: 660, h: 620, kind: 'look', label: 'Napkin',
        do: (g, ui) => {
          g.give('W2');
          ui.caption('"R. Thurs, 10pm. Bring the money first." A napkin from Peaches. {wayman} was meeting somebody named R. At the bar Miller told me about.');
        },
      },
    ],
  },
};
