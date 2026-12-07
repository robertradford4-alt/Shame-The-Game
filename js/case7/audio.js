// @ts-check
// Chapter 7 sound. No new tracks yet: every room reuses an earlier chapter's music and room sound
// (story/Chapter-7-Script.md lists what a painted-and-scored pass would add).

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    grill: { music: 'office-investigation', day: 'pelican-grill', night: 'pelican-grill' },
    jail: { music: 'interrogation', day: 'security-office', night: 'security-office' },
    bell: { music: 'the-twelfth-stone', day: 'bell-house-day', night: 'bell-house-night' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    laundromat: { music: 'the-hideout', day: 'laundromat', night: 'laundromat' },
    lobby: { music: 'belcourt', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    roof: { music: 'mendoza-theme', day: 'valet-stand-night', night: 'valet-stand-night' },
  },
  cutscenes: {
    opening: 'mendoza-theme',
    roof: 'the-exchange',
    reveal: 'the-exchange',
    closing: 'happy-ending',
    lose_deadline: 'mendoza-theme',
    lose_money: 'mendoza-theme',
    lose_walked: 'mendoza-theme',
    lose_burned: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
