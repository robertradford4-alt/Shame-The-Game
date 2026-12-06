// @ts-check
// Chapter 3 sound. Peaches keeps its piano and crowd; the new places borrow Case 1 cues until they get their own:
// drop files into assets/audio/<music|ambience>/ and rename them here.

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'office-investigation', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    alley: { music: 'waymans-spot', day: 'service-stairs', night: 'service-stairs' },
    mirage: { music: 'mendoza-theme', day: 'valet-stand-night', night: 'valet-stand-night' },
    pier: { music: 'waymans-spot', day: 'valet-stand-night', night: 'valet-stand-night' },
    cantina: { music: 'angela-theme', day: 'room-1114-night', night: 'room-1114-night' },
  },
  cutscenes: {
    opening: 'mendoza-theme',
    border: 'angela-theme',
    closing: 'mendoza-theme',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
