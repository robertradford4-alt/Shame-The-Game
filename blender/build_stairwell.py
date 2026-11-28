"""Belcourt service stairwell: where Marcus Bell was found.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_stairwell.py -- [--preview]
No windows, so there is one lighting state ("any").
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("stairwell")
M = b.M
P = b.principled
M.update({
    "concrete": b.grime("Concrete", (0.42, 0.41, 0.38), (0.26, 0.25, 0.23), scale=5, rough=0.85),
    "step": b.grime("StepConcrete", (0.48, 0.47, 0.44), (0.3, 0.29, 0.27), scale=7, rough=0.8),
    "wallLow": b.grime("WallGreen", (0.16, 0.24, 0.2), (0.09, 0.13, 0.11), scale=3, rough=0.6),
    "wallHigh": b.grime("WallCream", (0.62, 0.6, 0.52), (0.42, 0.4, 0.33), scale=2.5, rough=0.85),
    "redSteel": P("RedSteel", (0.35, 0.03, 0.02), rough=0.35, metal=0.5),
    "safety": P("SafetyYellow", (0.75, 0.55, 0.02), rough=0.6),
    "tape": P("PoliceTape", (0.85, 0.68, 0.02), rough=0.5),
    "chalk": P("Chalk", (0.92, 0.92, 0.9), rough=0.95),
    "scuff": P("Scuff", (0.01, 0.01, 0.01), rough=0.6),
    "steelDoor": P("SteelDoor", (0.3, 0.32, 0.33), rough=0.4, metal=0.6),
    "tube": P("FluoroTube", (1, 1, 1), emit=(0.85, 0.95, 1.0), strength=12.0),
    "crate": b.wood("Crate", (0.15, 0.09, 0.04), (0.3, 0.2, 0.1), stretch=14, axis=(0.07, 1, 1)),
    "bag": P("EvidenceBag", (0.72, 0.62, 0.45), rough=0.85),
    "extinguisher": P("Extinguisher", (0.55, 0.02, 0.02), rough=0.25),
})

# ------------------------------------------------------------------ shell
b.box("Floor", (0, -1.5, -0.05), (7, 7, 0.1), M["concrete"])
b.box("Ceiling", (0, 1.0, 5.05), (7, 10, 0.1), M["concrete"])
# left back wall (with the lobby door) and the far wall above the stairs
b.box("BackWallLeftLow", (-1.5, 1.7, 0.6), (3.2, 0.2, 1.2), M["wallLow"])
b.box("BackWallLeftHigh", (-1.5, 1.7, 3.1), (3.2, 0.2, 3.8), M["wallHigh"])
b.box("FarWallLow", (1.0, 5.0, 2.6), (3.0, 0.2, 1.2), M["wallLow"])
b.box("FarWallHigh", (1.0, 5.0, 4.0), (3.0, 0.2, 1.8), M["wallHigh"])
b.box("RightWallLow", (2.1, 1.0, 0.6), (0.2, 10, 1.2), M["wallLow"])
b.box("RightWallHigh", (2.1, 1.0, 3.1), (0.2, 10, 3.8), M["wallHigh"])
b.box("LeftWall", (-3.1, -1.0, 2.5), (0.2, 6, 5.0), M["wallHigh"])
b.box("LeftWallLow", (-3.0, -1.0, 0.6), (0.06, 6, 1.2), M["wallLow"])
b.box("StairWallUnder", (0.1, 2.2, 1.0), (0.12, 3.0, 2.0), M["wallLow"])

# ------------------------------------------------------------------ the flight going up
X0, X1, Y0, RISE, RUN, N = 0.15, 2.0, 0.55, 0.18, 0.28, 11
for i in range(N):
    y = Y0 + i * RUN
    z = (i + 1) * RISE
    hot = "up" if i >= 5 else None
    b.box(f"Step{i}", ((X0 + X1) / 2, y + RUN / 2, z / 2), (X1 - X0, RUN, z), M["step"], hotspot=hot, bevel=0.005)
    b.box(f"Nosing{i}", ((X0 + X1) / 2, y + 0.02, z + 0.002), (X1 - X0, 0.04, 0.006), M["safety"], hotspot=hot)
TOPY, TOPZ = Y0 + N * RUN, N * RISE
b.box("UpperLanding", ((X0 + X1) / 2, (TOPY + 5.0) / 2, TOPZ / 2), (X1 - X0, 5.0 - TOPY, TOPZ), M["step"], hotspot="up")
b.box("UpperDoor", (1.05, 4.88, TOPZ + 1.05), (0.85, 0.05, 2.05), M["steelDoor"], hotspot="up")
b.box("UpperSign", (1.05, 4.86, TOPZ + 2.3), (0.3, 0.02, 0.3), M["paper"], hotspot="up")
b.text("UpperSignText", "2", (1.05, 4.845, TOPZ + 2.3), 0.22, M["ink"], hotspot="up")
# scuffs dragged UP the first steps (heel marks)
for i in range(0, 6):
    y = Y0 + i * RUN + RUN * 0.55
    z = (i + 1) * RISE + 0.003
    for k, x in enumerate((0.92, 1.18)):
        b.box(f"Scuff{i}_{k}", (x + i * 0.015, y, z), (0.035, RUN * 0.7, 0.002), M["scuff"], hotspot="scuffs", rot=(0, 0, 0.08))
    for k, x in enumerate((0.92, 1.18)):
        b.box(f"ScuffRiser{i}_{k}", (x + i * 0.015, Y0 + i * RUN - 0.002, z - RISE * 0.4), (0.03, 0.004, RISE * 0.5), M["scuff"], hotspot="scuffs")

# railing on the open (left) side of the flight
rail_pts = [(X0 - 0.02, Y0 - 0.2, 0.95), (X0 - 0.02, Y0 + N * RUN * 0.5, 0.95 + TOPZ * 0.5), (X0 - 0.02, TOPY, TOPZ + 0.95)]
b.curve("Rail", rail_pts, M["redSteel"], radius=0.025)
b.cyl("RailNewel", (X0 - 0.02, Y0 - 0.2, 0.5), 0.035, 1.0, M["redSteel"])
for i in range(0, N, 2):
    y = Y0 + i * RUN + RUN / 2
    z = (i + 1) * RISE
    b.cyl(f"Baluster{i}", (X0 - 0.02, y, z + 0.45), 0.013, 0.9, M["redSteel"])
b.curve("WallRail", [(X1 - 0.06, Y0, 0.95), (X1 - 0.06, (Y0 + TOPY) / 2, 0.95 + TOPZ / 2), (X1 - 0.06, TOPY, TOPZ + 0.95)], M["redSteel"], radius=0.02)

# ------------------------------------------------------------------ crime scene
# chalk outline at the foot of the stairs: face up, arms neat
outline = [(0.0, 0.0), (0.1, 0.08), (0.12, 0.2), (0.06, 0.3), (-0.06, 0.3), (-0.12, 0.2), (-0.1, 0.08),
           (-0.2, 0.05), (-0.42, -0.02), (-0.48, -0.08), (-0.4, -0.08), (-0.2, -0.05), (-0.16, -0.5),
           (-0.22, -1.1), (-0.18, -1.2), (-0.08, -1.12), (-0.02, -0.62), (0.04, -0.62), (0.1, -1.12),
           (0.2, -1.2), (0.24, -1.1), (0.18, -0.5), (0.2, -0.05), (0.4, -0.08), (0.48, -0.08), (0.42, -0.02), (0.2, 0.05)]
OX, OY = 1.05, 0.25
pts = [(OX + px * 1.0 * math.cos(1.3) - py * math.sin(1.3), OY + px * math.sin(1.3) + py * math.cos(1.3), 0.004) for px, py in outline]
b.poly_curve("ChalkOutline", pts, M["chalk"], radius=0.012, hotspot="chalk")
for k, (x, y) in enumerate(((0.35, -0.45), (1.75, 0.0))):
    b.box(f"Marker{k}", (x, y, 0.07), (0.12, 0.1, 0.14), M["safety"], hotspot="chalk", rot=(0, 0, 0.4 * k))
    b.text(f"MarkerNum{k}", str(k + 1), (x, y - 0.052, 0.07), 0.08, M["ink"], hotspot="chalk", rot=(math.radians(90), 0, 0.4 * k))
# police tape across the bottom of the flight
for k in range(3):
    x0 = X0 + k * (X1 - X0) / 3
    b.box(f"Tape{k}", (x0 + (X1 - X0) / 6, Y0 + 0.35, 1.05 - (0.04 if k == 1 else 0)), ((X1 - X0) / 3 + 0.02, 0.005, 0.07), M["tape"], rot=(0, 0.05 * (k - 1), 0))
    b.text(f"TapeText{k}", "POLICE LINE  DO NOT CROSS", (x0 + (X1 - X0) / 6, Y0 + 0.345, 1.05 - (0.04 if k == 1 else 0)), 0.032, M["ink"], rot=(math.radians(90), 0.05 * (k - 1), 0))

# ------------------------------------------------------------------ lobby door + extinguisher
DX = -1.6
b.box("LobbyDoorFrame", (DX, 1.58, 1.1), (1.05, 0.06, 2.25), M["steelDoor"], hotspot="door")
b.box("LobbyDoor", (DX, 1.55, 1.05), (0.9, 0.05, 2.1), M["steelDoor"], hotspot="door")
b.box("LobbyDoorWin", (DX, 1.52, 1.6), (0.3, 0.01, 0.4), M["pane"], hotspot="door")
b.box("LobbyDoorBar", (DX, 1.5, 1.0), (0.7, 0.04, 0.05), M["chrome"], hotspot="door")
b.box("LobbySign", (DX, 1.58, 2.45), (0.6, 0.02, 0.18), M["paper"], hotspot="door")
b.text("LobbySignText", "LOBBY", (DX, 1.565, 2.45), 0.11, M["ink"], hotspot="door")
b.cyl("Extinguisher", (-0.55, 1.5, 0.75), 0.08, 0.5, M["extinguisher"])
b.box("ExtSign", (-0.55, 1.59, 1.25), (0.2, 0.01, 0.2), M["extinguisher"])

# ------------------------------------------------------------------ fluorescent fixture
b.box("FixtureBody", (-0.2, 0.2, 3.1), (1.3, 0.22, 0.06), M["steelDoor"])
b.cyl("FixtureTube", (-0.2, 0.2, 3.05), 0.02, 1.2, M["tube"], rot=(0, math.radians(90), 0))
for sx in (-0.5, 0.5):
    b.cyl(f"FixtureChain{sx}", (-0.2 + sx, 0.2, 4.05), 0.006, 1.9, M["steel"])

# ------------------------------------------------------------------ evidence crate (front layer) + Daniels
CX, CY = -1.25, -0.85
b.box("Crate", (CX, CY, 0.25), (0.7, 0.55, 0.5), M["crate"], coll="front", hotspot="bag", bevel=0.01)
for zz in (0.12, 0.38):
    b.box(f"CrateSlat{zz}", (CX, CY - 0.28, zz), (0.72, 0.02, 0.06), M["crate"], coll="front", hotspot="bag")
b.box("EvidenceBag", (CX + 0.05, CY, 0.62), (0.45, 0.32, 0.22), M["bag"], coll="front", hotspot="bag", bevel=0.03, rot=(0, 0, 0.15))
b.box("BagLabel", (CX + 0.03, CY - 0.162, 0.64), (0.2, 0.005, 0.08), M["extinguisher"], coll="front", hotspot="bag", rot=(0, 0, 0.15))
b.text("BagLabelText", "EVIDENCE", (CX + 0.03, CY - 0.168, 0.64), 0.035, M["white"], coll="front", hotspot="bag", rot=(math.radians(90), 0, 0.15))
b.mark("daniels", (-0.4, 0.95, 0.0), 1.8)

# ------------------------------------------------------------------ camera + light
b.camera((0.0, -3.3, 1.65), (80, 0, 0), lens=24)
b.light("Tube", "AREA", (-0.2, 0.2, 3.0), 75, (0.85, 0.95, 1.0), "night", size=1.2, rot=(0, 0, 0))
b.light("UpperBulb", "POINT", (1.05, 4.4, TOPZ + 2.4), 50, (1.0, 0.8, 0.55), "night", radius=0.1)
b.light("Fill", "AREA", (0, -3.8, 2.2), 10, (0.75, 0.85, 1.0), "night", size=2.0, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0, 0, 0), 0.0)

b.render([{"name": "any", "day": False}])
