"""Belcourt security office: Gil Pruitt's monitor bank, desk and log book.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_security.py -- [--preview]
No windows, so there is one lighting state ("any").
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("security", seed=5)
M = b.M
P = b.principled


def screen_mat(name, tint, strength, scale):
    """CRT feed: blotchy noise reads like a grainy camera image."""
    m = bpy_mat = b.grime(name, tint, tuple(c * 0.35 for c in tint), scale=scale, rough=0.15)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    ramp = [n for n in nt.nodes if n.type == "VALTORGB"][0]
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Emission Color"])
    bsdf.inputs["Emission Strength"].default_value = strength
    return bpy_mat


M.update({
    "wallLow": b.grime("WallLow", (0.16, 0.19, 0.22), (0.1, 0.12, 0.14), scale=3, rough=0.6),
    "wallHigh": b.grime("WallHigh", (0.42, 0.45, 0.46), (0.3, 0.32, 0.33), scale=2.5, rough=0.85),
    "floor": b.grime("Linoleum", (0.2, 0.18, 0.15), (0.12, 0.11, 0.09), scale=8, rough=0.35),
    "tile": P("CeilingTile", (0.6, 0.6, 0.58), rough=0.95),
    "panel": P("LightPanel", (1, 1, 1), emit=(0.85, 0.95, 1.0), strength=5.0),
    "deskMetal": P("DeskMetal", (0.28, 0.3, 0.3), rough=0.45, metal=0.5),
    "rack": P("Rack", (0.08, 0.085, 0.09), rough=0.5, metal=0.4),
    "crt": P("MonitorCase", (0.12, 0.12, 0.13), rough=0.4),
    "binder": P("Binder", (0.06, 0.13, 0.3), rough=0.5),
    "door": b.wood("DoorWood", (0.07, 0.04, 0.02), (0.14, 0.08, 0.04), stretch=18, axis=(1, 1, 0.06)),
    "chairFab": P("ChairFabric", (0.04, 0.05, 0.08), rough=0.9),
    "mug": P("Mug", (0.8, 0.78, 0.72), rough=0.3),
    "cap": P("SecurityCap", (0.04, 0.06, 0.15), rough=0.8),
    "clockFace": P("ClockFace", (0.9, 0.88, 0.82), rough=0.4),
    "redSign": P("RedSign", (0.55, 0.03, 0.03), rough=0.5),
})
feeds = [screen_mat(f"Feed{i}", t, s, sc) for i, (t, s, sc) in enumerate([
    ((0.22, 0.4, 0.45), 0.35, 3.0), ((0.3, 0.42, 0.38), 0.3, 5.0), ((0.2, 0.32, 0.45), 0.38, 2.0), ((0.34, 0.38, 0.42), 0.28, 7.0)])]
static = b.principled("Static", (1, 1, 1), emit=(0.9, 0.95, 1.0), strength=0.35)

D, H, W = 2.2, 2.8, 3.3
# ------------------------------------------------------------------ shell
b.box("Floor", (0, -0.5, -0.05), (2 * W, 6, 0.1), M["floor"])
b.box("Ceiling", (0, -0.5, H + 0.05), (2 * W, 6, 0.1), M["tile"])
for i in range(-5, 6):
    b.box(f"GridX{i}", (i * 0.6, -0.5, H - 0.005), (0.025, 6, 0.01), M["rack"])
for j in range(-5, 4):
    b.box(f"GridY{j}", (0, j * 0.6, H - 0.005), (2 * W, 0.025, 0.01), M["rack"])
b.box("LightPanel", (0, 0.6, H - 0.01), (1.15, 0.55, 0.02), M["panel"])
b.box("BackLow", (0, D + 0.1, 0.55), (2 * W, 0.2, 1.1), M["wallLow"])
b.box("BackHigh", (0, D + 0.1, (1.1 + H) / 2), (2 * W, 0.2, H - 1.1), M["wallHigh"])
for sx in (-1, 1):
    b.box(f"SideLow{sx}", (sx * (W + 0.1), -0.5, 0.55), (0.2, 6, 1.1), M["wallLow"])
    b.box(f"SideHigh{sx}", (sx * (W + 0.1), -0.5, (1.1 + H) / 2), (0.2, 6, H - 1.1), M["wallHigh"])
b.box("Baseboard", (0, D - 0.01, 0.05), (2 * W, 0.03, 0.1), M["rack"])

# ------------------------------------------------------------------ monitor bank
b.box("Rack", (0, D - 0.3, 1.55), (2.6, 0.5, 1.75), M["rack"], hotspot="monitors")
for r in range(3):
    for c in range(4):
        x, z = -0.96 + c * 0.64, 2.12 - r * 0.53
        b.box(f"Mon{r}{c}", (x, D - 0.5, z), (0.58, 0.32, 0.47), M["crt"], hotspot="monitors", bevel=0.02)
        mat = static if (r, c) == (1, 3) else feeds[(r * 4 + c) % 4]
        b.box(f"Screen{r}{c}", (x, D - 0.665, z + 0.02), (0.46, 0.01, 0.34), mat, hotspot="monitors")
        b.text(f"CamLabel{r}{c}", f"CAM {r * 4 + c + 1:02d}", (x - 0.15, D - 0.672, z + 0.16), 0.03, M["white"], align="LEFT")
b.box("Console", (0, D - 0.62, 0.62), (2.4, 0.5, 0.08), M["rack"], hotspot="monitors")
for k in range(10):
    b.box(f"Knob{k}", (-1.0 + k * 0.22, D - 0.75, 0.68), (0.05, 0.05, 0.04), M["chrome"])

# ------------------------------------------------------------------ door, schedule, clock, cabinet
DX = -2.45
b.box("DoorFrame", (DX, D - 0.02, 1.08), (1.0, 0.08, 2.2), M["rack"], hotspot="door")
b.box("Door", (DX, D - 0.05, 1.04), (0.86, 0.05, 2.08), M["door"], hotspot="door")
b.box("DoorPane", (DX, D - 0.085, 1.55), (0.45, 0.01, 0.5), M["pane"], hotspot="door")
b.cyl("DoorKnob", (DX + 0.33, D - 0.11, 1.0), 0.035, 0.06, M["brass"], rot=(math.radians(90), 0, 0))
b.cyl("CapHook", (DX + 0.75, D - 0.05, 1.75), 0.01, 0.12, M["chrome"], rot=(math.radians(90), 0, 0))
b.cyl("Cap", (DX + 0.75, D - 0.16, 1.68), 0.12, 0.09, M["cap"])
b.box("CapBrim", (DX + 0.75, D - 0.28, 1.64), (0.2, 0.1, 0.01), M["cap"])

SX = 1.95
b.box("Clipboard", (SX, D - 0.015, 1.45), (0.42, 0.02, 0.58), M["door"], hotspot="schedule", rot=(0, math.radians(2), 0))
b.box("SchedulePaper", (SX, D - 0.03, 1.42), (0.36, 0.005, 0.48), M["paper"], hotspot="schedule", rot=(0, math.radians(2), 0))
b.box("Clip", (SX, D - 0.035, 1.72), (0.12, 0.02, 0.05), M["chrome"])
for i, line in enumerate(["ROUNDS", "MORN   desk", "AFTN   floors", "EVE    desk", "NIGHT  desk"]):
    b.text(f"Sched{i}", line, (SX - 0.15, D - 0.034, 1.6 - i * 0.075), 0.035 if i else 0.045, M["ink"], align="LEFT", hotspot="schedule")
b.cyl("Clock", (SX, D - 0.02, 2.3), 0.17, 0.04, M["rack"], rot=(math.radians(90), 0, 0))
b.cyl("ClockFace", (SX, D - 0.045, 2.3), 0.15, 0.01, M["clockFace"], rot=(math.radians(90), 0, 0))
b.box("HourHand", (SX - 0.03, D - 0.055, 2.3), (0.08, 0.005, 0.012), M["ink"], rot=(0, math.radians(-10), 0))
b.box("MinuteHand", (SX, D - 0.056, 2.35), (0.008, 0.005, 0.12), M["ink"], rot=(0, math.radians(-20), 0))
b.box("NoSmoking", (-1.6, D - 0.015, 2.25), (0.5, 0.01, 0.18), M["redSign"])
b.text("NoSmokingText", "NO SMOKING", (-1.6, D - 0.022, 2.25), 0.07, M["white"])
b.box("Cabinet", (2.85, D - 0.35, 0.68), (0.5, 0.6, 1.36), M["deskMetal"], bevel=0.01)
for k in range(3):
    b.box(f"CabDrawer{k}", (2.85, D - 0.66, 0.25 + k * 0.42), (0.44, 0.01, 0.36), M["deskMetal"])
    b.box(f"CabHandle{k}", (2.85, D - 0.68, 0.38 + k * 0.42), (0.14, 0.02, 0.025), M["chrome"])

# empty office chair behind the desk
b.cyl("ChairSeat", (-0.35, 0.75, 0.48), 0.26, 0.08, M["chairFab"])
b.box("ChairBack", (-0.35, 1.0, 0.85), (0.44, 0.06, 0.55), M["chairFab"], bevel=0.04, rot=(math.radians(-8), 0, 0))
b.cyl("ChairPost", (-0.35, 0.75, 0.25), 0.03, 0.45, M["chrome"])
for k in range(5):
    a = k / 5 * math.tau
    b.box(f"ChairLeg{k}", (-0.35 + math.cos(a) * 0.18, 0.75 + math.sin(a) * 0.18, 0.04), (0.36, 0.04, 0.03), M["chrome"], rot=(0, 0, a))

# ------------------------------------------------------------------ desk (front layer)
DKX, DKY = -0.1, -0.15
b.box("DeskTop", (DKX, DKY, 0.76), (2.1, 0.85, 0.04), M["deskMetal"], coll="front", bevel=0.01)
b.box("DeskFront", (DKX, DKY - 0.4, 0.4), (2.05, 0.03, 0.68), M["deskMetal"], coll="front")
b.box("DeskPedL", (DKX - 0.78, DKY, 0.38), (0.5, 0.8, 0.74), M["deskMetal"], coll="front")
b.box("DeskPedR", (DKX + 0.78, DKY, 0.38), (0.5, 0.8, 0.74), M["deskMetal"], coll="front")
for k in range(3):
    b.box(f"DeskDrawer{k}", (DKX + 0.78, DKY - 0.405, 0.15 + k * 0.22), (0.42, 0.01, 0.18), M["deskMetal"], coll="front")
LB = (DKX + 0.05, DKY + 0.05, 0.79)
b.box("LogCover", LB, (0.62, 0.42, 0.02), M["binder"], coll="front", hotspot="log", rot=(0, 0, math.radians(-6)))
b.box("LogPages", (LB[0], LB[1], LB[2] + 0.014), (0.58, 0.38, 0.01), M["paper"], coll="front", hotspot="log", rot=(0, 0, math.radians(-6)))
for i in range(6):
    b.box(f"LogLine{i}", (LB[0] - 0.05 + (i % 2) * 0.02, LB[1] + 0.13 - i * 0.05, LB[2] + 0.02), (0.4, 0.008, 0.001), M["ink"], coll="front", rot=(0, 0, math.radians(-6)))
b.cyl("Mug", (DKX + 0.65, DKY + 0.1, 0.83), 0.045, 0.1, M["mug"], coll="front")
b.cyl("Flashlight", (DKX - 0.6, DKY - 0.05, 0.8), 0.03, 0.42, M["black"], coll="front", rot=(0, math.radians(90), math.radians(15)))
b.box("Radio", (DKX - 0.25, DKY + 0.2, 0.86), (0.08, 0.05, 0.18), M["black"], coll="front", bevel=0.01)
b.cyl("RadioAntenna", (DKX - 0.23, DKY + 0.2, 1.02), 0.006, 0.14, M["black"], coll="front")
b.box("DeskPhone", (DKX + 0.6, DKY + 0.28, 0.81), (0.22, 0.18, 0.08), M["black"], coll="front", bevel=0.02)

b.mark("pruitt", (1.15, 1.2, 0.0), 1.78)

# ------------------------------------------------------------------ camera + lights
b.camera((0.0, -3.1, 1.65), (83, 0, 0), lens=24)
b.light("Panel", "AREA", (0, 0.6, H - 0.05), 110, (0.85, 0.95, 1.0), "night", size=1.1)
b.light("MonitorGlow", "AREA", (0, D - 0.9, 1.6), 45, (0.55, 0.75, 0.9), "night", size=2.4, rot=(math.radians(90), 0, 0))
b.light("Fill", "AREA", (0, -3.6, 2.0), 15, (1.0, 0.85, 0.7), "night", size=2.0, rot=(math.radians(90), 0, 0))
b.sky["night"] = ((0, 0, 0), 0.0)

b.render([{"name": "any", "day": False}])
