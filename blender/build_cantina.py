"""Cantina El Faro, a room upstairs (Chapter 3 finale). Night only. Stucco, a dying ceiling fan, an iron bed,
the cantina's neon through the window, and a small table in front with a velvet pouch on it. Angela by the window.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_cantina.py -- [--preview]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("cantina", seed=12)
M = b.M
P = b.principled

M.update({
    "stucco": b.grime("Stucco", (0.42, 0.22, 0.12), (0.2, 0.1, 0.06), scale=3, rough=0.9),
    "stucco2": b.grime("StuccoLow", (0.22, 0.32, 0.3), (0.1, 0.14, 0.13), scale=3, rough=0.8),
    "tile": b.checker("Tile", (0.35, 0.12, 0.06), (0.25, 0.08, 0.04), scale=2.0, rough=0.35, veins=False),
    "ceiling": b.grime("Ceiling", (0.35, 0.3, 0.25), (0.15, 0.12, 0.1), scale=3),
    "wood": b.wood("OldWood", (0.12, 0.06, 0.03), (0.26, 0.14, 0.07), stretch=12, rough=0.55),
    "iron": P("Iron", (0.03, 0.03, 0.03), rough=0.45, metal=0.7),
    "sheet": P("Sheets", (0.75, 0.7, 0.6), rough=0.9),
    "blanket": P("Blanket", (0.45, 0.08, 0.06), rough=0.9),
    "velvet": P("Velvet", (0.18, 0.02, 0.12), rough=0.85),
    "neonPink": P("NeonPink", (1, 0.3, 0.6), emit=(1.0, 0.25, 0.55), strength=14.0),
    "neonGreen": P("NeonGreen", (0.3, 1, 0.5), emit=(0.25, 1.0, 0.45), strength=10.0),
    "night": P("NightOut", (0.02, 0.03, 0.06), emit=(0.03, 0.04, 0.09), strength=1.0),
    "bulb": P("Bulb", (1, 1, 1), emit=(1.0, 0.75, 0.45), strength=12.0),
    "shade": P("Shade", (0.7, 0.5, 0.25), rough=0.6, transmission=0.2),
    "mirror": P("OldMirror", (0.5, 0.5, 0.48), rough=0.15, metal=1.0),
    "basin": P("Basin", (0.8, 0.8, 0.76), rough=0.2),
    "shutter": b.wood("Shutter", (0.06, 0.15, 0.13), (0.1, 0.25, 0.22), stretch=8, rough=0.6),
    "tequila": P("Tequila", (0.8, 0.65, 0.3), rough=0.05, alpha=0.7),
})

H = 2.8
BACK = 2.3
LX, RX = -2.6, 2.6

# ------------------------------------------------------------------ shell
b.box("Floor", (0, 0, -0.05), (7, 7, 0.1), M["tile"])
b.box("Ceiling", (0, 0, H + 0.05), (7, 7, 0.1), M["ceiling"])
WX, WW, WZ, WH = 0.7, 1.2, 1.55, 1.3          # the window
b.box("BackWallL", ((LX + WX - WW / 2) / 2, BACK + 0.1, H / 2), (WX - WW / 2 - LX, 0.2, H), M["stucco"])
b.box("BackWallR", ((WX + WW / 2 + RX) / 2, BACK + 0.1, H / 2), (RX - WX - WW / 2, 0.2, H), M["stucco"])
b.box("BackWallLow", (WX, BACK + 0.1, (WZ - WH / 2) / 2), (WW, 0.2, WZ - WH / 2), M["stucco"])
b.box("BackWallHigh", (WX, BACK + 0.1, (WZ + WH / 2 + H) / 2), (WW, 0.2, H - WZ - WH / 2), M["stucco"])
b.box("Wainscot", (0, BACK - 0.005, 0.45), (5.2, 0.02, 0.9), M["stucco2"])
b.box("WallL", (LX - 0.1, 0, H / 2), (0.2, 7, H), M["stucco"])
b.box("WallLLow", (LX + 0.005, 0, 0.45), (0.02, 7, 0.9), M["stucco2"])
b.box("WallR", (RX + 0.1, 0, H / 2), (0.2, 7, H), M["stucco"])
b.box("WallRLow", (RX - 0.005, 0, 0.45), (0.02, 7, 0.9), M["stucco2"])

# window: open shutters, the night outside and the cantina's neon "EL FARO" with a little lighthouse
b.box("Night", (WX, BACK + 2.5, WZ), (6, 0.1, 4), M["night"], hotspot="window")
b.text("NeonFaro", "EL FARO", (WX - 0.05, BACK + 1.2, WZ - 0.25), 0.3, M["neonPink"], hotspot="window")
b.poly_curve("NeonLighthouse", [(WX + 0.75, BACK + 1.2, WZ - 0.35), (WX + 0.85, BACK + 1.2, WZ + 0.2), (WX + 0.95, BACK + 1.2, WZ - 0.35)], M["neonGreen"], radius=0.015, hotspot="window")
b.box("WindowSill", (WX, BACK - 0.05, WZ - WH / 2 - 0.03), (WW + 0.2, 0.25, 0.06), M["wood"])
for k, s in enumerate((-1, 1)):
    b.box(f"Shutter{k}", (WX + s * (WW / 2 + 0.28), BACK - 0.25, WZ), (0.04, 0.55, WH), M["shutter"], rot=(0, 0, math.radians(s * 30)))

# door on the left wall
DX = -0.75
b.box("Door", (DX, BACK - 0.02, 1.02), (0.85, 0.06, 2.05), M["wood"], hotspot="door", bevel=0.01)
b.cyl("DoorKnob", (DX + 0.3, BACK - 0.08, 1.0), 0.03, 0.05, M["brass"], rot=(math.radians(90), 0, 0), hotspot="door")
b.box("DoorFrame", (DX, BACK - 0.03, 2.08), (1.0, 0.08, 0.08), M["wood"])

# iron bed on the right, washbasin and mirror on the left
b.box("Mattress", (1.75, 0.6, 0.48), (1.3, 2.0, 0.22), M["sheet"], hotspot="bed")
b.box("Blanket", (1.75, 0.35, 0.6), (1.32, 1.4, 0.04), M["blanket"], hotspot="bed")
b.box("Pillow", (1.75, 1.4, 0.65), (0.9, 0.35, 0.14), M["sheet"], bevel=0.05, hotspot="bed")
b.box("BedFrame", (1.75, 0.6, 0.3), (1.36, 2.05, 0.14), M["iron"])
for k, x in enumerate((1.1, 2.4)):
    b.cyl(f"BedPost{k}", (x, 1.62, 0.55), 0.025, 1.1, M["iron"])
b.cyl("Headrail", (1.75, 1.62, 1.08), 0.02, 1.3, M["iron"], rot=(0, math.radians(90), 0))
for k in range(5):
    b.cyl(f"Headbar{k}", (1.25 + k * 0.25, 1.62, 0.78), 0.01, 0.6, M["iron"])
b.box("Washstand", (LX + 0.35, 0.6, 0.42), (0.5, 0.6, 0.84), M["wood"])
b.cyl("Basin", (LX + 0.35, 0.6, 0.9), 0.2, 0.1, M["basin"], r2=0.14)
b.box("WallMirror", (LX + 0.02, 0.6, 1.55), (0.02, 0.5, 0.65), M["mirror"], hotspot="mirror")
b.box("MirrorFrame", (LX + 0.01, 0.6, 1.55), (0.02, 0.58, 0.73), M["wood"])

# ceiling fan and a bare bulb
b.cyl("FanRod", (0, 0.4, H - 0.2), 0.015, 0.4, M["iron"])
b.cyl("FanHub", (0, 0.4, H - 0.42), 0.1, 0.12, M["iron"], hotspot="fan")
for k in range(4):
    a = math.radians(k * 90 + 20)
    b.box(f"FanBlade{k}", (0.42 * math.cos(a), 0.4 + 0.42 * math.sin(a), H - 0.44), (0.7, 0.14, 0.012), M["wood"], rot=(0, 0, a), hotspot="fan")
b.cyl("Lampshade", (-1.95, 1.8, 1.25), 0.18, 0.25, M["shade"], r2=0.1)
b.sphere("LampBulb", (-1.95, 1.8, 1.2), 0.04, M["bulb"])
b.box("Nightstand", (-1.95, 1.8, 0.5), (0.45, 0.4, 1.0), M["wood"])

b.mark("angela", (WX - 0.15, BACK - 0.55, 0.0), 1.72)

# ------------------------------------------------------------------ table in front: the pouch, a glass, a bottle (front layer)
TX, TY = -0.5, -0.9
b.cyl("TableTop", (TX, TY, 0.74), 0.5, 0.04, M["wood"], coll="front", hotspot="table")
b.cyl("TableLeg", (TX, TY, 0.37), 0.05, 0.72, M["iron"], coll="front")
b.sphere("Pouch", (TX + 0.12, TY - 0.08, 0.8), 0.07, M["velvet"], scale=(1.1, 1, 0.75), coll="front", hotspot="pouch")
b.cyl("PouchTie", (TX + 0.12, TY - 0.08, 0.85), 0.02, 0.04, M["velvet"], coll="front", hotspot="pouch")
b.cyl("Shot", (TX - 0.2, TY + 0.05, 0.79), 0.03, 0.07, M["glass"], coll="front")
b.cyl("ShotFill", (TX - 0.2, TY + 0.05, 0.775), 0.026, 0.035, M["tequila"], coll="front")
b.cyl("Bottle", (TX - 0.05, TY + 0.2, 0.9), 0.05, 0.28, M["tequila"], coll="front")

# ------------------------------------------------------------------ camera + light
b.camera((0.0, -2.9, 1.45), (84, 0, 0), lens=22)
b.light("N_Neon", "AREA", (WX, BACK + 0.6, WZ), 90, (1.0, 0.3, 0.55), "night", size=1.2, rot=(math.radians(90), 0, 0))
b.light("N_Lamp", "POINT", (-1.95, 1.8, 1.25), 45, (1.0, 0.72, 0.42), "night", radius=0.08)
b.light("N_Ceiling", "POINT", (0, 0.4, H - 0.6), 35, (1.0, 0.75, 0.5), "night", radius=0.1)
b.light("N_AngelaSpot", "SPOT", (WX - 0.8, -0.8, 2.6), 70, (1.0, 0.7, 0.55), "night", spot=math.radians(45), target=(WX - 0.15, BACK - 0.55, 1.2))
b.light("N_Fill", "AREA", (0, -3.4, 1.8), 18, (0.65, 0.6, 0.7), "night", size=2.5, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0.0, 0.0, 0.0), 0.0)

b.render([{"name": "any", "day": False}])
