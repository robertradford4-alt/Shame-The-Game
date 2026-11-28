"""Valentin & Co., jeweler on Rodeo Drive. Cream and gold, black marble, lit glass cases.
Open Afternoon (day) and Evening (night).

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_valentin.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("valentin", seed=21)
M = b.M
P = b.principled
M.update({
    "floor": b.marble("BlackMarble", (0.018, 0.018, 0.02), (0.09, 0.085, 0.08), scale=0.6, rough=0.05),
    "wall": P("CreamWall", (0.78, 0.72, 0.6), rough=0.7),
    "panel": P("WallPanel", (0.72, 0.66, 0.54), rough=0.5),
    "gold": P("Gold", (0.85, 0.62, 0.25), rough=0.2, metal=1.0),
    "lacquer": P("BlackLacquer", (0.01, 0.01, 0.012), rough=0.08),
    "velvet": P("Velvet", (0.05, 0.02, 0.06), rough=0.8),
    "caseLight": P("CaseLight", (1, 1, 1), emit=(1.0, 0.95, 0.85), strength=6.0),
    "diamond": P("Diamond", (1, 1, 1), rough=0.0, transmission=1.0),
    "sparkle": P("Sparkle", (1, 1, 1), emit=(0.9, 0.95, 1.0), strength=3.0),
    "ceiling": P("Ceiling", (0.75, 0.7, 0.6), rough=0.9),
    "downlight": P("Downlight", (1, 1, 1), emit=(1.0, 0.9, 0.75), strength=10.0),
    "doorwood": b.wood("DoorWood", (0.55, 0.48, 0.38), (0.68, 0.6, 0.48), stretch=18, axis=(1, 1, 0.06)),
    "chair": P("ChairSilk", (0.62, 0.52, 0.38), rough=0.6),
    "rose": P("Rose", (0.5, 0.02, 0.05), rough=0.6),
    "bust": P("BustVelvet", (0.03, 0.03, 0.035), rough=0.85),
    "street": P("Street", (0.2, 0.2, 0.22), rough=0.5),
    "storefront": b.window_grid("Storefronts", (0.5, 0.45, 0.38), (1.0, 0.8, 0.5), 1.0, cell=(1.5, 0.6, 0.5), density=0.4),
    "trunk": P("Trunk", (0.25, 0.2, 0.15), rough=0.9),
})
b.emit_by_time += [(M["downlight"], 4.0, 10.0), (M["storefront"], 0.0, 1.2)]
b.sky["day"] = ((0.6, 0.75, 0.98), 1.4)
b.sky["night"] = ((0.18, 0.1, 0.2), 0.7)    # dusk on Rodeo Drive

D, H, W = 3.5, 3.4, 4.0
# ------------------------------------------------------------------ shell
b.box("Floor", (0, 0, -0.05), (2 * W, 9, 0.1), M["floor"])
b.box("Ceiling", (0, 0, H + 0.05), (2 * W, 9, 0.1), M["ceiling"])
b.box("BackWall", (0, D + 0.1, H / 2), (2 * W, 0.2, H), M["wall"])
b.box("RightWall", (W + 0.1, 0, H / 2), (0.2, 9, H), M["wall"])
# left wall is the storefront: glass between columns
for y in (-3.0, -0.6, 1.8, D):
    b.box(f"FrontColumn{y}", (-W - 0.1, y, H / 2), (0.25, 0.3, H), M["wall"])
b.box("FrontHeader", (-W - 0.1, 0, H - 0.3), (0.25, 9, 0.6), M["wall"])
b.box("FrontSill", (-W - 0.1, 0, 0.2), (0.25, 9, 0.4), M["lacquer"])
b.box("FrontGlass", (-W - 0.05, 0, 1.55), (0.02, 9, 2.3), M["pane"])
# Rodeo Drive outside: sidewalk, palms, shops across the street
b.box("Sidewalk", (-W - 3, 0, 0.0), (6, 20, 0.05), M["street"], coll="city")
b.box("ShopsAcross", (-W - 12, 0, 4), (0.5, 40, 8), M["storefront"], coll="city")
for k, y in enumerate((-5, 0.5, 6)):
    b.palm(f"RodeoPalm{k}", (-W - 2.5, y, 0), height=8, coll="city")

# wall panelling + gold pilasters + name
for x in (-3.0, -1.0, 1.0, 3.0):
    b.box(f"Pilaster{x}", (x, D - 0.02, H / 2), (0.14, 0.06, H), M["gold"])
for x in (-2.0, 0.0, 2.0):
    b.box(f"Panel{x}", (x, D - 0.01, 1.4), (1.6, 0.02, 2.0), M["panel"])
b.box("Cornice", (0, D - 0.06, H - 0.15), (2 * W, 0.12, 0.2), M["gold"])
b.text("ShopName", "VALENTIN  &  CO.", (0.0, D - 0.13, 2.85), 0.17, M["gold"], extrude=0.01)
b.text("ShopSub", "RODEO DRIVE   ·   SINCE 1962", (0.0, D - 0.13, 2.58), 0.07, M["lacquer"])

# ceiling downlights
for x in (-2.4, -0.8, 0.8, 2.4):
    for y in (-1.0, 1.4):
        b.cyl(f"Downlight{x}{y}", (x, y, H - 0.005), 0.07, 0.01, M["downlight"])

# ------------------------------------------------------------------ necklace niche (back wall, left)
NX = -2.0
b.box("NicheFrame", (NX, D - 0.06, 1.65), (1.1, 0.12, 1.25), M["gold"], hotspot="necklace")
b.box("NicheBack", (NX, D - 0.07, 1.65), (0.95, 0.12, 1.1), M["velvet"], hotspot="necklace")
b.box("NicheShelf", (NX, D - 0.25, 1.12), (0.95, 0.35, 0.04), M["gold"], hotspot="necklace")
b.cyl("BustNeck", (NX, D - 0.22, 1.45), 0.07, 0.5, M["bust"], hotspot="necklace")
b.sphere("BustChest", (NX, D - 0.22, 1.25), 0.22, M["bust"], scale=(1.3, 0.6, 0.8), hotspot="necklace")
for k in range(19):
    t = -1 + k / 9          # -1..1 across the necklace; it hangs lowest in the middle
    b.sphere(f"Pearl{k}", (NX + t * 0.15, D - 0.36 - (1 - t * t) * 0.03, 1.36 + 0.16 * t * t), 0.014, M["diamond"], segs=10, hotspot="necklace")
b.sphere("Pendant", (NX, D - 0.36, 1.33), 0.035, M["sparkle"], segs=12, hotspot="necklace")
b.light("NicheSpot", "SPOT", (NX, D - 0.9, 2.6), 60, (1.0, 0.95, 0.9), "room", spot=math.radians(25), target=(NX, D - 0.25, 1.4))

# ------------------------------------------------------------------ private door (back wall, right)
DX = 2.8
b.box("DoorFrame", (DX, D - 0.02, 1.15), (1.05, 0.08, 2.35), M["gold"], hotspot="door")
b.box("Door", (DX, D - 0.05, 1.1), (0.9, 0.05, 2.2), M["doorwood"], hotspot="door")
b.box("DoorPlaque", (DX, D - 0.085, 1.75), (0.5, 0.01, 0.12), M["lacquer"], hotspot="door")
b.text("DoorPlaqueText", "PRIVATE", (DX, D - 0.092, 1.75), 0.07, M["gold"], hotspot="door")
b.box("DoorHandle", (DX + 0.33, D - 0.1, 1.05), (0.03, 0.04, 0.3), M["gold"])


def ring(name, loc, coll, gem=True, hot=None):
    b.torus(name, loc, 0.025, 0.006, M["gold"], coll=coll, rot=(math.radians(90), 0, random.uniform(0, 3)), hotspot=hot)
    if gem:
        b.sphere(name + "Gem", (loc[0], loc[1], loc[2] + 0.03), 0.012, M["sparkle"], coll=coll, segs=8, hotspot=hot)


def vitrine(name, cx, cy, w, d, h, coll, hot):
    b.box(f"{name}Base", (cx, cy, h / 2 - 0.15), (w, d, h - 0.3), M["lacquer"], coll=coll, hotspot=hot, bevel=0.01)
    b.box(f"{name}Trim", (cx, cy, h - 0.3), (w + 0.02, d + 0.02, 0.03), M["gold"], coll=coll, hotspot=hot)
    b.box(f"{name}Velvet", (cx, cy, h - 0.28), (w - 0.06, d - 0.06, 0.02), M["velvet"], coll=coll, hotspot=hot)
    b.box(f"{name}Glass", (cx, cy, h - 0.12), (w, d, 0.32), M["pane"], coll=coll, hotspot=hot)
    b.box(f"{name}Light", (cx, cy, h + 0.04), (w - 0.1, d - 0.1, 0.01), M["caseLight"], coll=coll)
    n = int(w / 0.18)
    for k in range(n):
        ring(f"{name}Ring{k}", (cx - w / 2 + 0.12 + k * (w - 0.24) / max(1, n - 1), cy + random.uniform(-0.08, 0.08), h - 0.24), coll, gem=k % 3 != 1, hot=hot)


# ------------------------------------------------------------------ counter (front layer) + display case
vitrine("Counter", 0.3, 1.1, 2.6, 0.6, 1.05, "front", "counter")
vitrine("Case", -2.4, 0.1, 1.3, 0.55, 1.05, "front", "case")
b.cyl("Vase", (1.4, 1.1, 1.18), 0.06, 0.26, M["diamond"], coll="front")
for k in range(5):
    b.sphere(f"Rose{k}", (1.4 + random.uniform(-0.07, 0.07), 1.1 + random.uniform(-0.07, 0.07), 1.4 + random.uniform(0, 0.08)), 0.045, M["rose"], coll="front")
b.mark("celeste", (0.4, 1.8, 0.0), 1.7)

# sconces, orchids, rug, small chandelier
M["glow"] = P("SconceGlow", (1, 1, 1), emit=(1.0, 0.85, 0.6), strength=5.0)
for x in (-1.0, 1.0):
    b.box(f"Sconce{x}", (x, D - 0.12, 2.05), (0.16, 0.1, 0.3), M["glow"], bevel=0.03)
    b.box(f"SconcePlate{x}", (x, D - 0.06, 2.05), (0.2, 0.02, 0.4), M["gold"])
    b.light(f"SconceLight{x}", "POINT", (x, D - 0.3, 2.05), 25, (1.0, 0.8, 0.55), "room", radius=0.1)
M["orchid"] = P("Orchid", (0.85, 0.7, 0.85), rough=0.6)
for k, (x, y) in enumerate(((-3.4, 2.9), (1.75, 3.0))):
    b.cyl(f"OrchidPot{k}", (x, y, 0.35), 0.18, 0.7, M["lacquer"], r2=0.14)
    b.cyl(f"OrchidStem{k}", (x, y, 1.05), 0.01, 0.7, M["plant"])
    for j in range(6):
        b.sphere(f"Orchid{k}_{j}", (x + 0.05 * math.sin(j), y, 1.15 + j * 0.07), 0.04, M["orchid"], scale=(1, 0.4, 1))
    for j in range(4):
        b.box(f"OrchidLeaf{k}_{j}", (x, y, 0.75), (0.45, 0.08, 0.01), M["plant"], rot=(0.3, -0.4, j * 1.6))
M["rugCream"] = P("RugCream", (0.32, 0.26, 0.18), rough=0.95)
b.cyl("Rug", (0.25, 0.7, 0.008), 1.25, 0.016, M["rugCream"], verts=64)
b.torus("ChandRing", (0.3, 0.6, 2.9), 0.35, 0.015, M["gold"])
for k in range(16):
    a = k / 16 * math.tau
    b.sphere(f"ChandDrop{k}", (0.3 + math.cos(a) * 0.35, 0.6 + math.sin(a) * 0.35, 2.82), 0.025, M["glow"], segs=8)
b.cyl("ChandRod", (0.3, 0.6, 3.15), 0.01, 0.5, M["gold"])

# client chairs and a mirror column
for k, x in enumerate((2.2, 3.1)):
    b.box(f"ChairSeat{k}", (x, 0.2, 0.45), (0.55, 0.55, 0.12), M["chair"], bevel=0.04)
    b.box(f"ChairBack{k}", (x, 0.45, 0.8), (0.55, 0.08, 0.6), M["chair"], bevel=0.04)
    for dx in (-0.22, 0.22):
        for dy in (-0.22, 0.22):
            b.cyl(f"ChairLeg{k}{dx}{dy}", (x + dx, 0.2 + dy, 0.2), 0.02, 0.4, M["gold"])
b.box("Mirror", (W - 0.02, 1.8, 1.5), (0.02, 0.9, 2.0), M["chrome"])

# ------------------------------------------------------------------ camera + lights
b.camera((0.2, -3.4, 1.6), (86, 0, 7), lens=24)
for x in (-2.4, -0.8, 0.8, 2.4):
    for y in (-1.0, 1.4):
        b.light(f"Spot{x}{y}", "SPOT", (x, y, H - 0.05), 70, (1.0, 0.9, 0.78), "room", spot=math.radians(55), target=(x, y, 0))
b.light("CounterGlow", "AREA", (0.3, 1.1, 1.25), 25, (1.0, 0.95, 0.85), "room", size=2.4)
b.light("CaseGlow", "AREA", (-2.4, 0.1, 1.25), 12, (1.0, 0.95, 0.85), "room", size=1.2)
b.sun("D_Sun", (0.7, 0.3, -0.6), 4.5, (1.0, 0.92, 0.8))
b.light("D_Window", "AREA", (-W + 0.3, 0, 1.6), 400, (0.85, 0.9, 1.0), "day", size=5.0, rot=(0, math.radians(90), 0))
b.light("D_Ambient", "AREA", (0, 0, H - 0.1), 300, (1.0, 0.95, 0.88), "day", size=6.0)
b.light("N_Ambient", "AREA", (0, 0, H - 0.1), 70, (1.0, 0.85, 0.65), "night", size=6.0)
b.light("N_Dusk", "AREA", (-W + 0.3, 0, 1.6), 120, (0.9, 0.5, 0.6), "night", size=5.0, rot=(0, math.radians(90), 0))

b.render([{"name": "day", "day": True}, {"name": "night", "day": False}])
