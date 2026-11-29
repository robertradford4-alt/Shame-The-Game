"""Outside the Hotel Belcourt: facade, canopy, valet podium, a parked car.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_valet.py -- [--preview]
"""
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("valet", seed=11)
M = b.M
P = b.principled
M.update({
    "stone": b.grime("FacadeStone", (0.62, 0.55, 0.42), (0.45, 0.39, 0.29), scale=3.0, rough=0.75),
    "stoneDark": b.grime("PlinthStone", (0.3, 0.26, 0.2), (0.18, 0.15, 0.11), scale=4.0, rough=0.7),
    "winLit": P("WindowLit", (0.03, 0.035, 0.045), rough=0.08, emit=(1.0, 0.72, 0.4), strength=3.0),
    "winDark": P("WindowDark", (0.02, 0.025, 0.035), rough=0.06, metal=0.3),
    "canopy": P("CanopyCloth", (0.28, 0.02, 0.025), rough=0.8),
    "bulb": P("Bulb", (1, 0.9, 0.7), emit=(1.0, 0.8, 0.5), strength=6.0),
    "lobbyGlow": P("LobbyGlow", (0, 0, 0), emit=(1.0, 0.72, 0.42), strength=3.0),
    "asphalt": P("WetAsphalt", (0.025, 0.025, 0.03), rough=0.18),
    "sidewalk": b.grime("Sidewalk", (0.38, 0.36, 0.33), (0.22, 0.21, 0.19), scale=6),
    "curb": P("Curb", (0.45, 0.44, 0.42), rough=0.7),
    "paint": P("CarPaint", (0.32, 0.01, 0.015), rough=0.15, metal=0.35),
    "carGlass": P("CarGlass", (0.01, 0.012, 0.015), rough=0.03, metal=0.4),
    "headlight": P("Headlight", (1, 1, 0.9), emit=(1.0, 0.95, 0.8), strength=5.0),
    "tail": P("Taillight", (0.4, 0.01, 0.01), emit=(1.0, 0.05, 0.03), strength=2.0),
    "podiumWood": b.wood("PodiumWood", (0.05, 0.025, 0.012), (0.13, 0.065, 0.032), stretch=18, axis=(1, 1, 0.06)),
    "potBrass": P("PotBrass", (0.7, 0.48, 0.2), rough=0.3, metal=1.0),
    "trunk": P("Trunk", (0.16, 0.12, 0.08), rough=0.9),
    "streetGlow": P("StreetGlow", (1, 0.9, 0.7), emit=(1.0, 0.8, 0.5), strength=8.0),
    "bronze": P("Bronze", (0.42, 0.27, 0.12), rough=0.32, metal=1.0),
    "bronzeDark": P("BronzeDark", (0.22, 0.14, 0.07), rough=0.35, metal=1.0),
    "amberGlass": P("AmberGlass", (0.05, 0.032, 0.016), rough=0.16, emit=(1.0, 0.58, 0.26), strength=1.0),
    "transomGlass": P("TransomGlass", (0.02, 0.015, 0.01), rough=0.06, emit=(1.0, 0.6, 0.3), strength=0.15),
    "redMat": b.grime("RedMat", (0.42, 0.02, 0.025), (0.26, 0.01, 0.015), scale=40, rough=0.95),
    "matGold": P("MatGold", (0.6, 0.42, 0.15), rough=0.6, metal=0.3),
    "walnut": b.wood("Walnut", (0.11, 0.045, 0.022), (0.26, 0.12, 0.06), scale=5, stretch=20, rough=0.35, axis=(1, 1, 0.05)),
    "stoneTop": b.grime("StoneTop", (0.78, 0.72, 0.6), (0.62, 0.56, 0.45), scale=12, rough=0.45),
    "plateRed": P("PlateRed", (0.42, 0.03, 0.03), rough=0.45),
    "plateText": P("PlateText", (0.92, 0.84, 0.62), rough=0.5),
    "brushedBrass": P("BrushedBrass", (0.7, 0.52, 0.24), rough=0.38, metal=1.0),
})
BLACKFACE = bpy.data.fonts.load("C:/Windows/Fonts/ariblk.ttf", check_existing=True)
b.emit_by_time += [(M["amberGlass"], 0.3, 0.55), (M["transomGlass"], 0.05, 0.25),
                   (M["winLit"], 0.0, 1.1), (M["bulb"], 1.0, 6.0), (M["lobbyGlow"], 0.25, 1.1),
                   (M["headlight"], 0.0, 5.0), (M["streetGlow"], 0.0, 8.0), (M["cityNight"], 0.0, 1.6)]
