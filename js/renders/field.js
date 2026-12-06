// The Roxbury Little League field at night (Chapter 5 finale). Drawn stand-in (assets/scenes/field/*.svg):
// `night` is lights off, `lit` is after Shame throws the breaker.
export default {
  layers: { night: { back: 'assets/scenes/field/dark.svg' }, lit: { back: 'assets/scenes/field/lit.svg' } },
  hotspots: {
    towers: { x: 1080, y: 50, w: 460, h: 140 },
    bleachers: { x: 1100, y: 510, w: 490, h: 200 },
    locker: { x: 560, y: 470, w: 80, h: 150 },
  },
  marks: {},
};
