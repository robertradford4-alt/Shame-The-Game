// @ts-check
// Chapter 2 sound. The grill and the bar borrow Case 1 cues until their own music and ambience arrive:
// drop pelican-grill / peaches-bar files into assets/audio/<music|ambience>/ and rename them here.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill:  { music: 'office-investigation', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    wayman: { music: 'waymans-spot', day: 'waymans-spot-night', night: 'waymans-spot-night' },
    peaches: { music: 'waymans-spot', day: 'belcourt-lobby-night', night: 'belcourt-lobby-night' },
  },
  cutscenes: {
    opening: 'angela-theme',
    closing: 'mendoza-theme',
    lose_burned: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
