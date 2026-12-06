// Pier 9: the user's painting of the Lucky Static at the dock (assets/scenes/pier/boat.webp).
// Replaces the old Blender render; hotspots are hand-placed on the painting.
export default {
  "layers": {
    "any": {
      "back": "assets/scenes/pier/boat.webp"
    }
  },
  "props": {},
  "hotspots": {
    "boat":     { "x": 30,   "y": 330, "w": 1540, "h": 300 },
    "cabin":    { "x": 715,  "y": 200, "w": 730,  "h": 200 },
    "tv":       { "x": 1030, "y": 265, "w": 280,  "h": 110 },
    "porthole": { "x": 952,  "y": 272, "w": 82,   "h": 80 },
    "cockpit":  { "x": 705,  "y": 255, "w": 240,  "h": 115 },
    "dock":     { "x": 0,    "y": 655, "w": 1600, "h": 245 },
    "sign":     { "x": 1238, "y": 505, "w": 80,   "h": 150 }
  },
  "marks": {}
};
