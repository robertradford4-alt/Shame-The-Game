"""Pier 9, slip 9 (Chapter 3). Night only. A wooden dock in the front layer, black water, and Wayman's
cabin cruiser, the Lucky Static, with a TV glowing in the cabin and a note stuck in a porthole.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_pier.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("pier", seed=9)
M = b.M
P = b.principled

M.update({
    "water": P("Water", (0.004, 0.008, 0.014), rough=0.06, metal=0.35),
    "planks": b.planks("DockPlanks", (0.08, 0.06, 0.045), (0.2, 0.15, 0.1), rough=0.7),
    "piling": b.wood("Piling", (0.07, 0.05, 0.035), (0.15, 0.11, 0.07), stretch=6, axis=(0.1, 0.1, 1), rough=0.8),
    "hull": b.grime("Hull", (0.78, 0.76, 0.7), (0.4, 0.38, 0.33), scale=3, rough=0.4),
    "stripe": P("HullStripe", (0.05, 0.15, 0.35), rough=0.35),
    "cabin": b.grime("Cabin", (0.7, 0.68, 0.62), (0.35, 0.33, 0.3), scale=4, rough=0.45),
    "deck": b.wood("Teak", (0.2, 0.12, 0.06), (0.35, 0.22, 0.12), stretch=14, rough=0.5),
    "tvGlow": P("TVGlow", (0.5, 0.7, 1.0), emit=(0.45, 0.65, 1.0), strength=10.0),
    "lamp": P("DockLamp", (1, 0.8, 0.5), emit=(1.0, 0.72, 0.42), strength=16.0),
    "sign": P("SlipSign", (0.85, 0.82, 0.7), rough=0.6),
    "rope": P("Rope", (0.45, 0.38, 0.25), rough=0.9),
    "note": P("Note", (0.95, 0.93, 0.85), rough=0.9),
    "cityLights": P("FarLights", (1, 0.75, 0.4), emit=(1.0, 0.7, 0.35), strength=10.0),
    "sky": P("NightSky", (0.02, 0.03, 0.06), emit=(0.02, 0.03, 0.07), strength=1.0),
    "cushion": P("Cushion", (0.12, 0.2, 0.3), rough=0.8),
    "battery": P("Battery", (0.05, 0.05, 0.05), rough=0.5),
})

# ------------------------------------------------------------------ water, sky, the far shore
b.box("Water", (0, 8, -0.1), (40, 30, 0.1), M["water"])
b.box("Sky", (0, 22, 6), (60, 0.1, 16), M["sky"])
for k in range(40):
    x = -18 + k * 0.9 + random.uniform(-0.2, 0.2)
    b.sphere(f"FarLight{k}", (x, 20, 0.2 + random.uniform(0, 0.6)), 0.05, M["cityLights"])
for k in range(4):
    b.box(f"FarDock{k}", (-8 + k * 5.5, 6.5, 0.35), (3.5, 0.8, 0.1), M["planks"])

# ------------------------------------------------------------------ the boat, alongside the dock
BY = 2.0           # boat centerline (y)
BL = 6.2           # length along x
BX = 0.4
hull = b.box("Hull", (BX, BY, 0.35), (BL, 2.0, 1.0), M["hull"], hotspot="boat", bevel=0.12)
b.box("Bow", (BX + BL / 2 + 0.55, BY, 0.45), (1.6, 1.4, 0.8), M["hull"], rot=(0, 0, math.radians(45)), hotspot="boat", bevel=0.1)
b.box("Stripe", (BX + 0.3, BY - 1.005, 0.62), (BL + 0.6, 0.01, 0.1), M["stripe"])
b.text("BoatName", "LUCKY STATIC", (BX - 1.4, BY - 1.012, 0.35), 0.24, M["stripe"], hotspot="boat")
b.box("Deck", (BX, BY, 0.86), (BL - 0.2, 1.8, 0.04), M["deck"])
b.box("Gunwale", (BX, BY - 0.92, 0.95), (BL, 0.08, 0.14), M["cabin"])
# cabin with a doorway glowing blue from the TV, and a porthole with a note in it
CX = BX + 0.9
b.box("Cabin", (CX, BY + 0.1, 1.45), (2.6, 1.5, 1.15), M["cabin"], hotspot="cabin", bevel=0.05)
b.box("CabinRoof", (CX, BY + 0.1, 2.06), (2.8, 1.7, 0.08), M["cabin"], bevel=0.03)
b.box("CabinWindow", (CX + 0.45, BY - 0.66, 1.6), (1.0, 0.02, 0.45), M["pane"], hotspot="tv")
b.box("TVGlow", (CX + 0.45, BY - 0.2, 1.55), (0.45, 0.05, 0.35), M["tvGlow"], hotspot="tv")
b.box("TVSet", (CX + 0.45, BY - 0.15, 1.55), (0.55, 0.3, 0.45), M["black"], hotspot="tv")
b.box("CarBattery", (CX + 0.9, BY - 0.25, 1.15), (0.3, 0.2, 0.22), M["battery"], hotspot="tv")
b.torus("Porthole", (CX - 0.75, BY - 0.66, 1.55), 0.18, 0.03, M["chrome"], rot=(math.radians(90), 0, 0), hotspot="porthole")
b.cyl("PortholeGlass", (CX - 0.75, BY - 0.665, 1.55), 0.17, 0.01, M["pane"], rot=(math.radians(90), 0, 0), hotspot="porthole")
b.box("PortholeNote", (CX - 0.72, BY - 0.67, 1.5), (0.16, 0.005, 0.12), M["note"], rot=(0, math.radians(12), 0), hotspot="porthole")
# open cockpit at the stern with a bench seat (the bus ticket is on it)
b.box("Bench", (BX - 2.2, BY + 0.3, 1.1), (1.2, 0.5, 0.4), M["cushion"], hotspot="cockpit")
b.box("Ticket", (BX - 2.0, BY + 0.15, 1.31), (0.18, 0.08, 0.004), M["note"], rot=(0, 0, math.radians(20)), hotspot="cockpit")
b.torus("Wheel", (BX - 1.2, BY + 0.2, 1.4), 0.2, 0.02, M["steel"], rot=(math.radians(70), 0, 0))
b.curve("Rope1", [(BX - 2.9, BY - 0.95, 0.95), (BX - 3.0, BY - 1.4, 0.6), (BX - 3.1, 0.2, 0.42)], M["rope"], radius=0.02)

# ------------------------------------------------------------------ the dock (front layer), pilings, lamp, slip sign
b.box("DockFront", (0, -0.2, 0.38), (12, 1.6, 0.08), M["planks"], coll="front", hotspot="dock")
for k in range(7):
    x = -5.4 + k * 1.8
    b.cyl(f"Piling{k}", (x, 0.55, 0.3), 0.14, 1.6, M["piling"], coll="front")
b.cyl("Cleat", (BX - 3.1, 0.3, 0.46), 0.05, 0.08, M["steel"], coll="front")
b.cyl("SignPost", (2.9, 0.45, 1.0), 0.04, 1.3, M["piling"], coll="front", hotspot="sign")
b.box("SlipSign", (2.9, 0.4, 1.65), (0.5, 0.04, 0.4), M["sign"], coll="front", hotspot="sign")
b.text("SlipText", "SLIP 9", (2.9, 0.37, 1.6), 0.14, M["ink"], coll="front", hotspot="sign")

# ------------------------------------------------------------------ camera + light
b.camera((0.3, -3.4, 1.75), (80, 0, 0), lens=24)
b.light("N_Lamp", "POINT", (-2.6, 0.4, 2.8), 140, (1.0, 0.72, 0.42), "night", radius=0.1)
b.light("N_TV", "POINT", (CX + 0.45, BY - 0.5, 1.6), 20, (0.45, 0.65, 1.0), "night", radius=0.08)
b.light("N_Moon", "SUN", (0, 0, 10), 0.12, (0.55, 0.65, 1.0), "night", rot=(math.radians(60), 0, math.radians(20)))
b.light("N_Fill", "AREA", (0.3, -4.0, 2.2), 30, (0.6, 0.65, 0.85), "night", size=3, rot=(math.radians(90), 0, 0))
b.light("N_Rim", "AREA", (BX, BY + 3, 3.0), 60, (0.5, 0.6, 1.0), "night", size=5, rot=(math.radians(-120), 0, 0))
b.sky["night"] = ((0.0, 0.0, 0.0), 0.0)

b.render([{"name": "any", "day": False}])
