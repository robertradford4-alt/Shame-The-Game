// Men's Central Jail, the visiting room (Chapter 7). Drawn stand-in until the painted scene arrives.
// The front layer is our side of the glass, so Mendoza sits behind it.
export default {
  layers: { any: { back: 'assets/scenes/jail/day.svg', front: 'assets/scenes/jail/front.svg' } },
  hotspots: {
    mendoza: { x: 640, y: 260, w: 320, h: 380 },
    phone: { x: 1120, y: 410, w: 95, h: 190 },
    clock: { x: 700, y: 60, w: 200, h: 200 },
    sign: { x: 150, y: 140, w: 260, h: 150 },
    exit: { x: 0, y: 120, w: 300, h: 520 },
  },
  marks: { mendozaSeated: { x: 800, y: 720, height: 470 } },
};
