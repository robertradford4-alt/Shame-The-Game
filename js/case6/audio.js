// @ts-check
// Chapter 6 sound. Stand-ins from earlier chapters until Cartagena's own music and room sound arrive
// (story/Chapter-6-Sound-and-Art-List.md lists what's wanted).

export const AUDIO = {
  scenes: {
    hotel: { music: 'angela-theme', day: 'room-1114-day', night: 'room-1114-night' },
    casa: { music: 'angela-theme', day: 'service-stairs', night: 'service-stairs' },
    plaza: { music: 'cantina-el-faro', day: 'valet-stand-day', night: 'cantina-night' },
    docks: { music: 'cantina-el-faro', day: 'pier-9-night', night: 'pier-9-night' },
    police: { music: 'interrogation', day: 'security-office', night: 'security-office' },
    walls: { music: 'the-exchange', day: 'pier-9-night', night: 'pier-9-night' },
  },
  cutscenes: {
    opening: 'angela-theme',
    wall: 'the-exchange',
    reveal: 'the-exchange',
    closing: 'happy-ending',
    lose_burned: 'mendoza-theme',
    lose_deadline: 'mendoza-theme',
    lose_home: 'mendoza-theme',
    lose_taken: 'mendoza-theme',
  },
  heatMusicAt: 6,
};
