// @ts-check
// Chapter 5 sound. The Bell house and the ballfield have their own music and room sound; the finale's
// build and hit are one-shot stingers cued by the field cutscene. The other rooms reuse earlier chapters.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'the-pelican-grill', day: 'pelican-grill', night: 'pelican-grill' },
    bell: { music: 'the-twelfth-stone', day: 'bell-house-day', night: 'bell-house-night' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    laundromat: { music: 'the-castle', day: 'laundromat', night: 'laundromat' },
    field: { music: 'the-twelfth-stone', day: 'ballfield-night', night: 'ballfield-night' },
  },
  cutscenes: {
    opening: 'office-investigation',
    visit: 'mendoza-theme',
    stone: 'office-investigation',
    closing: 'the-twelfth-stone',
    lose_burned: 'case-closed-wrong',
    lose_deadline: 'case-closed-wrong',
    lose_sold: 'case-closed-wrong',
    lose_escaped: 'case-closed-wrong',
  },
  heatMusicAt: 6,
};