b.sky["day"] = ((0.55, 0.72, 0.98), 1.3)
b.sky["night"] = ((0.012, 0.016, 0.04), 0.8)

FY = 5.0   # facade plane
# ------------------------------------------------------------------ ground
b.box("Street", (0, -6, -0.05), (40, 12, 0.1), M["asphalt"])
b.box("Sidewalk", (0, 2.5, 0.07), (40, 5.0, 0.14), M["sidewalk"])
b.box("Curb", (0, 0.02, 0.07), (40, 0.18, 0.16), M["curb"])
for i in range(-12, 13):
    b.box(f"SidewalkJoint{i}", (i * 1.5, 2.5, 0.142), (0.015, 5.0, 0.004), M["stoneDark"])

# ------------------------------------------------------------------ facade
EX0, EX1, EZ = -1.6, 1.6, 3.3
b.box("FacadeL", ((-14 + EX0) / 2, FY + 0.2, 8), (14 + EX0, 0.4, 16), M["stone"])
b.box("FacadeR", ((14 + EX1) / 2, FY + 0.2, 8), (14 - EX1, 0.4, 16), M["stone"])
b.box("FacadeTop", (0, FY + 0.2, (EZ + 16) / 2), (EX1 - EX0, 0.4, 16 - EZ), M["stone"])
for sx in (-1, 1):   # stone plinth along the facade, with a gap for the doorway
    b.box(f"Plinth{sx}", (sx * 8.15, FY - 0.02, 0.6), (11.7, 0.1, 1.0), M["stoneDark"])
b.box("Cornice1", (0, FY - 0.1, 4.0), (28, 0.3, 0.25), M["stone"])
for x in range(-13, 14, 3):
    if abs(x) < 3:
        continue
    b.box(f"FacadePilaster{x}", (x, FY - 0.05, 2.2), (0.4, 0.12, 3.6), M["stone"])
# ground-floor shop windows (lit lounge) either side of the entrance
for sx in (-1, 1):
    for k in range(3):
        x = sx * (3.6 + k * 3)
        b.box(f"ShopWin{sx}{k}", (x, FY - 0.02, 2.0), (2.0, 0.05, 2.0), M["winLit"])
        b.box(f"ShopFrame{sx}{k}", (x, FY + 0.01, 2.0), (2.15, 0.03, 2.15), M["brass"])
        b.box(f"ShopMullion{sx}{k}", (x, FY - 0.06, 2.0), (0.04, 0.02, 2.0), M["brass"])
# upper floors: rows of windows, some lit
random.seed(3)
for row in range(6):
    for col in range(-8, 9):
        x, z = col * 1.6, 5.2 + row * 1.9
        lit = random.random() < 0.45
        b.box(f"Win{row}_{col}", (x, FY - 0.01, z), (0.75, 0.04, 1.2), M["winLit"] if lit else M["winDark"])
        b.box(f"Sill{row}_{col}", (x, FY - 0.08, z - 0.66), (0.9, 0.14, 0.06), M["stone"])

