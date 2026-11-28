"""Belcourt Room 1114, Angela's room. Tidy (day / night) and tossed (night, for the closing cutscene).
The champagne glass is a separate prop layer so it can disappear once you take it.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_room1114.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("room1114", seed=14)
M = b.M
P = b.principled


def stripes(name, a, c, scale=9.0):
    m = b.principled(name, a, rough=0.8)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wv = nt.nodes.new("ShaderNodeTexWave")
    wv.wave_type = "BANDS"
    wv.bands_direction = "X"
    wv.inputs["Scale"].default_value = scale
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*a, 1)
    ramp.color_ramp.elements[1].color = (*c, 1)
    ramp.color_ramp.elements[0].position = 0.45
    ramp.color_ramp.elements[1].position = 0.55
    nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
    nt.links.new(wv.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    return m


M.update({
    "paper": stripes("Wallpaper", (0.16, 0.05, 0.08), (0.22, 0.08, 0.11)),
    "wainscot": P("Wainscot", (0.6, 0.55, 0.46), rough=0.5),
    "carpet": b.grime("Carpet", (0.12, 0.08, 0.06), (0.08, 0.05, 0.04), scale=40, rough=0.95),
    "ceiling": P("Ceiling", (0.6, 0.57, 0.5), rough=0.9),
    "wood": b.wood("DarkWood", (0.04, 0.02, 0.01), (0.11, 0.055, 0.028), axis=(0.07, 1, 1)),
    "doorwood": b.wood("DoorWood", (0.06, 0.03, 0.015), (0.12, 0.065, 0.034), stretch=18, axis=(1, 1, 0.06)),
    "velvet": P("Velvet", (0.22, 0.03, 0.08), rough=0.7),
    "sheer": P("Sheer", (0.9, 0.88, 0.82), rough=0.8, alpha=0.45),
    "spread": P("Bedspread", (0.3, 0.05, 0.1), rough=0.85),
    "linen": P("Linen", (0.88, 0.86, 0.8), rough=0.85),
    "mirror": P("Mirror", (0.85, 0.87, 0.9), rough=0.03, metal=1.0),
    "lipstick": P("Lipstick", (0.3, 0.02, 0.07), rough=0.4),
    "shade": P("LampShade", (0.9, 0.82, 0.65), rough=0.8, emit=(1.0, 0.75, 0.45), strength=1.5),
    "ice": P("IceBucket", (0.75, 0.76, 0.78), rough=0.15, metal=1.0),
    "bottle": P("Bottle", (0.02, 0.08, 0.03), rough=0.05),
    "foil": P("Foil", (0.75, 0.6, 0.2), rough=0.3, metal=1.0),
    "bubbly": P("Champagne", (0.95, 0.85, 0.5), rough=0.05, transmission=0.85),
    "ribbon": P("Ribbon", (0.95, 0.95, 0.92), rough=0.5),
    "closetDark": P("ClosetDark", (0.03, 0.02, 0.02), rough=0.9),
    "chairFab": P("ChairFabric", (0.55, 0.45, 0.3), rough=0.8),
})
b.emit_by_time += [(M["shade"], 0.4, 1.5), (M["cityNight"], 0.0, 1.6)]

D, H, W = 2.8, 2.9, 3.3
# ------------------------------------------------------------------ shell
b.box("Floor", (0, 0, -0.05), (2 * W, 7, 0.1), M["carpet"])
b.box("Ceiling", (0, 0, H + 0.05), (2 * W, 7, 0.1), M["ceiling"])
WX0, WX1, WZ0, WZ1 = -1.55, -0.25, 0.85, 2.4
b.box("BackL", ((-W + WX0) / 2, D + 0.1, H / 2), (WX0 + W, 0.2, H), M["paper"])
b.box("BackR", ((W + WX1) / 2, D + 0.1, H / 2), (W - WX1, 0.2, H), M["paper"])
b.box("BackB", ((WX0 + WX1) / 2, D + 0.1, WZ0 / 2), (WX1 - WX0, 0.2, WZ0), M["paper"])
b.box("BackT", ((WX0 + WX1) / 2, D + 0.1, (WZ1 + H) / 2), (WX1 - WX0, 0.2, H - WZ1), M["paper"])
for sx in (-1, 1):
    b.box(f"Side{sx}", (sx * (W + 0.1), 0, H / 2), (0.2, 7, H), M["paper"])
    b.box(f"SideWainscot{sx}", (sx * (W - 0.01), 0, 0.45), (0.03, 7, 0.9), M["wainscot"])
b.box("Wainscot", (0, D - 0.01, 0.45), (2 * W, 0.03, 0.9), M["wainscot"])
b.box("ChairRail", (0, D - 0.03, 0.91), (2 * W, 0.05, 0.04), M["wood"])
b.box("Crown", (0, D - 0.04, H - 0.06), (2 * W, 0.08, 0.12), M["wainscot"])

# ------------------------------------------------------------------ window + drapes + city
for nm, c, sz in (("T", ((WX0 + WX1) / 2, D + 0.02, WZ1 + 0.03), (WX1 - WX0 + 0.12, 0.1, 0.06)), ("B", ((WX0 + WX1) / 2, D + 0.02, WZ0 - 0.03), (WX1 - WX0 + 0.12, 0.1, 0.06)),
                   ("L", (WX0 - 0.03, D + 0.02, (WZ0 + WZ1) / 2), (0.06, 0.1, WZ1 - WZ0)), ("R", (WX1 + 0.03, D + 0.02, (WZ0 + WZ1) / 2), (0.06, 0.1, WZ1 - WZ0))):
    b.box(f"WinFrame{nm}", c, sz, M["wood"], hotspot="window")
b.box("WinPane", ((WX0 + WX1) / 2, D + 0.06, (WZ0 + WZ1) / 2), (WX1 - WX0, 0.01, WZ1 - WZ0), M["pane"], hotspot="window")
b.box("WinMullion", ((WX0 + WX1) / 2, D - 0.0, (WZ0 + WZ1) / 2), (0.04, 0.04, WZ1 - WZ0), M["wood"], hotspot="window")
b.box("WinSill", ((WX0 + WX1) / 2, D - 0.08, WZ0 - 0.03), (WX1 - WX0 + 0.2, 0.16, 0.04), M["wainscot"], hotspot="window")
for sx, x0 in ((-1, WX0 - 0.2), (1, WX1 + 0.2)):
    for k in range(6):
        b.cyl(f"Drape{sx}{k}", (x0 + sx * (k * 0.06 - 0.12), D - 0.12 - (k % 2) * 0.04, 1.35), 0.05, 2.7, M["velvet"])
b.cyl("CurtainRod", ((WX0 + WX1) / 2, D - 0.12, 2.72), 0.015, 2.2, M["brass"], rot=(0, math.radians(90), 0))
b.skyline(y0=D + 10, zbase=-8.0, hmin=6, hmax=16)
b.sky["day"] = ((0.5, 0.68, 0.95), 1.2)

# ------------------------------------------------------------------ door
DX = -2.75
b.box("DoorFrame", (DX, D - 0.02, 1.1), (0.98, 0.08, 2.25), M["wainscot"], hotspot="door")
b.box("Door", (DX, D - 0.05, 1.06), (0.84, 0.05, 2.12), M["doorwood"], hotspot="door")
b.cyl("DoorKnob", (DX + 0.32, D - 0.1, 1.0), 0.035, 0.06, M["brass"], rot=(math.radians(90), 0, 0))
b.box("DoNotDisturb", (DX + 0.32, D - 0.09, 0.82), (0.08, 0.01, 0.2), M["paper"], coll="tidy")

# ------------------------------------------------------------------ dresser + mirror
MX = 0.9
b.box("Dresser", (MX, D - 0.3, 0.42), (1.35, 0.5, 0.84), M["wood"], bevel=0.01)
b.box("DresserTop", (MX, D - 0.3, 0.86), (1.42, 0.55, 0.04), M["wood"])
for r in range(3):
    for c in range(2):
        b.box(f"Drawer{r}{c}", (MX - 0.33 + c * 0.66, D - 0.57, 0.15 + r * 0.25), (0.6, 0.03, 0.2), M["wood"], coll="tidy")
        b.box(f"Pull{r}{c}", (MX - 0.33 + c * 0.66, D - 0.595, 0.17 + r * 0.25), (0.12, 0.02, 0.025), M["brass"], coll="tidy")
b.torus("MirrorFrame", (MX, D - 0.05, 1.72), 0.42, 0.04, M["brass"], rot=(math.radians(90), 0, 0), hotspot="mirror").scale = (1, 1.35, 1)
b.cyl("MirrorGlass", (MX, D - 0.04, 1.72), 0.41, 0.01, M["mirror"], rot=(math.radians(90), 0, 0), hotspot="mirror").scale = (1, 1.35, 1)
b.box("Perfume", (MX - 0.4, D - 0.3, 0.93), (0.06, 0.06, 0.1), M["glass"], coll="tidy")
b.box("JewelBox", (MX + 0.35, D - 0.3, 0.92), (0.2, 0.14, 0.08), M["velvet"], coll="tidy")
# lipstick on the mirror (only after the room is tossed)
b.text("MirrorNumber", "555-0142", (MX, D - 0.065, 1.85), 0.12, M["lipstick"], coll="tossed")
b.text("MirrorNote", "Still can't stay out of trouble", (MX, D - 0.065, 1.62), 0.045, M["lipstick"], coll="tossed")

# ------------------------------------------------------------------ closet (doors open, nearly empty)
CX0, CX1 = 2.0, 3.1
b.box("ClosetBack", ((CX0 + CX1) / 2, D + 0.05, 1.1), (CX1 - CX0, 0.05, 2.2), M["closetDark"], hotspot="closet")
b.box("ClosetFrame", ((CX0 + CX1) / 2, D - 0.02, 2.24), (CX1 - CX0 + 0.1, 0.08, 0.08), M["wainscot"], hotspot="closet")
for sx, x in ((-1, CX0), (1, CX1)):
    b.box(f"ClosetDoor{sx}", (x - sx * 0.05 + sx * 0.12, D - 0.32, 1.08), (0.04, 0.55, 2.1), M["doorwood"], hotspot="closet", rot=(0, 0, sx * math.radians(25)))
b.cyl("ClosetRod", ((CX0 + CX1) / 2, D - 0.15, 1.9), 0.012, CX1 - CX0, M["chrome"], rot=(0, math.radians(90), 0), hotspot="closet")


def hanger(name, x, coll, ribbon=False, lying=None):
    if lying:
        lx, ly, rot = lying
        pts = [(lx - 0.2, ly, 0.01), (lx, ly + 0.12, 0.01), (lx + 0.2, ly, 0.01)]
        b.poly_curve(name, pts, M["chrome"], coll=coll, radius=0.004)
        return
    pts = [(x - 0.2, D - 0.15, 1.72), (x, D - 0.15, 1.86), (x + 0.2, D - 0.15, 1.72)]
    b.poly_curve(name, pts, M["chrome"], coll=coll, radius=0.004, hotspot="closet")
    b.curve(name + "Hook", [(x, D - 0.15, 1.86), (x, D - 0.15, 1.92), (x + 0.02, D - 0.15, 1.9)], M["chrome"], coll=coll, radius=0.004)
    if ribbon:
        b.box(name + "Ribbon", (x + 0.12, D - 0.15, 1.6), (0.02, 0.005, 0.22), M["ribbon"], coll=coll, hotspot="closet", rot=(0, 0.2, 0))


for k, x in enumerate((2.25, 2.5, 2.75)):
    hanger(f"Hanger{k}", x, "tidy", ribbon=(k == 2))
for k, (x, y) in enumerate(((2.3, 1.6), (2.7, 1.2), (1.9, 1.0))):
    hanger(f"HangerFloor{k}", 0, "tossed", lying=(x, y, k))

# ------------------------------------------------------------------ bed (headboard on the right wall)
BX0, BX1, BY0, BY1 = 1.45, W, 0.25, 1.95
b.box("Headboard", (W - 0.05, (BY0 + BY1) / 2, 0.9), (0.08, BY1 - BY0 + 0.1, 1.2), M["velvet"], hotspot="bed", bevel=0.03)
b.box("BedFrame", ((BX0 + BX1) / 2, (BY0 + BY1) / 2, 0.2), (BX1 - BX0, BY1 - BY0, 0.3), M["wood"], hotspot="bed")
mattress = b.box("Mattress", ((BX0 + BX1) / 2, (BY0 + BY1) / 2, 0.47), (BX1 - BX0 - 0.05, BY1 - BY0 - 0.05, 0.25), M["linen"], hotspot="bed", bevel=0.05)
b.box("Spread", ((BX0 + BX1) / 2 - 0.15, (BY0 + BY1) / 2, 0.61), (BX1 - BX0 - 0.25, BY1 - BY0 + 0.06, 0.04), M["spread"], coll="tidy", hotspot="bed", bevel=0.02)
b.box("SpreadDrop", (BX0 + 0.02, (BY0 + BY1) / 2, 0.4), (0.04, BY1 - BY0 + 0.06, 0.4), M["spread"], coll="tidy", hotspot="bed")
for k, y in enumerate((BY0 + 0.45, BY1 - 0.45)):
    b.box(f"Pillow{k}", (W - 0.35, y, 0.7), (0.4, 0.7, 0.16), M["linen"], coll="tidy", hotspot="bed", bevel=0.06)
b.cyl("NightLampBase", (MX + 0.5, D - 0.3, 1.03), 0.06, 0.3, M["brass"], coll="tidy")
b.cyl("NightLampShade", (MX + 0.5, D - 0.3, 1.27), 0.17, 0.22, M["shade"], coll="tidy", r2=0.11)

# ------------------------------------------------------------------ side table, ice bucket, the glass
TX, TY = -1.85, 0.6
b.cyl("SideTable", (TX, TY, 0.6), 0.32, 0.04, M["wood"])
b.cyl("SideTablePost", (TX, TY, 0.3), 0.04, 0.6, M["brass"])
b.cyl("SideTableFoot", (TX, TY, 0.02), 0.22, 0.03, M["brass"])
b.cyl("IceBucket", (TX + 0.08, TY + 0.1, 0.75), 0.1, 0.26, M["ice"], hotspot="bucket", r2=0.12)
b.cyl("Bottle", (TX + 0.08, TY + 0.1, 0.92), 0.04, 0.34, M["bottle"], hotspot="bucket", rot=(math.radians(-15), 0, 0), coll="tidy")
b.cyl("BottleFoil", (TX + 0.08, TY + 0.05, 1.1), 0.025, 0.08, M["foil"], coll="tidy", rot=(math.radians(-15), 0, 0))
GX, GY = TX - 0.14, TY - 0.08
glass = [
    b.cyl("GlassBowl", (GX, GY, 0.83), 0.04, 0.16, M["glass"], coll="props", r2=0.045, hotspot="glass"),
    b.cyl("GlassStem", (GX, GY, 0.68), 0.006, 0.14, M["glass"], coll="props", hotspot="glass"),
    b.cyl("GlassFoot", (GX, GY, 0.625), 0.035, 0.01, M["glass"], coll="props", hotspot="glass"),
    b.cyl("GlassChampagne", (GX, GY, 0.79), 0.03, 0.07, M["bubbly"], coll="props", hotspot="glass"),
    b.box("GlassLipstick", (GX, GY - 0.044, 0.9), (0.03, 0.005, 0.012), M["lipstick"], coll="props", hotspot="glass"),
]
# armchair by the window
b.box("ArmchairSeat", (-0.95, 1.4, 0.4), (0.7, 0.7, 0.2), M["chairFab"], coll="tidy", bevel=0.05)
b.box("ArmchairBack", (-0.95, 1.72, 0.8), (0.7, 0.15, 0.65), M["chairFab"], coll="tidy", bevel=0.05)
b.box("ArmchairBase", (-0.95, 1.4, 0.15), (0.66, 0.66, 0.3), M["velvet"], coll="tidy", bevel=0.03)

# ------------------------------------------------------------------ the tossed room
random.seed(99)
b.box("MattressAskew", ((BX0 + BX1) / 2 - 0.25, (BY0 + BY1) / 2 - 0.2, 0.52), (BX1 - BX0 - 0.05, BY1 - BY0 - 0.05, 0.25), M["linen"], coll="tossed",
      rot=(math.radians(8), math.radians(-6), math.radians(14)), bevel=0.05)
b.box("SpreadFloor", (0.6, 0.3, 0.06), (1.4, 1.1, 0.12), M["spread"], coll="tossed", rot=(0.1, 0, 0.5), bevel=0.06)
for k, (x, y) in enumerate(((0.0, 0.9), (1.3, -0.2))):
    b.box(f"PillowFloor{k}", (x, y, 0.08), (0.4, 0.7, 0.16), M["linen"], coll="tossed", rot=(0, 0.1, random.uniform(0, 3)), bevel=0.06)
for k in range(4):
    x, y = random.uniform(0.0, 1.8), random.uniform(1.0, 2.1)
    b.box(f"DrawerOut{k}", (x, y, 0.1), (0.6, 0.4, 0.2), M["wood"], coll="tossed", rot=(random.uniform(-0.3, 0.3), 0, random.uniform(0, 3)))
for k in range(10):
    b.box(f"Paper{k}", (random.uniform(-1.5, 2.0), random.uniform(-1.2, 2.0), 0.005), (0.21, 0.29, 0.002), M["linen"], coll="tossed", rot=(0, 0, random.uniform(0, 3)))
b.cyl("LampFallen", (0.6, 1.9, 0.12), 0.2, 0.25, M["shade"], coll="tossed", r2=0.13, rot=(math.radians(85), 0, 0.6))
b.box("ArmchairTipped", (-0.8, 1.2, 0.35), (0.7, 0.7, 0.2), M["chairFab"], coll="tossed", rot=(math.radians(70), 0, 0.3), bevel=0.05)
b.box("ArmchairTippedBack", (-0.8, 1.55, 0.25), (0.7, 0.15, 0.65), M["chairFab"], coll="tossed", rot=(math.radians(-20), 0, 0.3), bevel=0.05)
b.cyl("BottleFloor", (-1.4, 0.1, 0.05), 0.04, 0.34, M["bottle"], coll="tossed", rot=(math.radians(90), 0, 1.2))
b.box("Suitcase", (2.4, 1.9, 0.12), (0.7, 0.45, 0.22), M["velvet"], coll="tossed", rot=(0, 0, 0.3), bevel=0.03)
for r in range(3):
    for c in range(2):
        b.box(f"DrawerHole{r}{c}", (MX - 0.33 + c * 0.66, D - 0.548, 0.15 + r * 0.25), (0.58, 0.01, 0.18), M["closetDark"], coll="tossed")

# ------------------------------------------------------------------ camera + lights
b.camera((-0.1, -3.2, 1.6), (85, 0, 0), lens=24)
b.light("N_Lamp", "POINT", (MX + 0.5, D - 0.45, 1.25), 45, (1.0, 0.7, 0.4), "night", radius=0.12)
b.light("N_FloorLamp", "POINT", (-2.0, 1.8, 1.6), 30, (1.0, 0.7, 0.4), "night", radius=0.2)
b.light("N_City", "AREA", ((WX0 + WX1) / 2, D - 0.2, 1.6), 60, (0.55, 0.65, 1.0), "night", size=1.3, rot=(math.radians(-90), 0, 0))
b.light("N_Fill", "AREA", (0, -3.5, 2.2), 25, (1.0, 0.75, 0.5), "night", size=2.5, rot=(math.radians(90), 0, 0))
b.sun("D_Sun", (0.4, -0.75, -0.5), 4.0, (1.0, 0.9, 0.75))
b.light("D_Window", "AREA", ((WX0 + WX1) / 2, D - 0.2, 1.6), 150, (0.85, 0.9, 1.0), "day", size=1.4, rot=(math.radians(-90), 0, 0))
b.light("D_Ambient", "AREA", (0, 0, H - 0.1), 160, (1.0, 0.92, 0.82), "day", size=4.0)

b.render(
    [
        {"name": "day", "day": True},
        {"name": "night", "day": False},
        {"name": "tossed", "day": False, "show": ["tossed"], "hide": ["tidy", "props"]},
    ],
    props={"glass": {"objects": glass, "layer": "back", "variants": ["day", "night"]}},
    front=False,
)
