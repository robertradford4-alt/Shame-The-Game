// @ts-check
// Every name players see lives here, so the game can be renamed in minutes.
// In dialogue and clue text, write {shame}, {peaches}, {angela}, {sunny}, {wayman}, {mendoza}.
export const CONFIG = {
  title: 'Shame',
  subtitle: 'Beverly Hills Heat',
  firm: 'Shame Investigations',
  city: 'Beverly Hills',
  names: {
    shame: 'Shame',
    shameFull: 'Andre Shame',
    peaches: 'Peaches',
    angela: 'Angela',
    sunny: 'Sunny',
    wayman: 'Wayman',
    mendoza: 'Mendoza',
  },
  economy: {
    startMoney: 140,
    rent: 600,
    rentDay: 7,
    casePay: 2000,
  },
  heatMax: 10,
  theoryFailsAllowed: 2,
  times: ['Morning', 'Afternoon', 'Evening', 'Night'],
};
