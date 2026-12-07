// @ts-check
// Case 1 sound: which music and room ambience play where. Names are files in assets/audio/<music|ambience>/ without .ogg.
// Day ambience plays Morning and Afternoon, night ambience Evening and Night (matching the day/night renders).

export const AUDIO = {
  scenes: {
    office:    { music: 'office-investigation', day: 'office-day', night: 'office-night' },
    lobby:     { music: 'belcourt', day: 'belcourt-lobby-day', night: 'belcourt-lobby-night' },
    valet:     { music: 'belcourt', day: 'valet-stand-day', night: 'valet-stand-night' },
    stairwell: { music: 'the-stairwell', day: 'service-stairs', night: 'service-stairs' },
    security:  { music: 'security-office', day: 'security-office', night: 'security-office' },
    room1114:  { music: 'office-investigation', day: 'room-1114-day', night: 'room-1114-night' },
    showroom:  { music: 'valentin-and-co', day: 'valentin-and-co-day', night: 'valentin-and-co-night' },
    wayman:    { music: 'waymans-spot', day: 'waymans-spot-night', night: 'waymans-spot-night' },
  },
  /** Music while a cutscene plays (panels can switch it with `music`). Leave a cutscene out to keep the room's music. */
  cutscenes: {
    opening: 'main-title',
    closing: 'angela-theme',
    lose_burned: 'case-closed-wrong',
    lose_evicted: 'case-closed-wrong',
    lose_pulled: 'case-closed-wrong',
  },
  /** Heat at or above this swaps the room's music for the danger cue. */
  heatMusicAt: 6,
};