# ------------------------------------------------------------------ entrance + canopy
# bronze double doors with frosted amber glass, a dark glass transom, fluted bronze pilasters with shell tops,
# and a red mat with a gold border at the threshold
GZ = 0.14                     # sidewalk level: the doors open straight onto the pavement
b.box("EntranceGlow", (0, FY + 0.5, EZ / 2), (EX1 - EX0, 0.05, EZ), M["lobbyGlow"], hotspot="doors")
b.box("DoorSurround", (0, FY + 0.03, GZ + 1.6), (3.3, 0.06, 3.2), M["bronzeDark"], hotspot="doors")
DOOR_H = 2.5
for sx in (-1, 1):
    x = sx * 0.74
    zc = GZ + DOOR_H / 2
    b.box(f"DoorLeaf{sx}", (x, FY - 0.02, zc), (1.42, 0.07, DOOR_H), M["bronze"], hotspot="doors", bevel=0.01)
    b.box(f"DoorGlass{sx}", (x, FY - 0.06, zc + 0.03), (1.12, 0.01, DOOR_H - 0.34), M["amberGlass"], hotspot="doors")
    # a thin raised bead around each pane
    for (dx, dz, w, h) in ((0, (DOOR_H - 0.34) / 2 + 0.01, 1.16, 0.03), (0, -(DOOR_H - 0.34) / 2 - 0.01, 1.16, 0.03),
                           (0.57, 0, 0.03, DOOR_H - 0.3), (-0.57, 0, 0.03, DOOR_H - 0.3)):
        b.box(f"DoorBead{sx}{dx}{dz:.2f}", (x + dx, FY - 0.065, zc + 0.03 + dz), (w, 0.02, h), M["brushedBrass"], hotspot="doors")
b.box("DoorMeetingStile", (0, FY - 0.07, GZ + DOOR_H / 2), (0.05, 0.03, DOOR_H), M["bronzeDark"], hotspot="doors")
b.box("TransomFrame", (0, FY - 0.02, GZ + DOOR_H + 0.38), (3.0, 0.07, 0.72), M["bronze"], hotspot="doors", bevel=0.01)
b.box("Transom", (0, FY - 0.06, GZ + DOOR_H + 0.38), (2.8, 0.01, 0.56), M["transomGlass"], hotspot="doors")
b.box("TransomRail", (0, FY - 0.07, GZ + DOOR_H + 0.04), (3.0, 0.04, 0.06), M["brushedBrass"], hotspot="doors")
# stone piers with inset fluted bronze columns and shell capitals
for sx in (-1, 1):
    px = sx * 1.98
    b.box(f"Pier{sx}", (px, FY - 0.05, GZ + 1.75), (0.6, 0.3, 3.5), M["stone"])
    b.box(f"PierBase{sx}", (px, FY - 0.08, GZ + 0.35), (0.66, 0.34, 0.7), M["stoneDark"])
    b.box(f"ColumnBack{sx}", (px, FY - 0.205, GZ + 1.9), (0.2, 0.02, 2.3), M["bronzeDark"])
    for k in range(5):
        b.cyl(f"Flute{sx}{k}", (px - 0.072 + k * 0.036, FY - 0.22, GZ + 1.9), 0.016, 2.2, M["bronze"])
    b.box(f"ColumnFoot{sx}", (px, FY - 0.22, GZ + 0.76), (0.24, 0.05, 0.08), M["bronze"], bevel=0.01)
    # shell: a half fan of ribs above the column
    SZ = GZ + 3.08
    for r in range(9):
        a = math.radians(-80 + r * 20)
        b.box(f"ShellRib{sx}{r}", (px + 0.07 * math.sin(a), FY - 0.225, SZ + 0.07 * math.cos(a)), (0.022, 0.03, 0.15), M["bronze"],
              rot=(0, a, 0), bevel=0.004)
    b.box(f"ShellBase{sx}", (px, FY - 0.225, SZ - 0.02), (0.18, 0.035, 0.04), M["bronze"], bevel=0.008)
# red mat with a thin gold border
MY = FY - 0.85
b.box("Mat", (0, MY, GZ + 0.008), (3.0, 1.25, 0.016), M["redMat"], hotspot="doors", bevel=0.004)
for (dx, dy, w, d) in ((0, 0.56, 2.86, 0.015), (0, -0.56, 2.86, 0.015), (1.43, 0, 0.015, 1.12), (-1.43, 0, 0.015, 1.12)):
    b.box(f"MatBorder{dx}{dy}", (dx, MY + dy, GZ + 0.0175), (w, d, 0.002), M["matGold"])
