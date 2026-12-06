"""The alley behind Peaches (Chapter 3). Night only. Wet asphalt, the bar's back door on the left,
a dumpster, a pay phone at the far end with its receiver hanging, and the pier lights past the alley mouth.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_alley.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("alley", seed=33)
M = b.M
P = b.principled

M.update({
    "brick": b.grime("AlleyBrick", (0.16, 0.06, 0.045), (0.05, 0.025, 0.02), scale=7, rough=0.85),
    "brick2": b.grime("AlleyBrick2", (0.11, 0.07, 0.06), (0.04, 0.03, 0.025), scale=6, rough=0.85),
    "asphalt": P("WetAsphalt", (0.025, 0.025, 0.028), rough=0.22),
    "puddle": P("Puddle", (0.01, 0.012, 0.016), rough=0.02, metal=0.6),
    "door": b.grime("BackDoor", (0.1, 0.12, 0.12), (0.04, 0.045, 0.045), scale=8, rough=0.5),
    "dumpster": b.grime("Dumpster", (0.06, 0.16, 0.08), (0.03, 0.05, 0.03), scale=5, rough=0.6),
    "exitRed": P("ExitRed", (1, 0.1, 0.05), emit=(1.0, 0.08, 0.04), strength=6.0),
    "lamp": P("WallLamp", (1, 0.8, 0.5), emit=(1.0, 0.7, 0.4), strength=12.0),
    "phone": P("PayPhone", (0.25, 0.27, 0.3), rough=0.35, metal=0.7),
    "phoneSign": P("PhoneSign", (0.2, 0.4, 1.0), emit=(0.2, 0.4, 1.0), strength=4.0),
    "sea": P("NightSea", (0.005, 0.01, 0.02), rough=0.05, metal=0.3),
    "pierLight": P("PierLight", (1, 0.75, 0.4), emit=(1.0, 0.7, 0.35), strength=18.0),
    "sky": P("NightSky", (0.02, 0.03, 0.06), emit=(0.02, 0.035, 0.08), strength=1.0),
    "match": P("Matchbook", (0.5, 0.05, 0.25), rough=0.5),
    "matchGold": P("MatchGold", (0.8, 0.6, 0.2), rough=0.3, metal=0.8),
    "print": P("WetPrint", (0.008, 0.008, 0.009), rough=0.6),
    "can": P("TrashCan", (0.3, 0.3, 0.3), rough=0.4, metal=0.8),
    "crate": b.wood("Crate", (0.15, 0.1, 0.05), (0.3, 0.2, 0.1), stretch=10, rough=0.7),
    "iron": P("FireEscape", (0.03, 0.03, 0.03), rough=0.5, metal=0.7),
})

LX, RX = -1.7, 1.7
END = 11.0

# ------------------------------------------------------------------ ground, walls, sky
b.box("Ground", (0, 4, -0.05), (6, 20, 0.1), M["asphalt"])
for k, (x, y, sx, sy) in enumerate([(0.35, 1.0, 1.0, 0.7), (-0.6, 3.2, 0.8, 1.2), (0.7, 5.5, 0.6, 0.9), (-0.2, 7.8, 1.1, 0.8)]):
    b.cyl(f"Puddle{k}", (x, y, 0.0006), 0.5, 0.001, M["puddle"], smooth=False, verts=48).scale = (sx, sy, 1)
b.box("WallL", (LX - 0.15, 4.5, 3), (0.3, 14, 6), M["brick"])
b.box("WallR", (RX + 0.15, 4.5, 3), (0.3, 14, 6), M["brick2"])
b.box("Sky", (0, END + 6, 6), (30, 0.1, 14), M["sky"])
b.box("Sea", (0, END + 3, -0.1), (30, 6, 0.05), M["sea"])
b.box("PierRail", (0, END + 0.6, 0.9), (8, 0.05, 0.05), M["iron"], hotspot="end")
for k in range(9):
    x = -4 + k
    b.cyl(f"PierPost{k}", (x, END + 0.6, 0.45), 0.03, 0.9, M["iron"])
for k in range(7):
    x = -6 + k * 2.1
    b.sphere(f"PierLight{k}", (x + random.uniform(-0.3, 0.3), END + 3 + random.uniform(0, 2), 1.4 + random.uniform(0, 0.6)), 0.07, M["pierLight"], hotspot="end")

# ------------------------------------------------------------------ Peaches' back door (left wall, near camera)
DY = 1.2
b.box("BackDoor", (LX + 0.02, DY, 1.0), (0.06, 0.95, 2.0), M["door"], hotspot="door", bevel=0.01)
b.box("BackDoorBar", (LX + 0.07, DY, 1.0), (0.03, 0.6, 0.05), M["steel"], hotspot="door")
b.box("BackExitBox", (LX + 0.08, DY, 2.25), (0.1, 0.42, 0.16), M["black"], hotspot="door")
b.text("BackExitText", "EXIT", (LX + 0.135, DY, 2.25), 0.1, M["exitRed"], rot=(math.radians(90), 0, math.radians(90)), hotspot="door")
b.box("DoorLamp", (LX + 0.12, DY, 2.55), (0.16, 0.25, 0.1), M["lamp"])
b.text("BarName", "PEACHES - DELIVERIES", (LX + 0.02, DY, 2.75), 0.09, M["paper"], rot=(math.radians(90), 0, math.radians(90)))

# ------------------------------------------------------------------ dumpster and trash (right wall)
b.box("Dumpster", (RX - 0.55, 2.6, 0.6), (1.0, 1.8, 1.2), M["dumpster"], hotspot="dumpster", bevel=0.03)
b.box("DumpsterLid", (RX - 0.6, 2.6, 1.24), (1.1, 1.85, 0.06), M["dumpster"], rot=(0, math.radians(-8), 0), hotspot="dumpster")
b.cyl("TrashCan", (RX - 0.35, 4.3, 0.38), 0.28, 0.76, M["can"], hotspot="dumpster")
b.box("Crate1", (LX + 0.45, 4.6, 0.25), (0.6, 0.6, 0.5), M["crate"])
b.box("Crate2", (LX + 0.42, 4.65, 0.72), (0.5, 0.5, 0.44), M["crate"], rot=(0, 0, math.radians(12)))

# fire escape on the right wall
for k, z in enumerate((3.2, 5.0)):
    b.box(f"FireLanding{k}", (RX - 0.45, 6.0, z), (0.9, 2.2, 0.04), M["iron"])
    b.box(f"FireRail{k}", (RX - 0.88, 6.0, z + 0.5), (0.03, 2.2, 0.03), M["iron"])
    for j in range(6):
        b.box(f"FireBar{k}_{j}", (RX - 0.88, 5.0 + j * 0.4, z + 0.25), (0.02, 0.02, 0.5), M["iron"])
b.box("FireLadder", (RX - 0.85, 6.9, 2.0), (0.04, 0.4, 2.4), M["iron"], rot=(math.radians(10), 0, 0))

# ------------------------------------------------------------------ the pay phone at the far end (left wall)
PY = 7.2
b.box("PhoneBox", (LX + 0.18, PY, 1.35), (0.3, 0.45, 0.7), M["phone"], hotspot="phone", bevel=0.02)
b.box("PhoneHood", (LX + 0.32, PY, 1.95), (0.6, 0.7, 0.08), M["phone"], hotspot="phone")
b.box("PhoneSign", (LX + 0.33, PY, 2.08), (0.55, 0.62, 0.14), M["phoneSign"], hotspot="phone")
b.text("PhoneText", "PHONE", (LX + 0.62, PY, 2.08), 0.1, M["white"], rot=(math.radians(90), 0, math.radians(90)))
b.cyl("Receiver", (LX + 0.5, PY - 0.1, 0.75), 0.04, 0.24, M["black"], hotspot="phone")
b.curve("PhoneCord", [(LX + 0.34, PY, 1.15), (LX + 0.45, PY - 0.05, 1.0), (LX + 0.5, PY - 0.1, 0.88)], M["black"], radius=0.01)

# ------------------------------------------------------------------ what Ricky dropped, and where he ran (front layer)
b.box("Matchbook", (0.35, 1.05, 0.012), (0.09, 0.05, 0.015), M["match"], coll="front", hotspot="matchbook", rot=(0, 0, math.radians(25)))
b.box("MatchStripe", (0.35, 1.05, 0.021), (0.07, 0.012, 0.003), M["matchGold"], coll="front", rot=(0, 0, math.radians(25)))
for k in range(8):
    side = 0.12 if k % 2 else -0.12
    y = 1.8 + k * 0.7
    b.cyl(f"Print{k}", (0.15 + side + k * 0.02, y, 0.003), 0.07, 0.004, M["print"], hotspot="footprints")

# ------------------------------------------------------------------ camera + light
b.camera((0.0, -2.4, 1.6), (86, 0, 0), lens=22)
b.light("N_DoorLamp", "POINT", (LX + 0.35, DY, 2.45), 70, (1.0, 0.72, 0.42), "night", radius=0.08)
b.light("N_Exit", "POINT", (LX + 0.3, DY, 2.2), 8, (1.0, 0.1, 0.05), "night", radius=0.05)
b.light("N_Phone", "POINT", (LX + 0.6, PY, 1.8), 30, (0.4, 0.55, 1.0), "night", radius=0.05)
b.light("N_Pier", "AREA", (0, END + 1.5, 3.0), 300, (1.0, 0.65, 0.35), "night", size=6, rot=(math.radians(110), 0, 0))
b.light("N_Moon", "SUN", (0, 0, 10), 0.08, (0.55, 0.65, 1.0), "night", rot=(math.radians(35), math.radians(15), 0))
b.light("N_Fill", "AREA", (0, -3.0, 2.0), 25, (0.6, 0.65, 0.8), "night", size=2.5, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0.0, 0.0, 0.0), 0.0)

b.render([{"name": "any", "day": False}])
