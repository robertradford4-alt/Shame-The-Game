// @ts-check
// Chapter 4 sound. Every room reuses music and room sound from Chapters 1 to 3 until it gets its own
// (see the build notes in story/Chapter-4-Script.md): drop files into assets/audio/ and rename them here.

export const AUDIO = {
  scenes: {
    hideout: { music: 'waymans-spot', day: 'waymans-spot-night', night: 'waymans-spot-night' },
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'office-investigation', day: 'pelican-grill', night: 'pelican-grill' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    pier: { music: 'pier-9', day: 'pier-9-night', night: 'pier-9-night' },
    exchange: { music: 'mendoza-theme', day: 'valentin-and-co-night', night: 'valentin-and-co-night' },
  },
  cutscenes: {
    opening: 'the-escape',
    rodeo: 'mendoza-theme',
    closing: 'angela-theme',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
