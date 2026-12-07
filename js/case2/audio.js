// @ts-check
// Chapter 2 sound. Peaches has its own bar pianist and crowd (from the user's bar recordings).
// The grill has its own music (the-pelican-grill) and borrows the Belcourt lobby's room sound.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'the-pelican-grill', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    wayman: { music: 'waymans-spot', day: 'waymans-spot-night', night: 'waymans-spot-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
  },
  cutscenes: {
    opening: 'angela-theme',
    closing: 'mendoza-theme',
    lose_burned: 'case-closed-wrong',
  },
  heatMusicAt: 6,
};
