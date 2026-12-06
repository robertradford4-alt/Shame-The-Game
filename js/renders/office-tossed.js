// The office after Mendoza's men took Peaches (Chapter 4): the user's paintings of the Blender office,
// same camera, so it keeps the office's hotspots; only her knocked-over chair moved.
import OFFICE from './office.js';

export default {
  layers: {
    night: { back: 'assets/scenes/office/tossed-night.webp' },
    day: { back: 'assets/scenes/office/tossed-day.webp' },
  },
  hotspots: { ...OFFICE.hotspots, chair: { x: 1100, y: 530, w: 410, h: 240 } },
  marks: {},
};