# canopy reaching out over the sidewalk
CY0, CY1, CZ = 1.4, FY, 3.45
b.box("Canopy", (0, (CY0 + CY1) / 2, CZ), (4.2, CY1 - CY0, 0.08), M["canopy"], hotspot="doors")
b.box("CanopyValance", (0, CY0, CZ - 0.2), (4.25, 0.06, 0.45), M["canopy"], hotspot="doors")
for sx in (-1, 1):
    b.box(f"CanopySide{sx}", (sx * 2.1, (CY0 + CY1) / 2, CZ - 0.2), (0.06, CY1 - CY0, 0.45), M["canopy"])
    b.cyl(f"CanopyPole{sx}", (sx * 2.05, CY0 + 0.05, CZ / 2), 0.045, CZ, M["brass"])
    b.sphere(f"PoleFinial{sx}", (sx * 2.05, CY0 + 0.05, CZ + 0.1), 0.07, M["brass"])
b.text("CanopyText", "BELCOURT", (0, CY0 - 0.04, CZ - 0.2), 0.3, M["paper"], extrude=0.01)
for k in range(15):
    b.sphere(f"CanopyBulb{k}", (-2.0 + k * 0.285, CY0 + 0.05, CZ - 0.47), 0.03, M["bulb"], segs=10)
for sx in (-1, 1):
    b.potted_palm(f"DoorPalm{sx}", (sx * 2.6, FY - 0.5, 0.14))

# ------------------------------------------------------------------ street furniture
for i, x in enumerate((-5.2, 5.6)):
    b.cyl(f"LampPost{i}", (x, 0.45, 2.2), 0.07, 4.4, M["black"])
    b.cyl(f"LampArm{i}", (x, 0.45, 4.35), 0.12, 0.1, M["black"])
    b.sphere(f"LampGlobe{i}", (x, 0.45, 4.6), 0.24, M["streetGlow"])
for i, x in enumerate((-8.5, 8.0)):
    b.palm(f"Palm{i}", (x, 3.2, 0.14), height=9.0)
b.skyline(y0=FY + 18, zbase=-2.0, hmin=16, hmax=30)

# ------------------------------------------------------------------ valet podium (front layer)
# walnut body, cream stone top with an overhang, brushed brass plinth, red VALET plate with corner screws
PX, PY = 1.45, 0.95
b.box("PodiumBase", (PX, PY, 0.19), (0.66, 0.5, 0.1), M["brushedBrass"], coll="front", hotspot="podium", bevel=0.006)
b.box("Podium", (PX, PY, 0.7), (0.58, 0.42, 0.92), M["walnut"], coll="front", hotspot="podium", bevel=0.006)
top = b.box("PodiumTop", (PX, PY - 0.01, 1.19), (0.7, 0.52, 0.06), M["stoneTop"], coll="front", hotspot="podium", bevel=0.02)
top.modifiers["Bevel"].segments = 1        # chamfered edge
b.box("PodiumSign", (PX, PY - 0.215, 0.93), (0.42, 0.012, 0.13), M["plateRed"], coll="front", hotspot="podium", bevel=0.004)
t = b.text("PodiumText", "VALET", (PX, PY - 0.223, 0.93), 0.085, M["plateText"], coll="front", hotspot="podium")
t.data.font = BLACKFACE
for sx in (-1, 1):
    for sz in (-1, 1):
        b.cyl(f"PlateScrew{sx}{sz}", (PX + sx * 0.19, PY - 0.223, 0.93 + sz * 0.045), 0.006, 0.004, M["brushedBrass"], coll="front",
              rot=(math.radians(90), 0, 0))
b.box("KeyBoard", (PX, PY + 0.22, 1.0), (0.5, 0.02, 0.32), M["walnut"], coll="front")
b.mark("dez", (PX - 0.05, PY + 0.65, 0.14), 1.78)

