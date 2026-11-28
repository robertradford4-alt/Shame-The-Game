"""Hotel Belcourt lobby. Art Deco: marble checker floor, brass, chandelier, fountain.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_lobby.py -- [--preview]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("lobby")
M = b.M
P = b.principled
M.update({
    "floor": b.checker("LobbyFloor", (0.78, 0.74, 0.64), (0.035, 0.07, 0.055), scale=1.0, rough=0.08),
    "green": b.marble("GreenMarble", (0.03, 0.07, 0.05), (0.25, 0.35, 0.3), scale=2.0, rough=0.1),
    "cream": b.marble("CreamMarble", (0.75, 0.7, 0.6), (0.4, 0.33, 0.25), scale=1.6, rough=0.15),
    "plaster": P("Plaster", (0.62, 0.52, 0.38), rough=0.85),
    "ceiling": P("CeilingPlaster", (0.55, 0.47, 0.34), rough=0.9),
    "darkwood": b.wood("DarkWood", (0.03, 0.014, 0.008), (0.09, 0.045, 0.022), axis=(0.07, 1, 1)),
    "doorwood": b.wood("DoorWood", (0.05, 0.025, 0.012), (0.12, 0.062, 0.03), stretch=18, axis=(1, 1, 0.06)),
    "carpet": b.grime("Carpet", (0.32, 0.03, 0.03), (0.2, 0.015, 0.015), scale=30, rough=0.95),
    "gold": P("GoldBorder", (0.6, 0.42, 0.12), rough=0.6),
    "crystal": P("Crystal", (1, 0.95, 0.85), rough=0.05, emit=(1.0, 0.85, 0.6), strength=4.0),
    "water": P("Water", (0.5, 0.65, 0.7), rough=0.02, transmission=0.9),
    "steelDoor": P("SteelDoor", (0.22, 0.23, 0.24), rough=0.4, metal=0.7),
    "exitRed": P("ExitRed", (0.5, 0.02, 0.02), emit=(1.0, 0.08, 0.05), strength=3.0),
    "asphalt": P("Asphalt", (0.03, 0.03, 0.035), rough=0.25),
    "sidewalk": b.grime("Sidewalk", (0.35, 0.33, 0.3), (0.2, 0.19, 0.17), scale=6),
    "streetGlow": P("StreetGlow", (1, 0.9, 0.7), emit=(1.0, 0.8, 0.5), strength=8.0),
    "potBrass": P("PotBrass", (0.7, 0.48, 0.2), rough=0.3, metal=1.0),
    "trunk": P("Trunk", (0.12, 0.09, 0.06), rough=0.9),
    "ledger": P("Ledger", (0.25, 0.04, 0.04), rough=0.6),
    "lampGreen": P("LampGreen", (0.04, 0.22, 0.1), rough=0.15),
})
b.emit_by_time += [(M["crystal"], 1.0, 4.0), (M["streetGlow"], 0.0, 8.0), (M["cityNight"], 0.0, 1.6)]
b.sky["day"] = ((0.6, 0.75, 0.95), 1.2)

W, D, H = 7.2, 6.0, 5.2
# ------------------------------------------------------------------ shell
b.box("Floor", (0, 1.5, -0.05), (2 * W, 12, 0.1), M["floor"])
b.box("Ceiling", (0, 1.5, H + 0.05), (2 * W, 12, 0.1), M["ceiling"])
for i in range(-6, 7):
    b.box(f"CofferX{i}", (i * 1.2, 2.0, H - 0.06), (0.08, 10, 0.12), M["gold"])
for j in range(-2, 6):
    b.box(f"CofferY{j}", (0, j * 1.2, H - 0.06), (2 * W, 0.08, 0.12), M["gold"])

# back wall with entrance opening (x -1.3..1.3, z 0..3.6)
EX0, EX1, EZ = -1.3, 1.3, 3.6
b.box("BackWall_L", ((-W + EX0) / 2, D + 0.1, H / 2), (EX0 + W, 0.2, H), M["plaster"])
b.box("BackWall_R", ((W + EX1) / 2, D + 0.1, H / 2), (W - EX1, 0.2, H), M["plaster"])
b.box("BackWall_T", (0, D + 0.1, (EZ + H) / 2), (EX1 - EX0, 0.2, H - EZ), M["plaster"])
for sx in (-1, 1):
    b.box(f"SideWall{sx}", (sx * (W + 0.1), 1.5, H / 2), (0.2, 12, H), M["plaster"])
    b.box(f"SideWainscot{sx}", (sx * (W - 0.02), 1.5, 0.6), (0.06, 12, 1.2), M["green"])
# green marble wainscot + brass rail on the back wall (around the entrance)
for nm, x0, x1 in (("L", -W, EX0 - 0.3), ("R", EX1 + 0.3, W)):
    b.box(f"Wainscot{nm}", ((x0 + x1) / 2, D - 0.02, 0.6), (x1 - x0, 0.06, 1.2), M["green"])
    b.box(f"Rail{nm}", ((x0 + x1) / 2, D - 0.06, 1.22), (x1 - x0, 0.06, 0.05), M["brass"])
# cornice and brass pilasters
b.box("Cornice", (0, D - 0.08, 4.75), (2 * W, 0.16, 0.22), M["cream"])
b.box("CorniceBrass", (0, D - 0.17, 4.62), (2 * W, 0.03, 0.04), M["brass"])
for x in (-6.4, -2.15, 3.3, 5.9):
    b.box(f"Pilaster{x}", (x, D - 0.06, 3.0), (0.22, 0.1, 3.5), M["cream"])
    b.box(f"PilasterBrass{x}", (x, D - 0.12, 3.0), (0.04, 0.02, 3.5), M["brass"])

# ------------------------------------------------------------------ entrance
for sx in (-1, 1):
    b.box(f"EntranceJamb{sx}", (sx * 1.38, D - 0.02, EZ / 2), (0.16, 0.3, EZ), M["brass"], hotspot="entrance", bevel=0.01)
b.box("EntranceHead", (0, D - 0.02, EZ + 0.05), (2.9, 0.3, 0.12), M["brass"], hotspot="entrance")
for sx in (-1, 1):
    x = sx * 0.62
    b.box(f"DoorGlass{sx}", (x, D + 0.15, 1.3), (1.12, 0.02, 2.5), M["pane"], hotspot="entrance").visible_shadow = False
    for zz in (0.05, 2.55):
        b.box(f"DoorRail{sx}{zz}", (x, D + 0.15, zz), (1.2, 0.06, 0.1), M["brass"], hotspot="entrance")
    for xx in (x - 0.58, x + 0.58):
        b.box(f"DoorStile{sx}{xx:.2f}", (xx, D + 0.15, 1.3), (0.06, 0.06, 2.6), M["brass"], hotspot="entrance")
    b.box(f"DoorPush{sx}", (x - sx * 0.4, D + 0.1, 1.1), (0.04, 0.04, 0.6), M["brass"])
# sunburst transom
b.box("TransomBack", (0, D + 0.18, 3.1), (2.5, 0.02, 0.95), M["pane"], hotspot="entrance").visible_shadow = False
for k in range(13):
    a = math.radians(-90 + k * 15)
    b.box(f"Ray{k}", (math.sin(a) * 0.6, D + 0.1, 2.65 + math.cos(a) * 0.6), (0.03, 0.03, 1.2), M["brass"], rot=(0, a, 0))
b.text("Belcourt", "B E L C O U R T", (0, D - 0.2, 4.2), 0.36, M["brass"], extrude=0.02)

# outside: street, palms, lamps, skyline
b.box("Sidewalk", (0, D + 2.0, -0.02), (14, 3.5, 0.06), M["sidewalk"], coll="city")
b.box("Street", (0, D + 8, -0.1), (40, 9, 0.06), M["asphalt"], coll="city")
for i, x in enumerate((-4.5, 4.0)):
    b.cyl(f"StreetLampPost{i}", (x, D + 3.3, 2.0), 0.06, 4.0, M["black"], coll="city")
    b.sphere(f"StreetLampGlobe{i}", (x, D + 3.3, 4.1), 0.22, M["streetGlow"], coll="city")
b.palm("PalmOut1", (-2.8, D + 4.5, 0), height=6.5, coll="city")
b.palm("PalmOut2", (2.6, D + 5.5, 0), height=7.5, coll="city")
b.skyline(y0=D + 14, zbase=-2.0)

# ------------------------------------------------------------------ concierge (desk is the front layer)
CX, CY = -2.75, 2.1
b.box("CDeskTop", (CX, CY, 1.12), (3.1, 0.85, 0.06), M["darkwood"], coll="front", hotspot="desk", bevel=0.01)
b.box("CDeskFront", (CX, CY - 0.38, 0.56), (3.0, 0.08, 1.1), M["green"], coll="front", hotspot="desk")
b.box("CDeskBand", (CX, CY - 0.43, 0.95), (3.02, 0.02, 0.05), M["brass"], coll="front")
b.box("CDeskBase", (CX, CY - 0.4, 0.06), (3.04, 0.1, 0.12), M["brass"], coll="front")
for k in range(5):
    b.box(f"CDeskFlute{k}", (CX - 1.2 + k * 0.6, CY - 0.43, 0.5), (0.03, 0.02, 0.8), M["brass"], coll="front")
b.box("Plaque", (CX, CY - 0.44, 0.78), (0.8, 0.01, 0.12), M["black"], coll="front")
b.text("PlaqueText", "CONCIERGE", (CX, CY - 0.452, 0.78), 0.075, M["brass"], coll="front")
b.box("CDeskSideL", (CX - 1.52, CY, 0.56), (0.08, 0.8, 1.1), M["green"], coll="front")
b.box("CDeskSideR", (CX + 1.52, CY, 0.56), (0.08, 0.8, 1.1), M["green"], coll="front")
b.sphere("Bell", (CX + 0.9, CY - 0.15, 1.17), 0.06, M["brass"], coll="front", scale=(1, 1, 0.7))
b.box("Ledger", (CX - 0.3, CY - 0.1, 1.165), (0.42, 0.3, 0.03), M["ledger"], coll="front", rot=(0, 0, 0.15))
b.box("LedgerPage", (CX - 0.3, CY - 0.1, 1.182), (0.38, 0.27, 0.005), M["paper"], coll="front", rot=(0, 0, 0.15))
b.cyl("CLampStem", (CX - 1.1, CY + 0.1, 1.35), 0.012, 0.4, M["brass"], coll="front")
b.cyl("CLampShade", (CX - 1.1, CY + 0.05, 1.55), 0.07, 0.36, M["lampGreen"], coll="front", rot=(0, math.radians(90), 0))
b.box("Telephone", (CX + 0.35, CY + 0.05, 1.19), (0.2, 0.17, 0.09), M["black"], coll="front", bevel=0.02)
# key cubbies on the wall behind
b.box("Cubbies", (-4.3, D - 0.12, 2.1), (3.0, 0.24, 1.4), M["darkwood"])
for r in range(4):
    for c in range(8):
        cx, cz = -4.3 - 1.31 + c * 0.375, 1.58 + r * 0.33
        b.box(f"Cubby{r}{c}", (cx, D - 0.24, cz), (0.32, 0.02, 0.28), M["ink"])
        if (r * 3 + c) % 4:
            b.box(f"Key{r}{c}", (cx, D - 0.27, cz - 0.04), (0.03, 0.01, 0.12), M["brass"])
b.mark("nico", (CX + 0.2, CY + 0.75, 0.0), 1.74)

# ------------------------------------------------------------------ security door
SX = 2.55
b.box("SecFrame", (SX, D - 0.03, 1.12), (1.05, 0.1, 2.3), M["darkwood"], hotspot="security")
b.box("SecDoor", (SX, D - 0.06, 1.08), (0.9, 0.06, 2.16), M["doorwood"], hotspot="security")
b.box("SecPane", (SX, D - 0.1, 1.6), (0.56, 0.01, 0.6), M["frost"], hotspot="security")
b.box("SecPlaque", (SX, D - 0.1, 1.15), (0.5, 0.01, 0.12), M["brass"], hotspot="security")
b.text("SecText", "SECURITY", (SX, D - 0.108, 1.15), 0.07, M["ink"], hotspot="security")
b.cyl("SecKnob", (SX + 0.33, D - 0.12, 1.0), 0.035, 0.06, M["brass"], rot=(math.radians(90), 0, 0))

# ------------------------------------------------------------------ elevators
for k, x in enumerate((4.15, 5.15)):
    b.box(f"ElevSurround{k}", (x, D - 0.04, 1.35), (0.95, 0.1, 2.7), M["cream"], hotspot="elevator")
    b.box(f"ElevDoorL{k}", (x - 0.2, D - 0.1, 1.2), (0.39, 0.04, 2.35), M["brass"], hotspot="elevator")
    b.box(f"ElevDoorR{k}", (x + 0.2, D - 0.1, 1.2), (0.39, 0.04, 2.35), M["brass"], hotspot="elevator")
    for zz in (0.6, 1.2, 1.8):
        b.box(f"ElevDeco{k}{zz}", (x, D - 0.125, zz), (0.7, 0.01, 0.02), M["darkwood"])
    b.cyl(f"ElevDial{k}", (x, D - 0.1, 2.85), 0.2, 0.03, M["brass"], rot=(math.radians(90), 0, 0), hotspot="elevator")
    b.cyl(f"ElevDialFace{k}", (x, D - 0.12, 2.85), 0.17, 0.01, M["paper"], rot=(math.radians(90), 0, 0))
    b.box(f"ElevNeedle{k}", (x + 0.04, D - 0.13, 2.89), (0.01, 0.005, 0.14), M["ink"], rot=(0, math.radians(30 + 40 * k), 0))
b.box("ElevButton", (4.65, D - 0.1, 1.2), (0.08, 0.03, 0.16), M["brass"], hotspot="elevator")

# ------------------------------------------------------------------ service stairs door
TX = 6.45
b.box("StairFrame", (TX, D - 0.03, 1.1), (0.95, 0.1, 2.25), M["steelDoor"], hotspot="stairs")
b.box("StairDoor", (TX, D - 0.06, 1.05), (0.82, 0.05, 2.1), M["steelDoor"], hotspot="stairs")
b.box("StairBar", (TX, D - 0.1, 1.0), (0.6, 0.04, 0.05), M["chrome"], hotspot="stairs")
b.box("StairSign", (TX, D - 0.08, 2.45), (0.75, 0.04, 0.18), M["exitRed"], hotspot="stairs")
b.text("StairSignText", "SERVICE STAIRS", (TX, D - 0.105, 2.45), 0.07, M["white"], hotspot="stairs")

# ------------------------------------------------------------------ chandelier
CH = (0.0, 1.9, 3.85)
b.cyl("ChandRod", (CH[0], CH[1], CH[2] + 0.55), 0.02, 0.9, M["brass"], hotspot="chandelier")
b.torus("ChandRing1", CH, 0.7, 0.025, M["brass"], hotspot="chandelier")
b.torus("ChandRing2", (CH[0], CH[1], CH[2] - 0.35), 0.45, 0.02, M["brass"], hotspot="chandelier")
b.torus("ChandRing3", (CH[0], CH[1], CH[2] - 0.65), 0.22, 0.018, M["brass"], hotspot="chandelier")
for ring, (rad, z, n) in enumerate(((0.7, 0.0, 22), (0.45, -0.35, 16), (0.22, -0.65, 9))):
    for k in range(n):
        a = k / n * math.tau
        for d in range(3):
            b.sphere(f"Crystal{ring}_{k}_{d}", (CH[0] + math.cos(a) * rad, CH[1] + math.sin(a) * rad, CH[2] + z - 0.07 - d * 0.07), 0.022, M["crystal"],
                     segs=8, hotspot="chandelier")

# ------------------------------------------------------------------ fountain
# Two-tier marble fountain: a deep round basin with a pool, a saucer on a pedestal, eight jets arcing out of a
# centre spout onto the saucer's rim, and streams spilling over the saucer into the pool.
FX, FY = 0.0, 3.6


def pool_mat(name, color, strength):
    """Water surface: glassy, a little glow so it reads at a distance, ripples from a noise bump."""
    m = P(name, color, rough=0.03, transmission=0.3, emit=color, strength=strength)
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 18.0
    nz.inputs["Detail"].default_value = 4.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.35
    nt.links.new(nz.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


pool = pool_mat("Pool", (0.36, 0.66, 0.72), 0.12)
fall = P("FallingWater", (0.48, 0.78, 0.88), rough=0.04, transmission=0.72, emit=(0.5, 0.8, 0.9), strength=0.16)


def ring(r, a, z):
    return (FX + r * math.cos(a), FY + r * math.sin(a), z)


# lower basin: thick drum with a rounded rim, hollow so the pool sits inside it
b.lathe("FountainBasin", [(0.0, 0.0), (0.95, 0.0), (0.975, 0.03), (0.975, 0.39), (0.955, 0.43), (0.87, 0.43), (0.85, 0.40),
                          (0.85, 0.30), (0.0, 0.30)], M["cream"], center=(FX, FY, 0), segs=96, hotspot="fountain")
b.cyl("FountainWater", (FX, FY, 0.36), 0.852, 0.02, pool, verts=96)
# pedestal and the saucer on top of it
b.cyl("FountainPedestal", (FX, FY, 0.56), 0.11, 0.52, M["cream"], hotspot="fountain")
b.lathe("FountainBowl", [(0.0, 0.78), (0.12, 0.78), (0.44, 0.86), (0.475, 0.885), (0.465, 0.905), (0.41, 0.912), (0.37, 0.892),
                         (0.0, 0.892)], M["cream"], center=(FX, FY, 0), segs=96, hotspot="fountain")
b.cyl("FountainBowlWater", (FX, FY, 0.896), 0.385, 0.006, pool, verts=96)
# centre spout
b.cyl("FountainSpout", (FX, FY, 1.05), 0.022, 0.32, M["brass"])
b.sphere("FountainNozzle", (FX, FY, 1.215), 0.032, M["brass"])
for k in range(8):
    a = k / 8 * math.tau + math.radians(22.5)
    # jet: up and out of the nozzle, over the top, down onto the saucer rim
    b.curve(f"Jet{k}", [ring(0.02, a, 1.23), ring(0.15, a, 1.43), ring(0.32, a, 1.33), ring(0.4, a, 0.93)], fall, radius=0.014)
    for d in range(4):   # splash where it lands
        b.sphere(f"JetSplash{k}_{d}", ring(0.4 + (d - 1.5) * 0.02, a + (d - 1.5) * 0.04, 0.93 + 0.02 * (d % 2)), 0.013 - d * 0.002, fall, segs=10)
    # overflow: a stream spilling over the saucer edge between the jets, down into the pool
    o = a + math.pi / 8
    b.curve(f"Spill{k}", [ring(0.47, o, 0.89), ring(0.505, o, 0.8), ring(0.53, o, 0.6), ring(0.545, o, 0.375)], fall, radius=0.013)
    for d in range(3):
        b.sphere(f"SpillSplash{k}_{d}", ring(0.545 + (d - 1) * 0.025, o + (d - 1) * 0.04, 0.38), 0.016 - d * 0.003, fall, segs=10)

# ------------------------------------------------------------------ carpet runner, sconces, palms
for nm, y0, y1 in (("Back", 4.6, 6.0), ("Front", -2.0, 2.6)):
    b.box(f"Runner{nm}", (0, (y0 + y1) / 2, 0.006), (2.0, y1 - y0, 0.012), M["carpet"])
    b.box(f"RunnerEdge{nm}", (0, (y0 + y1) / 2, 0.004), (2.2, y1 - y0, 0.008), M["gold"])
for i, x in enumerate((-2.15, 3.3)):
    b.box(f"Sconce{i}", (x, D - 0.18, 2.7), (0.3, 0.12, 0.42), M["crystal"], bevel=0.04)
    b.box(f"SconceBack{i}", (x, D - 0.12, 2.7), (0.38, 0.02, 0.55), M["brass"])
b.potted_palm("PalmL", (-6.3, 4.6, 0))
b.potted_palm("PalmR", (6.0, 5.2, 0))
for sx in (-1, 1):
    b.cyl(f"Column{sx}", (sx * 1.8, D - 0.45, 2.2), 0.24, 4.4, M["cream"], hotspot=None)
    b.cyl(f"ColumnCap{sx}", (sx * 1.8, D - 0.45, 4.45), 0.3, 0.12, M["brass"])
    b.cyl(f"ColumnBase{sx}", (sx * 1.8, D - 0.45, 0.06), 0.3, 0.12, M["brass"])

# where the man in the bad suit waits when Heat is high
b.mark("lurker", (1.45, 4.9, 0.0), 1.86)

# ------------------------------------------------------------------ lights
b.camera((0.0, -3.2, 1.65), (89, 0, 0), lens=22)
b.light("N_Chandelier", "POINT", CH, 300, (1.0, 0.75, 0.45), "night", radius=0.4)
b.light("N_Ambient", "AREA", (0, 1.5, H - 0.2), 45, (1.0, 0.75, 0.5), "night", size=9.0)
for i, x in enumerate((-2.15, 3.3)):
    b.light(f"N_Sconce{i}", "POINT", (x, D - 0.4, 2.7), 60, (1.0, 0.7, 0.4), "night", radius=0.15)
b.light("N_DeskLamp", "POINT", (CX - 1.1, CY - 0.05, 1.5), 30, (1.0, 0.65, 0.35), "night", radius=0.05)
b.light("N_Street", "AREA", (0, D + 1.5, 3.0), 250, (0.55, 0.65, 1.0), "night", size=3.0, target=(0, 2, 0))
b.light("N_CamFill", "AREA", (0, -4.5, 2.0), 35, (1.0, 0.7, 0.45), "night", size=3.0, rot=(math.radians(90), 0, 0))
b.sun("D_Sun", (-0.3, -0.8, -0.55), 4.0, (1.0, 0.9, 0.75))
b.light("D_Ambient", "AREA", (0, 1.5, H - 0.2), 700, (1.0, 0.93, 0.82), "day", size=9.0)
b.light("D_Chandelier", "POINT", CH, 120, (1.0, 0.75, 0.45), "day", radius=0.4)
b.light("D_Entrance", "AREA", (0, D + 0.5, 2.0), 400, (0.85, 0.9, 1.0), "day", size=2.6, target=(0, 0, 0.5))

b.render([{"name": "day", "day": True}, {"name": "night", "day": False}])
