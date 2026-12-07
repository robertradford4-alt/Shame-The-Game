// @ts-check
// Chapter 4 sound. The hideout, the exchange and the closing have their own music; the laundromat and the
// jeweler after hours have their own room sound. The other rooms reuse earlier chapters.

export const AUDIO = {
  scenes: {
    hideout: { music: 'the-hideout', day: 'laundromat', night: 'laundromat' },
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'the-pelican-grill', day: 'pelican-grill', night: 'pelican-grill' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    pier: { music: 'pier-9', day: 'pier-9-night', night: 'pier-9-night' },
    exchange: { music: 'the-exchange', day: 'jeweler-night', night: 'jeweler-night' },
  },
  cutscenes: {
    opening: 'the-escape',
    rodeo: 'mendoza-theme',
    closing: 'happy-ending',
    lose_burned: 'case-closed-wrong',
    lose_deadline: 'case-closed-wrong',
  },
  heatMusicAt: 6,
};
