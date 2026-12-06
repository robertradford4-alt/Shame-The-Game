// @ts-check
// Chapter 2 sound. Peaches has its own bar pianist and crowd (from the user's bar recordings).
// The grill still borrows Case 1 cues: drop pelican-grill files into assets/audio/<music|ambience>/ and rename them here.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill:  { music: 'office-investigation', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    wayman: { music: 'waymans-spot', day: 'waymans-spot-night', night: 'waymans-spot-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
  },
  cutscenes: {
    opening: 'angela-theme',
    closing: 'mendoza-theme',
    lose_burned: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
