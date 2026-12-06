// The Bell house (Chapter 5). Drawn stand-in (assets/scenes/bell/*.svg) until the painted scene arrives.
export default {
  layers: { day: { back: 'assets/scenes/bell/day.svg' }, night: { back: 'assets/scenes/bell/night.svg' } },
  hotspots: {
    diane: { x: 890, y: 400, w: 190, h: 430 },
    photo: { x: 1150, y: 170, w: 200, h: 150 },
    legos: { x: 560, y: 740, w: 360, h: 140 },
    tests: { x: 1140, y: 620, w: 240, h: 70 },
    window: { x: 110, y: 160, w: 350, h: 350 },
    door: { x: 470, y: 180, w: 160, h: 460 },
  },
  marks: { diane: { x: 985, y: 830, height: 420 } },
};
