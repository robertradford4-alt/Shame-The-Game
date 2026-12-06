// @ts-check
// Chapter 3 sound. Peaches keeps its piano and crowd; the office keeps Case 1's cues.
// New for this chapter: club-mirage, pier-9, cantina-el-faro, i-love-la (the drive south) and the-escape (the closing),
// plus room sound for the alley, the club's back door, the cantina and the Pelican Grill. One-shot effects are in
// assets/audio/sfx/ and fire from cutscene panels (sounds: { line: 'name' }) and hotspots (sfx.play).

export const AUDIO = {
  scenes: {
    office: { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    grill: { music: 'office-investigation', day: 'pelican-grill', night: 'pelican-grill' },
    peaches: { music: 'peaches-piano', day: 'peaches-bar', night: 'peaches-bar' },
    alley: { music: 'waymans-spot', day: 'alley-night', night: 'alley-night' },
    mirage: { music: 'club-mirage', day: 'club-mirage-back', night: 'club-mirage-back' },
    pier: { music: 'pier-9', day: 'waymans-spot-night', night: 'waymans-spot-night' },
    cantina: { music: 'cantina-el-faro', day: 'cantina-night', night: 'cantina-night' },
  },
  cutscenes: {
    opening: 'mendoza-theme',
    border: 'i-love-la',
    closing: 'the-escape',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
