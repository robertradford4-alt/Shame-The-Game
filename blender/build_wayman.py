"""Wayman's spot: the back room of a laundromat that never washes anything.
Night only, one bare bulb, tinfoil on the window, a conspiracy wall.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_wayman.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("wayman", seed=33)
M = b.M
P = b.principled


def foil(name):
    """Crinkled tinfoil: metal with a noisy bump."""
    m = P(name, (0.75, 0.75, 0.76), rough=0.25, metal=1.0)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 40.0
    nz.inputs["Detail"].default_value = 6.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.6
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


M.update({
    "wall": b.grime("Wall", (0.3, 0.36, 0.3), (0.13, 0.15, 0.12), scale=2.5, rough=0.8),
    "floor": b.grime("Linoleum", (0.22, 0.2, 0.16), (0.08, 0.07, 0.06), scale=6, rough=0.4),
    "ceiling": b.grime("Ceiling", (0.4, 0.38, 0.33), (0.2, 0.19, 0.16), scale=3),
    "washer": P("Washer", (0.75, 0.73, 0.66), rough=0.35),
    "washerPanel": P("WasherPanel", (0.5, 0.48, 0.42), rough=0.4),
    "washerGlass": P("WasherGlass", (0.08, 0.12, 0.14), rough=0.05),
    "foil": foil("Tinfoil"),
    "poster": P("Poster", (0.85, 0.7, 0.1), rough=0.8),
    "photo": P("Photo", (0.7, 0.68, 0.6), rough=0.6),
    "string": P("RedString", (0.6, 0.02, 0.02), rough=0.7),
    "couch": P("Couch", (0.3, 0.08, 0.28), rough=0.85),
    "crate": b.wood("Crate", (0.15, 0.09, 0.04), (0.3, 0.2, 0.1), stretch=14, axis=(0.07, 1, 1)),
    "bulb": P("Bulb", (1, 1, 1), emit=(1.0, 0.82, 0.55), strength=25.0),
    "tvCase": P("TVCase", (0.25, 0.17, 0.1), rough=0.5),
    "static": P("Static", (1, 1, 1), emit=(0.75, 0.85, 0.95), strength=1.2),
    "basket": P("Basket", (0.1, 0.25, 0.55), rough=0.5),
    "laundry": P("Laundry", (0.75, 0.72, 0.65), rough=0.9),
    "neon": P("Neon", (0.2, 0.6, 1.0), emit=(0.25, 0.65, 1.0), strength=8.0),
    "box": P("Cardboard", (0.45, 0.32, 0.18), rough=0.9),
})

D, H, W = 2.5, 2.6, 3.2
# ------------------------------------------------------------------ shell
b.box("Floor", (0, -0.5, -0.05), (2 * W, 6, 0.1), M["floor"])
b.box("Ceiling", (0, -0.5, H + 0.05), (2 * W, 6, 0.1), M["ceiling"])
b.box("BackWall", (0, D + 0.1, H / 2), (2 * W, 0.2, H), M["wall"])
b.box("RightWall", (W + 0.1, -0.5, H / 2), (0.2, 6, H), M["wall"])
# left wall with a doorway out to the laundromat (blue neon spills in)
b.box("LeftWallBack", (-W - 0.1, 1.6, H / 2), (0.2, 1.8, H), M["wall"])
b.box("LeftWallFront", (-W - 0.1, -1.9, H / 2), (0.2, 3.2, H), M["wall"])
b.box("LeftWallHead", (-W - 0.1, 0.2, 2.35), (0.2, 1.0, 0.5), M["wall"])
b.box("FrontRoomNeon", (-W - 1.2, 0.2, 1.8), (0.05, 0.8, 0.12), M["neon"])
b.text("NeonText", "WASH & DRY", (-W - 1.15, 0.2, 1.6), 0.12, M["neon"], rot=(math.radians(90), 0, math.radians(-90)))

# ------------------------------------------------------------------ washing machines along the back wall
for k in range(4):
    x = -2.75 + k * 0.68
    b.box(f"Washer{k}", (x, D - 0.35, 0.45), (0.64, 0.6, 0.9), M["washer"], hotspot="machines", bevel=0.02)
    b.box(f"WasherPanel{k}", (x, D - 0.55, 0.85), (0.6, 0.22, 0.1), M["washerPanel"], hotspot="machines")
    b.torus(f"WasherRing{k}", (x, D - 0.66, 0.45), 0.2, 0.025, M["chrome"], rot=(math.radians(90), 0, 0), hotspot="machines")
    b.cyl(f"WasherDoor{k}", (x, D - 0.66, 0.45), 0.19, 0.02, M["washerGlass"], rot=(math.radians(90), 0, 0), hotspot="machines")
    if k == 2:   # number three, on spin since 1989
        b.cyl(f"WasherLaundry{k}", (x, D - 0.62, 0.42), 0.15, 0.02, M["laundry"], rot=(math.radians(90), 0, 0))
    b.cyl(f"WasherKnob{k}", (x + 0.18, D - 0.67, 0.85), 0.03, 0.03, M["chrome"], rot=(math.radians(90), 0, 0))
b.box("OutOfOrder", (-2.07, D - 0.66, 0.68), (0.25, 0.005, 0.12), M["paper"])
b.text("OutOfOrderText", "OUT OF ORDER", (-2.07, D - 0.666, 0.68), 0.03, M["inkRed"])

# ------------------------------------------------------------------ conspiracy wall
PX = 0.55
b.box("Poster", (PX, D - 0.01, 1.7), (0.7, 0.01, 0.95), M["poster"], hotspot="poster", rot=(0, math.radians(2), 0))
for i, line in enumerate(("THEY", "ARE", "LISTENING")):
    b.text(f"PosterText{i}", line, (PX, D - 0.02, 2.0 - i * 0.24), 0.17 if i < 2 else 0.12, M["ink"], hotspot="poster", rot=(math.radians(90), math.radians(2), 0))
pins = []
for k in range(7):
    x = PX - 1.2 + random.uniform(-0.3, 0.3) + (k % 2) * 2.3
    z = 1.3 + random.uniform(0, 0.9)
    b.box(f"Clipping{k}", (x, D - 0.012, z), (0.22, 0.005, 0.28), M["photo"], hotspot="poster", rot=(0, random.uniform(-0.1, 0.1), 0))
    pins.append((x, D - 0.03, z + 0.12))
for i in range(len(pins) - 1):
    a, c = pins[i], pins[i + 1]
    b.curve(f"String{i}", [a, ((a[0] + c[0]) / 2, D - 0.04, (a[2] + c[2]) / 2 - 0.08), c], M["string"], radius=0.004, hotspot="poster")

# ------------------------------------------------------------------ tinfoil window
WX, WZ = 2.3, 1.85
b.box("WindowFrame", (WX, D - 0.02, WZ), (0.95, 0.08, 0.7), M["trim"], hotspot="window")
b.box("WindowFoil", (WX, D - 0.07, WZ), (0.85, 0.02, 0.6), M["foil"], hotspot="window")
for k in range(4):
    b.box(f"Tape{k}", (WX + (k - 1.5) * 0.25, D - 0.085, WZ + 0.31), (0.12, 0.005, 0.04), M["paper"])

# ------------------------------------------------------------------ couch, crate seat, TV, clutter
CX = 2.0
b.box("CouchSeat", (CX, 1.6, 0.35), (1.8, 0.8, 0.3), M["couch"], hotspot="couch", bevel=0.06)
b.box("CouchBack", (CX, 2.0, 0.75), (1.8, 0.22, 0.6), M["couch"], hotspot="couch", bevel=0.08)
for sx in (-1, 1):
    b.box(f"CouchArm{sx}", (CX + sx * 0.88, 1.6, 0.55), (0.2, 0.8, 0.45), M["couch"], hotspot="couch", bevel=0.07)
b.box("CouchBlanket", (CX + 0.35, 1.5, 0.52), (0.6, 0.6, 0.06), M["laundry"], bevel=0.03, rot=(0, 0, 0.3))
b.box("SeatCrate", (0.35, 0.95, 0.22), (0.5, 0.45, 0.44), M["crate"], bevel=0.01)
b.mark("wayman", (0.35, 0.75, 0.0), 1.32)

# TV on a crate, showing static, and a laundry basket (front layer)
TX, TY = -1.35, -0.2
b.box("TVCrate", (TX, TY, 0.25), (0.6, 0.5, 0.5), M["crate"], coll="front", bevel=0.01)
b.box("TV", (TX, TY, 0.72), (0.55, 0.45, 0.44), M["tvCase"], coll="front", bevel=0.03)
b.box("TVScreen", (TX + 0.05, TY - 0.226, 0.74), (0.34, 0.01, 0.28), M["static"], coll="front")
b.cyl("Antenna1", (TX - 0.05, TY, 1.05), 0.005, 0.5, M["chrome"], coll="front", rot=(0, math.radians(25), 0))
b.cyl("Antenna2", (TX + 0.05, TY, 1.05), 0.005, 0.5, M["chrome"], coll="front", rot=(0, math.radians(-25), 0))
b.cyl("Basket", (-2.25, 0.15, 0.2), 0.32, 0.4, M["basket"], coll="front", r2=0.28)
b.sphere("BasketLaundry", (-2.25, 0.15, 0.38), 0.3, M["laundry"], coll="front", scale=(1, 1, 0.45))
for k in range(3):
    b.box(f"Box{k}", (2.6 + k * 0.05, -0.6, 0.2 + k * 0.4), (0.55, 0.45, 0.4), M["box"], rot=(0, 0, 0.15 * k), bevel=0.01)

# ------------------------------------------------------------------ the bulb
b.cyl("BulbCord", (0.1, 0.6, 2.25), 0.005, 0.7, M["black"])
b.sphere("Bulb", (0.1, 0.6, 1.86), 0.06, M["bulb"], scale=(1, 1, 1.3))

b.camera((0.0, -3.2, 1.55), (86, 0, 0), lens=24)
b.light("BulbLight", "POINT", (0.1, 0.6, 1.86), 110, (1.0, 0.78, 0.48), "night", radius=0.05)
b.light("NeonSpill", "AREA", (-W + 0.2, 0.2, 1.5), 40, (0.25, 0.6, 1.0), "night", size=1.0, rot=(0, math.radians(-90), 0))
b.light("TVGlow", "AREA", (TX + 0.05, TY - 0.5, 0.75), 6, (0.7, 0.8, 1.0), "night", size=0.4, rot=(math.radians(90), 0, 0))
b.light("Fill", "AREA", (0, -3.6, 1.8), 8, (1.0, 0.8, 0.6), "night", size=2.0, rot=(math.radians(90), 0, 0))
b.light("FoilCatch", "AREA", (WX - 0.6, D - 1.2, 1.2), 18, (1.0, 0.8, 0.55), "night", size=0.6, target=(WX, D, WZ))
b.sky["night"] = ((0, 0, 0), 0.0)

b.render([{"name": "any", "day": False}])
