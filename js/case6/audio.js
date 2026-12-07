// @ts-check
// Chapter 6 sound. Cartagena has its own music and room sound. The finale's "Thirteen Pelicans" and
// Voss's phone sting are one-shot stingers cued by the wall and closing cutscenes.

export const AUDIO = {
  scenes: {
    hotel: { music: 'angela-theme', day: 'hotel-room-day', night: 'hotel-room-night' },
    casa: { music: 'the-walled-city', day: 'casa-marisol', night: 'casa-marisol' },
    plaza: { music: 'the-walled-city', day: 'plaza-day', night: 'plaza-evening' },
    docks: { music: 'the-walled-city', day: 'docks', night: 'docks' },
    police: { music: 'ortega', day: 'police-hq', night: 'police-hq' },
    // at midnight the wall goes quiet: "Thirteen Pelicans" plays once over the sea
    walls: { music: (g) => (g.flag('finale') ? null : 'the-walled-city'), day: 'walls-night', night: 'walls-night' },
  },
  cutscenes: {
    opening: 'angela-theme',
    closing: 'happy-ending',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
    lose_home: 'mendoza-theme',
    lose_taken: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
