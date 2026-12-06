// @ts-check
// Chapter 5 sound. Placeholders from earlier chapters until the Chapter 5 tracks arrive
// (the-twelfth-stone for the Bell house, lights-on for the ballfield; see story/Chapter-5-Sound-and-Art-List.md).

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'office-investigation', day: 'pelican-grill', night: 'pelican-grill' },
    bell: { music: 'angela-theme', day: 'room-1114-day', night: 'room-1114-night' },
    valentin: { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    laundromat: { music: 'the-hideout', day: 'laundromat', night: 'laundromat' },
    field: { music: 'the-exchange', day: 'alley-night', night: 'alley-night' },
  },
  cutscenes: {
    opening: 'office-investigation',
    visit: 'mendoza-theme',
    field: 'the-exchange',
    closing: 'happy-ending',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
    lose_sold: 'mendoza-theme',
    lose_escaped: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
