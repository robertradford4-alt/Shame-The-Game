"""Peaches: a waterfront bar that smells like cheap beer and desperation. Chapter 2 ends here.
Night only. Bartender behind the bar, Ricky leaning at the far end, a front door on the left and the back exit on the right.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_peaches.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("peaches", seed=61)
M = b.M
P = b.principled

M.update({
    "wall": b.grime("BarWall", (0.2, 0.07, 0.06), (0.08, 0.03, 0.025), scale=3, rough=0.75),
    "panel": b.wood("Paneling", (0.06, 0.03, 0.015), (0.14, 0.07, 0.035), stretch=16, axis=(1, 1, 0.06), rough=0.5),
    "floor": b.planks("BarFloor", (0.05, 0.03, 0.02), (0.13, 0.08, 0.045), rough=0.55),
    "ceiling": b.grime("BarCeiling", (0.07, 0.05, 0.045), (0.03, 0.02, 0.02), scale=3),
    "barWood": b.wood("BarWood", (0.08, 0.035, 0.015), (0.2, 0.09, 0.04), stretch=20, axis=(1, 0.06, 1), rough=0.28),
    "barTop": b.wood("BarTop", (0.1, 0.045, 0.02), (0.24, 0.11, 0.05), stretch=22, axis=(1, 0.06, 1), rough=0.18),
    "leather": P("StoolLeather", (0.08, 0.02, 0.015), rough=0.4),
    "mirror": P("BackMirror", (0.6, 0.6, 0.62), rough=0.08, metal=1.0),
    "shelf": P("Shelf", (0.12, 0.06, 0.03), rough=0.5),
    "backlight": P("Backlight", (1, 0.7, 0.4), emit=(1.0, 0.62, 0.3), strength=4.0),
    "bottleG": P("BottleGreen", (0.05, 0.2, 0.06), rough=0.08, alpha=0.85),
    "bottleA": P("BottleAmber", (0.4, 0.16, 0.03), rough=0.08, alpha=0.85),
    "bottleC": P("BottleClear", (0.6, 0.62, 0.6), rough=0.05, alpha=0.6),
    "label": P("Label", (0.85, 0.8, 0.65), rough=0.8),
    "neonPeach": P("NeonPeach", (1, 0.5, 0.3), emit=(1.0, 0.42, 0.22), strength=9.0),
    "neonPink": P("NeonPink", (1, 0.3, 0.5), emit=(1.0, 0.2, 0.45), strength=9.0),
    "neonLeaf": P("NeonLeaf", (0.3, 1, 0.4), emit=(0.25, 1.0, 0.35), strength=7.0),
    "exitRed": P("ExitRed", (1, 0.1, 0.05), emit=(1.0, 0.08, 0.04), strength=6.0),
    "door": b.grime("DoorPaint", (0.08, 0.09, 0.09), (0.04, 0.04, 0.04), scale=6, rough=0.5),
    "streetBlue": P("StreetBlue", (0.1, 0.2, 0.4), emit=(0.2, 0.4, 1.0), strength=2.0),
    "whiskey": P("Whiskey", (0.45, 0.18, 0.03), rough=0.05, alpha=0.8),
    "jukebox": P("Jukebox", (0.3, 0.05, 0.08), rough=0.3),
    "jukeGlow": P("JukeGlow", (1, 0.55, 0.25), emit=(1.0, 0.5, 0.2), strength=4.0),
    "lampShade": P("LampShade", (0.12, 0.25, 0.1), rough=0.4, metal=0.3),
    "bulb": P("Bulb", (1, 1, 1), emit=(1.0, 0.75, 0.45), strength=14.0),
    "register": P("Register", (0.25, 0.25, 0.26), rough=0.3, metal=0.8),
    "poster": P("FightPoster", (0.75, 0.6, 0.3), rough=0.8),
    "felt": P("Felt", (0.03, 0.18, 0.08), rough=0.9),
})

H = 2.7
BACK = 2.2        # back wall: shelves, mirror and the PEACHES sign
LX, RX = -3.2, 3.3

# ------------------------------------------------------------------ shell
b.box("Floor", (0, 0, -0.05), (7, 7, 0.1), M["floor"])
b.box("Ceiling", (0, 0, H + 0.05), (7, 7, 0.1), M["ceiling"])
b.box("BackWallL", (-3.2, BACK + 0.1, H / 2), (0.6, 0.2, H), M["wall"])
b.box("BackWallR", (0.9, BACK + 0.1, H / 2), (5.8, 0.2, H), M["wall"])
b.box("BackWallHead", (-2.45, BACK + 0.1, 2.4), (0.9, 0.2, 0.6), M["wall"])
b.box("Street", (-2.45, BACK + 1.5, 1.2), (3, 0.1, 3), M["streetBlue"])
b.box("BackPanel", (0.9, BACK - 0.005, 0.55), (5.8, 0.02, 1.1), M["panel"])
# left wall with the front door, right wall with the back exit
b.box("LeftWallA", (LX - 0.1, 0, H / 2), (0.2, 7, H), M["wall"])
b.box("LeftPanel", (LX + 0.005, 0, 0.55), (0.02, 7, 1.1), M["panel"])
b.box("RightWallA", (RX + 0.1, -1.7, H / 2), (0.2, 3.6, H), M["wall"])
b.box("RightWallB", (RX + 0.1, 1.85, H / 2), (0.2, 1.7, H), M["wall"])
b.box("RightWallHead", (RX + 0.1, 0.55, 2.4), (0.2, 0.9, 0.6), M["wall"])
b.box("RightPanel", (RX - 0.005, 0, 0.55), (0.02, 7, 1.1), M["panel"])

# front door: dark, a small window with the street's blue neon behind it
b.box("FrontDoor", (-2.45, BACK + 0.08, 1.05), (0.88, 0.06, 2.1), M["door"], hotspot="door", bevel=0.01)
b.box("FrontDoorWin", (-2.45, BACK + 0.04, 1.6), (0.36, 0.01, 0.42), M["pane"], hotspot="door")
b.box("FrontDoorBar", (-2.15, BACK + 0.02, 1.0), (0.05, 0.03, 0.25), M["brass"], hotspot="door")
b.box("FrontDoorFrame", (-2.45, BACK + 0.06, 2.12), (1.0, 0.1, 0.06), M["barWood"])
# back exit: steel door, push bar, red EXIT box above
b.box("ExitDoor", (RX - 0.02, 0.55, 1.0), (0.06, 0.86, 2.0), M["door"], hotspot="exit", bevel=0.01)
b.box("ExitBar", (RX - 0.07, 0.55, 1.0), (0.03, 0.6, 0.05), M["steel"], hotspot="exit")
b.box("ExitSign", (RX - 0.08, 0.55, 2.22), (0.1, 0.4, 0.16), M["black"], hotspot="exit")
b.text("ExitText", "EXIT", (RX - 0.135, 0.55, 2.22), 0.1, M["exitRed"], rot=(math.radians(90), 0, math.radians(-90)), hotspot="exit")

# ------------------------------------------------------------------ back bar: shelves of bottles, a mirror, the register
SX0, SX1 = -1.85, 1.5
b.box("Mirror", ((SX0 + SX1) / 2, BACK - 0.03, 1.55), (SX1 - SX0, 0.02, 0.9), M["mirror"], hotspot="shelves")
b.box("MirrorFrame", ((SX0 + SX1) / 2, BACK - 0.02, 1.55), (SX1 - SX0 + 0.1, 0.02, 1.0), M["barWood"])
for row, z in enumerate((1.12, 1.62)):
    b.box(f"Shelf{row}", ((SX0 + SX1) / 2, BACK - 0.16, z), (SX1 - SX0, 0.3, 0.03), M["shelf"], hotspot="shelves")
    b.box(f"ShelfGlow{row}", ((SX0 + SX1) / 2, BACK - 0.06, z + 0.02), (SX1 - SX0, 0.02, 0.01), M["backlight"])
    x = SX0 + 0.08
    while x < SX1 - 0.08:
        mat = random.choice((M["bottleG"], M["bottleA"], M["bottleA"], M["bottleC"]))
        hgt = random.uniform(0.2, 0.3)
        r = random.uniform(0.032, 0.045)
        b.cyl(f"Bottle{row}_{x:.2f}", (x, BACK - 0.16, z + 0.015 + hgt / 2), r, hgt, mat, verts=12, hotspot="shelves")
        b.cyl(f"Neck{row}_{x:.2f}", (x, BACK - 0.16, z + 0.015 + hgt + 0.05), 0.012, 0.1, mat, verts=8)
        if random.random() < 0.6:
            b.box(f"BLabel{row}_{x:.2f}", (x, BACK - 0.16 - r, z + 0.015 + hgt * 0.45), (r * 1.4, 0.003, hgt * 0.35), M["label"])
        x += r * 2 + random.uniform(0.02, 0.06)
b.box("BackCounter", ((SX0 + SX1) / 2, BACK - 0.3, 0.45), (SX1 - SX0, 0.55, 0.9), M["barWood"])
b.box("Register", (0.9, BACK - 0.35, 1.05), (0.4, 0.35, 0.28), M["register"], bevel=0.02)
b.box("RegisterTop", (0.9, BACK - 0.42, 1.25), (0.36, 0.08, 0.12), M["register"], rot=(math.radians(-20), 0, 0))
# the sign: PEACHES in peach neon with a little neon peach
b.text("NeonPeaches", "Peaches", (-0.05, BACK - 0.06, 2.3), 0.36, M["neonPeach"], hotspot="sign")
b.torus("NeonFruit", (-1.35, BACK - 0.06, 2.37), 0.14, 0.014, M["neonPink"], rot=(math.radians(90), 0, 0), hotspot="sign")
b.poly_curve("NeonLeafCurve", [(-1.35, BACK - 0.06, 2.5), (-1.22, BACK - 0.06, 2.62), (-1.16, BACK - 0.06, 2.55)], M["neonLeaf"], radius=0.012, cyclic=False, hotspot="sign")
# fight poster on the back wall to the right of the shelves
b.box("Poster", (RX - 0.01, -0.9, 1.55), (0.01, 0.55, 0.8), M["poster"])
b.text("PosterText", "FRIDAY FIGHTS", (RX - 0.02, -0.9, 1.8), 0.06, M["inkRed"], rot=(math.radians(90), 0, math.radians(-90)))
b.mark("bartender", (-0.9, BACK - 0.7, 0.0), 1.74)

# ------------------------------------------------------------------ the bar (front layer) running left to right, ending short of Ricky
BY = 0.45
BX0, BX1 = -2.9, 1.25
b.box("BarFront", ((BX0 + BX1) / 2, BY, 0.52), (BX1 - BX0, 0.5, 1.04), M["barWood"], coll="front", hotspot="bar", bevel=0.01)
b.box("BarTop", ((BX0 + BX1) / 2, BY - 0.03, 1.07), (BX1 - BX0 + 0.1, 0.66, 0.06), M["barTop"], coll="front", hotspot="bar", bevel=0.02)
b.cyl("FootRail", ((BX0 + BX1) / 2, BY - 0.38, 0.2), 0.025, BX1 - BX0, M["brass"], coll="front", rot=(0, math.radians(90), 0))
for k in range(6):
    b.box(f"BarPanel{k}", (BX0 + 0.35 + k * 0.7, BY - 0.255, 0.55), (0.55, 0.01, 0.75), M["panel"], coll="front")
# the bar's end, where Ricky leans: in the room layer so he can stand in front of it
b.box("BarEnd", (BX1 + 0.3, BY, 0.52), (0.6, 0.5, 1.04), M["barWood"], bevel=0.01)
b.box("BarEndTop", (BX1 + 0.3, BY - 0.03, 1.07), (0.62, 0.66, 0.06), M["barTop"], bevel=0.02)
b.cyl("RickyGlass", (BX1 + 0.42, BY - 0.2, 1.14), 0.035, 0.08, M["glass"], hotspot="ricky_glass")
b.cyl("RickyWhiskey", (BX1 + 0.42, BY - 0.2, 1.125), 0.031, 0.04, M["whiskey"])
b.mark("ricky", (BX1 + 0.75, BY - 0.55, 0.0), 1.76)
# Shame's glass and the bottle, two stools down
GX = 0.15
b.cyl("ShameGlass", (GX, BY - 0.18, 1.14), 0.036, 0.08, M["glass"], coll="front", hotspot="bottle")
b.cyl("ShameWhiskey", (GX, BY - 0.18, 1.12), 0.032, 0.03, M["whiskey"], coll="front", hotspot="bottle")
b.cyl("Bottle", (GX + 0.16, BY - 0.12, 1.25), 0.045, 0.3, M["bottleA"], coll="front", hotspot="bottle")
b.cyl("BottleNeck", (GX + 0.16, BY - 0.12, 1.45), 0.016, 0.12, M["bottleA"], coll="front", hotspot="bottle")
b.box("BottleLabel", (GX + 0.16, BY - 0.166, 1.22), (0.06, 0.003, 0.1), M["label"], coll="front", hotspot="bottle")
b.box("Ashtray", (-0.6, BY - 0.15, 1.115), (0.12, 0.12, 0.02), M["glass"], coll="front")
# stools (front layer) along the bar, none where Ricky stands
for k, x in enumerate((-2.4, -1.6, -0.8, 0.0, 0.8)):
    b.cyl(f"Stool{k}", (x, BY - 0.6, 0.38), 0.03, 0.76, M["chrome"], coll="front")
    b.cyl(f"StoolSeat{k}", (x, BY - 0.6, 0.78), 0.19, 0.08, M["leather"], coll="front")
    b.torus(f"StoolRing{k}", (x, BY - 0.6, 0.3), 0.15, 0.012, M["chrome"], coll="front")

# ------------------------------------------------------------------ jukebox (right wall), a small table, hanging lamps
JX, JY = 2.55, BACK - 0.35
b.box("Jukebox", (JX, JY, 0.7), (0.75, 0.5, 1.4), M["jukebox"], hotspot="jukebox", bevel=0.05)
b.cyl("JukeArch", (JX, JY, 1.4), 0.375, 0.5, M["jukebox"], rot=(math.radians(90), 0, 0), hotspot="jukebox")
for k in range(3):
    b.box(f"JukeTube{k}", (JX - 0.3 + k * 0.3, JY - 0.26, 0.8), (0.04, 0.015, 1.1), M["jukeGlow"], hotspot="jukebox")
b.cyl("TableTop", (-2.2, -1.6, 0.74), 0.4, 0.04, M["barTop"])
b.cyl("TableLeg", (-2.2, -1.6, 0.37), 0.04, 0.72, M["black"])
for k, x in enumerate((-2.3, 1.4)):
    b.cyl(f"LampCord{k}", (x, 0.6, 2.45), 0.005, 0.5, M["black"])
    b.cyl(f"LampShade{k}", (x, 0.6, 2.15), 0.2, 0.16, M["lampShade"], r2=0.05)
    b.sphere(f"LampBulb{k}", (x, 0.6, 2.08), 0.05, M["bulb"])

# ------------------------------------------------------------------ camera + light: dim, warm, neon
b.camera((0.2, -3.1, 1.45), (84, 0, 0), lens=22)
for k, x in enumerate((-2.3, 1.4)):
    b.light(f"N_Lamp{k}", "POINT", (x, 0.6, 2.0), 45, (1.0, 0.72, 0.42), "night", radius=0.06)
b.light("N_Neon", "AREA", (-0.9, BACK - 0.5, 2.3), 60, (1.0, 0.45, 0.3), "night", size=2.0, rot=(math.radians(-90), 0, 0))
b.light("N_Shelves", "AREA", ((SX0 + SX1) / 2, BACK - 0.6, 1.5), 40, (1.0, 0.65, 0.35), "night", size=2.5, rot=(math.radians(-90), 0, 0))
b.light("N_Exit", "POINT", (RX - 0.3, 0.55, 2.1), 6, (1.0, 0.1, 0.05), "night", radius=0.05)
b.light("N_Juke", "AREA", (JX, JY - 0.5, 0.9), 22, (1.0, 0.5, 0.25), "night", size=0.6, rot=(math.radians(90), 0, 0))
b.light("N_RickySpot", "SPOT", (BX1 + 0.8, -0.3, 2.6), 90, (1.0, 0.75, 0.5), "night", spot=math.radians(50), target=(BX1 + 0.75, BY - 0.55, 1.0))
b.light("N_Fill", "AREA", (0.2, -3.6, 1.8), 18, (0.7, 0.6, 0.65), "night", size=2.5, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0.0, 0.0, 0.0), 0.0)

b.render([{"name": "any", "day": False}])
