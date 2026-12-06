"""Club Mirage, the staff door out back (Chapter 3). Night only. Mendoza's club: a steel door under a
magenta MIRAGE sign, Deacon on the door, crates with a delivery ledger, and a truck backed up to the dock.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_mirage.py -- [--preview]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("mirage", seed=44)
M = b.M
P = b.principled

M.update({
    "brick": b.grime("MirageBrick", (0.09, 0.05, 0.08), (0.03, 0.02, 0.03), scale=7, rough=0.85),
    "concrete": b.grime("Dock", (0.18, 0.17, 0.17), (0.06, 0.06, 0.06), scale=4, rough=0.8),
    "asphalt": P("WetAsphalt", (0.025, 0.025, 0.03), rough=0.25),
    "door": b.grime("StaffDoor", (0.12, 0.12, 0.13), (0.04, 0.04, 0.045), scale=8, rough=0.45),
    "neon": P("NeonMagenta", (1, 0.2, 0.8), emit=(1.0, 0.15, 0.75), strength=12.0),
    "neonBlue": P("NeonBlue", (0.3, 0.5, 1), emit=(0.25, 0.45, 1.0), strength=8.0),
    "cage": P("Cage", (0.05, 0.05, 0.05), rough=0.4, metal=0.8),
    "bulb": P("Bulb", (1, 1, 1), emit=(1.0, 0.8, 0.55), strength=16.0),
    "crate": b.wood("Crate", (0.17, 0.11, 0.06), (0.32, 0.22, 0.12), stretch=10, rough=0.7),
    "truck": b.grime("TruckBox", (0.7, 0.7, 0.68), (0.35, 0.34, 0.32), scale=3, rough=0.5),
    "truckCab": P("TruckCab", (0.2, 0.03, 0.03), rough=0.35),
    "tail": P("Tail", (1, 0.05, 0.03), emit=(1.0, 0.05, 0.02), strength=5.0),
    "street": P("StreetGlow", (1, 0.7, 0.35), emit=(1.0, 0.65, 0.3), strength=3.0),
    "sky": P("NightSky", (0.02, 0.02, 0.05), emit=(0.03, 0.02, 0.07), strength=1.0),
    "can": P("Can", (0.25, 0.26, 0.27), rough=0.4, metal=0.8),
    "board": P("Clipboard", (0.25, 0.15, 0.08), rough=0.6),
    "plate": P("Plate", (0.75, 0.72, 0.6), rough=0.4, metal=0.4),
})

BACK = 3.0

# ------------------------------------------------------------------ ground, back wall, loading dock
b.box("Ground", (0, 0, -0.05), (14, 14, 0.1), M["asphalt"])
b.box("BackWall", (0.5, BACK + 0.15, 3.5), (10, 0.3, 7), M["brick"])
b.box("Dock", (1.6, BACK - 0.6, 0.35), (4.4, 1.2, 0.7), M["concrete"])
b.box("DockEdge", (1.6, BACK - 1.2, 0.68), (4.4, 0.08, 0.06), M["steel"])
b.box("SideWall", (-3.6, 0.5, 3.5), (0.3, 6, 7), M["brick"])
b.box("Sky", (0, 12, 8), (30, 0.1, 10), M["sky"])
# the alley mouth on the left, with the street glowing beyond it
b.box("StreetGlow", (-3.4, 4.5, 1.6), (0.05, 2.5, 3.2), M["street"], hotspot="street")

# ------------------------------------------------------------------ staff door, sign, light
DX = -0.8
b.box("DoorFrame", (DX, BACK - 0.02, 1.1), (1.15, 0.1, 2.25), M["steel"])
b.box("StaffDoor", (DX, BACK - 0.06, 1.05), (0.95, 0.06, 2.1), M["door"], hotspot="door", bevel=0.01)
b.box("DoorPlate", (DX, BACK - 0.1, 1.55), (0.4, 0.01, 0.12), M["plate"], hotspot="door")
b.text("DoorPlateText", "STAFF ONLY", (DX, BACK - 0.11, 1.53), 0.06, M["ink"], hotspot="door")
b.cyl("Knob", (DX + 0.35, BACK - 0.12, 1.0), 0.035, 0.06, M["brass"], rot=(math.radians(90), 0, 0))
b.text("NeonMirage", "MIRAGE", (DX + 0.3, BACK - 0.02, 2.75), 0.42, M["neon"], hotspot="sign", font=None)
b.poly_curve("NeonLine", [(DX - 0.95, BACK - 0.02, 2.55), (DX + 1.55, BACK - 0.02, 2.55)], M["neonBlue"], radius=0.012, cyclic=False, hotspot="sign")
b.cyl("CageLamp", (DX, BACK - 0.12, 2.35), 0.08, 0.14, M["cage"], rot=(math.radians(90), 0, 0))
b.sphere("CageBulb", (DX, BACK - 0.16, 2.35), 0.05, M["bulb"])
b.mark("deacon", (DX - 0.05, BACK - 0.75, 0.0), 1.93)

# ------------------------------------------------------------------ crates with the ledger, trash cans
b.box("Crate1", (0.55, BACK - 0.6, 0.3), (0.7, 0.7, 0.6), M["crate"], hotspot="crates")
b.box("Crate2", (1.3, BACK - 0.55, 0.3), (0.7, 0.7, 0.6), M["crate"], hotspot="crates")
b.box("Crate3", (0.9, BACK - 0.6, 0.88), (0.7, 0.7, 0.56), M["crate"], rot=(0, 0, math.radians(8)), hotspot="crates")
b.box("Clipboard", (0.85, BACK - 0.75, 1.18), (0.26, 0.34, 0.015), M["board"], rot=(math.radians(-12), 0, math.radians(10)), hotspot="ledger")
b.box("Ledger", (0.85, BACK - 0.755, 1.19), (0.22, 0.28, 0.006), M["paper"], rot=(math.radians(-12), 0, math.radians(10)), hotspot="ledger")
for k, x in enumerate((-2.4, -2.95)):
    b.cyl(f"Can{k}", (x, BACK - 0.5, 0.42), 0.3, 0.84, M["can"])
    b.cyl(f"CanLid{k}", (x, BACK - 0.5, 0.86), 0.32, 0.04, M["can"])

# ------------------------------------------------------------------ delivery truck backed up to the dock (right)
TX = 4.3
b.box("TruckBox", (TX, 1.4, 1.5), (2.3, 3.0, 2.4), M["truck"], hotspot="truck", bevel=0.03)
b.box("TruckDoor", (TX, -0.12, 1.4), (2.1, 0.03, 2.0), M["truck"], hotspot="truck")
for k, x in enumerate((TX - 0.95, TX + 0.95)):
    b.box(f"TailLight{k}", (x, -0.12, 0.55), (0.14, 0.04, 0.22), M["tail"])
b.text("TruckText", "PACIFICA LINENS", (TX - 1.16, 1.4, 1.9), 0.18, M["truckCab"], rot=(math.radians(90), 0, math.radians(-90)))
for k, y in enumerate((0.4, 2.3)):
    b.cyl(f"Wheel{k}", (TX - 1.05, y, 0.42), 0.42, 0.3, M["rubber"], rot=(0, math.radians(90), 0))

# ------------------------------------------------------------------ camera + light
b.camera((0.1, -3.4, 1.55), (85, 0, 0), lens=24)
b.light("N_Cage", "POINT", (DX, BACK - 0.5, 2.3), 90, (1.0, 0.75, 0.5), "night", radius=0.06)
b.light("N_Neon", "AREA", (DX + 0.3, BACK - 0.6, 2.8), 70, (1.0, 0.2, 0.75), "night", size=2.2, rot=(math.radians(-90), 0, 0))
b.light("N_Street", "AREA", (-3.2, 4.0, 2.0), 120, (1.0, 0.65, 0.35), "night", size=3, rot=(0, math.radians(90), 0))
b.light("N_Tail", "POINT", (TX, -0.4, 0.6), 10, (1.0, 0.05, 0.02), "night", radius=0.1)
b.light("N_Fill", "AREA", (0, -3.8, 2.0), 22, (0.55, 0.55, 0.8), "night", size=3, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0.0, 0.0, 0.0), 0.0)

b.render([{"name": "any", "day": False}], front=False)
