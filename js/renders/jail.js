// Men's Central Jail, the visiting room, booth 6 (Chapter 7). Painted.
// The front layer is our side of the glass (the frame and the counter), so Mendoza sits behind it.
export default {
  layers: { any: { back: 'assets/scenes/jail/day.webp', front: 'assets/scenes/jail/front.webp' } },
  hotspots: {
    mendoza: { x: 640, y: 300, w: 320, h: 380 },
    phone: { x: 1355, y: 295, w: 120, h: 320 },
    clock: { x: 1325, y: 65, w: 190, h: 190 },
    sign: { x: 605, y: 80, w: 390, h: 130 },
    window: { x: 80, y: 40, w: 220, h: 450 },
    exit: { x: 0, y: 720, w: 1600, h: 180 },
  },
  marks: { mendozaSeated: { x: 800, y: 720, height: 470 } },
};
