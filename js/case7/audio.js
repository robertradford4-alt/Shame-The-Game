// @ts-check
// Chapter 7 sound. New: the Voss theme on the roof, closing credits on the last panel, booth-six (jail),
// the-pelican-grill and the-castle (laundromat) room music, jail and roof
// room sound. Everything else reuses earlier chapters' music and room sound.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    grill: { music: 'the-pelican-grill', day: 'pelican-grill', night: 'pelican-grill' },
    jail: { music: 'booth-six', day: 'jail-visiting', night: 'jail-visiting' },
    bell: { music: 'the-twelfth-stone', day: 'bell-house-day', night: 'bell-house-night' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    laundromat: { music: 'the-castle', day: 'laundromat', night: 'laundromat' },
    lobby: { music: 'belcourt', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    roof: { music: 'voss-theme', day: 'roof-night', night: 'roof-night' },
  },
  cutscenes: {
    opening: 'the-offer',
    roof: 'voss-theme',
    reveal: 'one-sentence-too-many',
    closing: 'happy-ending',
    lose_deadline: 'case-closed-wrong',
    lose_money: 'case-closed-wrong',
    lose_walked: 'case-closed-wrong',
    lose_burned: 'case-closed-wrong',
  },
  heatMusicAt: 6,
};