# ------------------------------------------------------------------ the car (front layer), parked along the curb
CX, CYc = -2.5, -0.95
body = [
    ("CarBody", (CX, CYc, 0.55), (4.4, 1.8, 0.55), M["paint"], 0.12),
    ("CarHood", (CX + 1.3, CYc, 0.86), (1.7, 1.7, 0.1), M["paint"], 0.05),
    ("CarTrunk", (CX - 1.5, CYc, 0.86), (1.3, 1.7, 0.1), M["paint"], 0.05),
    ("CarCabin", (CX - 0.2, CYc, 1.08), (1.9, 1.55, 0.5), M["paint"], 0.12),
    ("CarWindshield", (CX + 0.62, CYc, 1.08), (0.3, 1.45, 0.42), M["carGlass"], 0.03),
    ("CarSideWin", (CX - 0.2, CYc + 0.01, 1.1), (1.6, 1.58, 0.34), M["carGlass"], 0.03),
    ("CarBumperF", (CX + 2.25, CYc, 0.4), (0.12, 1.85, 0.14), M["chrome"], 0.04),
    ("CarBumperR", (CX - 2.25, CYc, 0.4), (0.12, 1.85, 0.14), M["chrome"], 0.04),
    ("CarTrim", (CX, CYc - 0.905, 0.62), (4.3, 0.01, 0.03), M["chrome"], 0.0),
]
for name, c, s, m, bv in body:
    o = b.box(name, c, s, m, coll="front", hotspot="car", bevel=bv)
    if name == "CarWindshield":
        o.rotation_euler = (0, math.radians(-35), 0)
for sx in (-1, 1):
    b.cyl(f"Headlight{sx}", (CX + 2.22, CYc + sx * 0.62, 0.62), 0.11, 0.06, M["headlight"], coll="front", rot=(0, math.radians(90), 0), hotspot="car")
    b.box(f"Taillight{sx}", (CX - 2.22, CYc + sx * 0.65, 0.65), (0.05, 0.3, 0.1), M["tail"], coll="front")
for dx in (-1.45, 1.4):
    for sy in (-1, 1):
        b.cyl(f"Tire{dx}{sy}", (CX + dx, CYc + sy * 0.82, 0.36), 0.36, 0.26, M["rubber"], coll="front", rot=(math.radians(90), 0, 0), hotspot="car")
        b.cyl(f"Hub{dx}{sy}", (CX + dx, CYc + sy * 0.96, 0.36), 0.2, 0.02, M["chrome"], coll="front", rot=(math.radians(90), 0, 0))

# ------------------------------------------------------------------ camera + lights
b.camera((0.5, -7.2, 1.7), (91, 0, 0), lens=26)
for k, x in enumerate((-1.4, 0.0, 1.4)):
    b.light(f"N_Canopy{k}", "POINT", (x, CY0 + 0.4, CZ - 0.35), 90, (1.0, 0.75, 0.45), "night", radius=0.1)
spill = b.light("N_DoorSpill", "AREA", (0, FY - 0.15, 1.6), 130, (1.0, 0.72, 0.42), "night", size=2.5, rot=(math.radians(-90), 0, 0))
spill.visible_glossy = False   # lobby light falling out onto the mat and pavement
for i, x in enumerate((-5.2, 5.6)):
    b.light(f"N_Street{i}", "POINT", (x, 0.45, 4.4), 400, (1.0, 0.75, 0.45), "night", radius=0.2)
for i, x in enumerate((-6, 6)):
    b.light(f"N_Uplight{i}", "SPOT", (x, FY - 1.0, 0.2), 900, (1.0, 0.7, 0.45), "night", spot=math.radians(40), target=(x, FY, 9.0))
b.sun("N_Moon", (0.3, 0.6, -0.5), 0.15, (0.5, 0.6, 1.0), coll="night")
b.light("N_Fill", "AREA", (0, -6, 3), 120, (0.5, 0.6, 1.0), "night", size=6, target=(0, 2, 1))
b.sun("D_Sun", (0.45, 0.55, -0.7), 4.5, (1.0, 0.92, 0.78))

b.render([{"name": "day", "day": True}, {"name": "night", "day": False}])
