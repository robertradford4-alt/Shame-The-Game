"""The Pelican Grill: a tired waterfront diner. Chapter 2 opens here.
Shame sits in a window booth; Detective Miller slides in across the table.
Day and night variants: sun on the water by day, pier lights and neon at night.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_grill.py -- [--preview]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build  # noqa: E402

b = Build("grill", seed=52)
M = b.M
P = b.principled

M.update({
    "wall": b.grime("DinerWall", (0.62, 0.55, 0.4), (0.4, 0.33, 0.22), scale=3, rough=0.7),
    "wainscot": b.grime("Wainscot", (0.12, 0.3, 0.3), (0.06, 0.16, 0.16), scale=5, rough=0.45),
    "ceiling": b.grime("DinerCeiling", (0.55, 0.52, 0.45), (0.35, 0.32, 0.26), scale=3),
    "floor": b.checker("DinerFloor", (0.75, 0.72, 0.64), (0.04, 0.04, 0.04), scale=1.6, rough=0.3, veins=False),
    "vinyl": P("RedVinyl", (0.42, 0.03, 0.03), rough=0.35),
    "vinylDark": P("RedVinylDark", (0.22, 0.015, 0.015), rough=0.4),
    "formica": b.grime("Formica", (0.78, 0.74, 0.62), (0.6, 0.55, 0.42), scale=14, rough=0.3),
    "counterTop": b.grime("CounterTop", (0.7, 0.66, 0.56), (0.5, 0.45, 0.36), scale=10, rough=0.3),
    "counterFront": b.grime("CounterFront", (0.1, 0.26, 0.26), (0.05, 0.13, 0.13), scale=6, rough=0.4),
    "frame": P("WindowFrame", (0.08, 0.09, 0.09), rough=0.4, metal=0.5),
    "ocean": b.grime("Ocean", (0.05, 0.2, 0.3), (0.02, 0.1, 0.18), scale=30, rough=0.15),
    "sand": b.grime("Sand", (0.42, 0.36, 0.26), (0.3, 0.25, 0.17), scale=12, rough=0.9),
    "pierWood": b.wood("PierWood", (0.12, 0.08, 0.05), (0.25, 0.18, 0.1), stretch=12, axis=(1, 0.08, 1)),
    "pierLamp": P("PierLamp", (1, 1, 1), emit=(1.0, 0.78, 0.45), strength=1.0),
    "neonPink": P("NeonPink", (1, 0.3, 0.5), emit=(1.0, 0.25, 0.45), strength=6.0),
    "neonBlue": P("NeonBlue", (0.3, 0.8, 1.0), emit=(0.3, 0.75, 1.0), strength=6.0),
    "menuBoard": P("MenuBoard", (0.02, 0.02, 0.02), rough=0.8),
    "chalk": P("Chalk", (0.85, 0.85, 0.8), rough=0.9),
    "mug": P("Mug", (0.88, 0.86, 0.8), rough=0.25),
    "coffee": P("Coffee", (0.05, 0.025, 0.01), rough=0.08),
    "manila": P("Manila", (0.72, 0.58, 0.32), rough=0.85),
    "photoBack": P("PhotoBack", (0.86, 0.84, 0.78), rough=0.6),
    "pieCrust": P("PieCrust", (0.7, 0.45, 0.2), rough=0.7),
    "cherry": P("Cherry", (0.45, 0.02, 0.04), rough=0.3),
    "jukebox": P("Jukebox", (0.4, 0.05, 0.04), rough=0.3),
    "jukeGlow": P("JukeGlow", (0.9, 0.55, 0.2), emit=(1.0, 0.6, 0.25), strength=3.0),
    "jukeChrome": P("JukeChrome", (0.8, 0.8, 0.8), rough=0.15, metal=1.0),
    "lampShade": P("LampShade", (0.65, 0.08, 0.06), rough=0.35, metal=0.4),
    "bulb": P("Bulb", (1, 1, 1), emit=(1.0, 0.82, 0.55), strength=12.0),
    "ketchup": P("Ketchup", (0.5, 0.02, 0.01), rough=0.3),
    "mustard": P("Mustard", (0.8, 0.6, 0.03), rough=0.3),
    "steelDark": P("SteelDark", (0.3, 0.3, 0.31), rough=0.3, metal=1.0),
})
b.emit_by_time += [(M["jukeGlow"], 0.6, 3.0), (M["pierLamp"], 0.0, 10.0), (M["neonPink"], 1.5, 7.0), (M["neonBlue"], 1.5, 7.0), (M["bulb"], 4.0, 14.0)]

H = 2.9
WX = 1.0          # window wall on the right
BACK = 4.2        # back wall (counter, kitchen pass-through)
LX = -3.6         # left wall (front door)

# ------------------------------------------------------------------ shell
b.box("Floor", (-1.3, 0.5, -0.05), (5.4, 8, 0.1), M["floor"])
b.box("Ceiling", (-1.3, 0.5, H + 0.05), (5.4, 8, 0.1), M["ceiling"])
b.box("BackWall", (-1.3, BACK + 0.1, H / 2), (5.4, 0.2, H), M["wall"])
b.box("LeftWallFront", (LX - 0.1, -0.75, H / 2), (0.2, 5.5, H), M["wall"])
b.box("LeftWallBack", (LX - 0.1, 3.65, H / 2), (0.2, 1.3, H), M["wall"])
b.box("LeftWallHead", (LX - 0.1, 2.5, 2.55), (0.2, 1.0, 0.7), M["wall"])
b.box("LeftWainscot", (LX + 0.01, 0.5, 0.45), (0.02, 8, 0.9), M["wainscot"])
b.box("BackWainscot", (-1.3, BACK - 0.005, 0.45), (5.4, 0.02, 0.9), M["wainscot"])

# window wall: low wainscot, big panes, a header, mullions
b.box("WindowSill", (WX + 0.1, 0.5, 0.42), (0.2, 8, 0.84), M["wainscot"])
b.box("WindowHeader", (WX + 0.1, 0.5, 2.6), (0.2, 8, 0.6), M["wall"])
b.box("SillTop", (WX - 0.02, 0.5, 0.85), (0.16, 8, 0.03), M["formica"])
for k, y in enumerate((-2.6, -1.0, 0.6, 2.2, 3.8)):
    b.box(f"Mullion{k}", (WX + 0.05, y, 1.6), (0.08, 0.08, 1.5), M["frame"])
b.box("WindowPaneNear", (WX + 0.08, -2.0, 1.6), (0.01, 3, 1.5), M["pane"])
b.box("WindowPane", (WX + 0.08, 2.0, 1.6), (0.01, 5, 1.5), M["pane"], hotspot="window")
b.text("WindowLetters", "PELICAN GRILL", (WX + 0.07, 1.4, 2.12), 0.16, M["neonBlue"], rot=(math.radians(90), 0, math.radians(90)))

# outside: boardwalk, sand, ocean, the pier running out to sea
b.box("Boardwalk", (WX + 2.5, 0.5, -0.1), (4.5, 30, 0.1), M["pierWood"], coll="city")
b.box("Sand", (WX + 14, 0.5, -0.35), (20, 60, 0.1), M["sand"], coll="city")
b.box("Ocean", (WX + 80, 0.5, -0.4), (110, 300, 0.1), M["ocean"], coll="city")
for k in range(6):
    b.cyl(f"Rail{k}", (WX + 4.5, -6 + k * 3.0, 0.45), 0.04, 0.9, M["pierWood"], coll="city")
b.box("RailTop", (WX + 4.5, 1.5, 0.92), (0.08, 18, 0.06), M["pierWood"], coll="city")
PIER_Y = 14.0
b.box("Pier", (WX + 30, PIER_Y, 0.9), (52, 3.2, 0.25), M["pierWood"], coll="city")
for k in range(14):
    x = WX + 6 + k * 3.8
    for sy in (-1, 1):
        b.cyl(f"Piling{k}{sy}", (x, PIER_Y + sy * 1.4, 0.2), 0.12, 1.6, M["pierWood"], coll="city")
    if k % 2 == 0:
        b.cyl(f"PierLampPost{k}", (x, PIER_Y - 1.4, 2.0), 0.04, 2.2, M["frame"], coll="city")
        b.sphere(f"PierLamp{k}", (x, PIER_Y - 1.4, 3.15), 0.16, M["pierLamp"], coll="city")
b.box("PierShack", (WX + 54, PIER_Y, 2.2), (4, 3.4, 2.4), M["wainscot"], coll="city")

# ------------------------------------------------------------------ Miller's side of the booth (behind the table)
TX, TY, TZ = 0.25, -1.25, 0.76
b.box("FarSeat", (TX, TY + 0.72, 0.42), (1.35, 0.55, 0.16), M["vinyl"], bevel=0.05)
b.box("FarSeatBase", (TX, TY + 0.72, 0.2), (1.35, 0.5, 0.32), M["vinylDark"])
b.box("FarBack", (TX, TY + 1.02, 0.85), (1.35, 0.2, 0.86), M["vinyl"], bevel=0.07)
for k in range(5):
    b.box(f"FarBackTuck{k}", (TX - 0.54 + k * 0.27, TY + 0.915, 0.86), (0.012, 0.01, 0.7), M["vinylDark"])
b.box("FarBackCap", (TX, TY + 1.02, 1.3), (1.38, 0.24, 0.05), M["counterFront"], bevel=0.01)
# the next booth back, back to back with Miller's
b.box("NextBack", (TX, TY + 1.28, 0.85), (1.35, 0.2, 0.86), M["vinyl"], bevel=0.07)
b.box("NextTable", (TX, TY + 2.05, 0.74), (1.1, 0.72, 0.04), M["formica"], bevel=0.01)
b.cyl("NextTableLeg", (TX, TY + 2.05, 0.37), 0.05, 0.72, M["chrome"])
b.box("NextSeat", (TX, TY + 2.8, 0.42), (1.35, 0.55, 0.16), M["vinyl"], bevel=0.05)
b.box("NextBack2", (TX, TY + 3.1, 0.85), (1.35, 0.2, 0.86), M["vinyl"], bevel=0.07)
b.mark("miller", (TX - 0.1, TY + 0.66, 0.0), 1.6)

# ------------------------------------------------------------------ the table between them (front layer)
b.box("Table", (TX, TY, TZ - 0.02), (1.2, 0.78, 0.04), M["formica"], coll="front", bevel=0.012)
b.box("TableEdge", (TX, TY, TZ - 0.045), (1.22, 0.8, 0.025), M["chrome"], coll="front", bevel=0.008)
b.cyl("TableLeg", (TX, TY, TZ / 2 - 0.05), 0.05, TZ - 0.1, M["chrome"], coll="front")
# coffee mug, half empty
MUG = (TX - 0.32, TY - 0.2, TZ)
b.cyl("Mug", (MUG[0], MUG[1], TZ + 0.05), 0.045, 0.1, M["mug"], coll="front", hotspot="coffee")
b.cyl("MugCoffee", (MUG[0], MUG[1], TZ + 0.085), 0.041, 0.005, M["coffee"], coll="front", hotspot="coffee")
b.torus("MugHandle", (MUG[0] - 0.055, MUG[1], TZ + 0.05), 0.026, 0.008, M["mug"], coll="front", rot=(math.radians(90), 0, 0))
b.cyl("Saucer", (MUG[0], MUG[1], TZ + 0.004), 0.075, 0.008, M["mug"], coll="front", hotspot="coffee")
# Angela's photo, worn, face up near Shame
b.box("PhotoAngela", (TX - 0.02, TY - 0.24, TZ + 0.002), (0.13, 0.18, 0.002), M["photoBack"], coll="front", hotspot="photo", rot=(0, 0, math.radians(-14)))
b.box("PhotoAngelaImage", (TX - 0.02, TY - 0.24, TZ + 0.0035), (0.11, 0.13, 0.001), M["coffee"], coll="front", hotspot="photo", rot=(0, 0, math.radians(-14)))
# Miller's case file, slid across
b.box("CaseFile", (TX + 0.26, TY - 0.06, TZ + 0.006), (0.3, 0.38, 0.012), M["manila"], coll="front", hotspot="file", rot=(0, 0, math.radians(8)))
b.box("CaseFileTab", (TX + 0.36, TY + 0.14, TZ + 0.006), (0.1, 0.03, 0.012), M["manila"], coll="front", hotspot="file", rot=(0, 0, math.radians(8)))
b.box("CaseFileSheet", (TX + 0.25, TY - 0.07, TZ + 0.013), (0.26, 0.34, 0.002), M["paper"], coll="front", hotspot="file", rot=(0, 0, math.radians(5)))
# condiments by the window
b.cyl("Ketchup", (TX + 0.48, TY + 0.25, TZ + 0.09), 0.03, 0.18, M["ketchup"], coll="front")
b.cyl("Mustard", (TX + 0.41, TY + 0.29, TZ + 0.08), 0.028, 0.16, M["mustard"], coll="front")
b.box("Napkins", (TX + 0.48, TY + 0.1, TZ + 0.07), (0.08, 0.12, 0.14), M["chrome"], coll="front", bevel=0.01)
b.cyl("Sugar", (TX + 0.35, TY + 0.2, TZ + 0.07), 0.035, 0.14, M["glass"], coll="front")

# ------------------------------------------------------------------ counter along the back wall
CY = BACK - 1.1
b.box("Counter", (-2.0, CY, 0.52), (3.0, 0.55, 1.04), M["counterFront"], hotspot="counter", bevel=0.01)
b.box("CounterTop", (-2.0, CY - 0.04, 1.06), (3.1, 0.68, 0.05), M["counterTop"], hotspot="counter", bevel=0.01)
b.box("CounterKick", (-2.0, CY - 0.25, 0.06), (3.0, 0.08, 0.12), M["chrome"])
for k in range(5):
    x = -3.1 + k * 0.6
    b.cyl(f"Stool{k}", (x, CY - 0.62, 0.36), 0.035, 0.7, M["chrome"])
    b.cyl(f"StoolSeat{k}", (x, CY - 0.62, 0.74), 0.19, 0.08, M["vinyl"], hotspot="counter")
    b.cyl(f"StoolFoot{k}", (x, CY - 0.62, 0.02), 0.17, 0.03, M["chrome"])
# pie case and coffee machine on the counter
b.box("PieCase", (-1.0, CY, 1.26), (0.6, 0.45, 0.36), M["pane"], hotspot="pie")
b.box("PieCaseBase", (-1.0, CY, 1.09), (0.62, 0.47, 0.02), M["chrome"], hotspot="pie")
for k in range(2):
    b.cyl(f"Pie{k}", (-1.12 + k * 0.24, CY, 1.13), 0.1, 0.05, M["pieCrust"], hotspot="pie")
    b.cyl(f"PieFill{k}", (-1.12 + k * 0.24, CY, 1.16), 0.085, 0.01, M["cherry"], hotspot="pie")
b.box("CoffeeMachine", (-2.9, CY + 0.05, 1.32), (0.45, 0.4, 0.5), M["steelDark"], bevel=0.02)
for k in range(2):
    b.cyl(f"CoffeePot{k}", (-3.0 + k * 0.2, CY - 0.1, 1.17), 0.06, 0.16, M["glass"])
# kitchen pass-through with an order wheel, menu board, neon sign
b.box("PassThrough", (-2.0, BACK, 1.75), (1.6, 0.05, 0.55), M["black"])
b.box("PassShelf", (-2.0, BACK - 0.1, 1.48), (1.7, 0.25, 0.03), M["chrome"])
b.cyl("OrderWheel", (-2.0, BACK - 0.12, 2.12), 0.18, 0.04, M["chrome"], rot=(math.radians(90), 0, 0))
for k in range(6):
    a = k / 6 * math.tau
    b.box(f"Ticket{k}", (-2.0 + math.cos(a) * 0.2, BACK - 0.15, 2.12 + math.sin(a) * 0.2 - 0.05), (0.07, 0.003, 0.11), M["paper"])
b.box("MenuBoard", (-0.35, BACK - 0.02, 2.05), (1.1, 0.04, 0.8), M["menuBoard"], hotspot="menu")
for i, line in enumerate(("FISH & CHIPS ... 4.95", "CLAM CHOWDER ... 2.50", "PATTY MELT ... 3.75", "PIE ... 1.25", "COFFEE ... .50")):
    b.text(f"Menu{i}", line, (-0.35, BACK - 0.045, 2.32 - i * 0.13), 0.06, M["chalk"], hotspot="menu")
# neon pelican and name on the left of the back wall
b.text("NeonName", "PELICAN GRILL", (-2.0, BACK - 0.03, 2.55), 0.24, M["neonPink"], hotspot="sign")
b.poly_curve("NeonPelican", [(-3.65, BACK - 0.03, 2.05), (-3.35, BACK - 0.03, 2.25), (-3.05, BACK - 0.03, 2.08), (-2.7, BACK - 0.03, 2.12),
                             (-2.95, BACK - 0.03, 1.98), (-3.3, BACK - 0.03, 1.95)], M["neonBlue"], radius=0.012, hotspot="sign")
# pendant lamps over the counter, a ceiling fan
for k in range(3):
    x = (-3.45, -0.75, 0.6)[k]
    b.cyl(f"LampCord{k}", (x, CY - 0.05, 2.6), 0.005, 0.6, M["black"])
    b.cyl(f"LampShade{k}", (x, CY - 0.05, 2.22), 0.17, 0.2, M["lampShade"], r2=0.04)
    b.sphere(f"LampBulb{k}", (x, CY - 0.05, 2.13), 0.05, M["bulb"])
b.cyl("FanHub", (-0.5, 0.8, H - 0.18), 0.1, 0.12, M["steelDark"])
for k in range(4):
    a = k / 4 * math.tau + 0.4
    b.box(f"FanBlade{k}", (-0.5 + math.cos(a) * 0.42, 0.8 + math.sin(a) * 0.42, H - 0.22), (0.7, 0.13, 0.01), M["pierWood"], rot=(0, 0, a))

# ------------------------------------------------------------------ front door (left wall) and jukebox
b.box("DoorFrame", (LX - 0.02, 2.5, 1.12), (0.08, 1.04, 2.24), M["frame"], hotspot="door")
b.box("DoorGlass", (LX + 0.01, 2.5, 1.2), (0.01, 0.84, 1.9), M["pane"], hotspot="door")
b.box("DoorPush", (LX + 0.05, 2.15, 1.05), (0.04, 0.05, 0.3), M["chrome"], hotspot="door")
b.text("DoorHours", "OPEN 6AM - 11PM", (LX + 0.02, 2.5, 1.55), 0.06, M["paper"], rot=(math.radians(90), 0, math.radians(-90)), hotspot="door")
b.box("BellOverDoor", (LX + 0.04, 2.5, 2.3), (0.06, 0.06, 0.08), M["brass"])
JX, JY = LX + 0.35, 0.2
b.box("Jukebox", (JX, JY, 0.7), (0.5, 0.75, 1.4), M["jukebox"], hotspot="jukebox", bevel=0.05)
b.cyl("JukeArch", (JX, JY, 1.4), 0.375, 0.5, M["jukebox"], rot=(0, math.radians(90), 0), hotspot="jukebox")
b.torus("JukeArchChrome", (JX + 0.25, JY, 1.4), 0.36, 0.02, M["jukeChrome"], rot=(0, math.radians(90), 0))
b.box("JukeWindow", (JX + 0.26, JY, 1.05), (0.01, 0.46, 0.3), M["pane"], hotspot="jukebox")
b.box("JukeRecords", (JX + 0.2, JY, 1.05), (0.01, 0.44, 0.28), M["black"])
b.box("JukeGrille", (JX + 0.26, JY, 0.45), (0.01, 0.46, 0.4), M["jukeChrome"], hotspot="jukebox")
for k in range(3):
    b.box(f"JukeTube{k}", (JX + 0.26, JY - 0.33 + k * 0.33, 0.8), (0.015, 0.04, 1.1), M["jukeGlow"], hotspot="jukebox")

# ------------------------------------------------------------------ camera + light
b.camera((0.25, -2.85, 1.3), (82, 0, 14), lens=22)
b.sun("D_Sun", (-0.7, 0.3, -0.45), 3.5, (1.0, 0.92, 0.8))
b.light("D_WindowFill", "AREA", (WX - 0.1, 0.0, 1.6), 140, (0.85, 0.92, 1.0), "day", size=3.0, rot=(0, math.radians(-90), 0))
b.light("D_Room", "AREA", (-1.5, 0.5, H - 0.1), 120, (1.0, 0.9, 0.75), "day", size=3.5)
for k in range(3):
    b.light(f"N_Pendant{k}", "POINT", ((-3.45, -0.75, 0.6)[k], CY - 0.05, 2.08), 60, (1.0, 0.75, 0.45), "night", radius=0.05)
b.light("N_BoothLamp", "AREA", (TX, TY + 0.2, H - 0.15), 70, (1.0, 0.78, 0.5), "night", size=0.8)
b.light("N_NeonSpill", "AREA", (-3.0, BACK - 0.4, 2.3), 25, (1.0, 0.35, 0.55), "night", size=1.0, rot=(math.radians(-90), 0, 0))
b.light("N_JukeSpill", "AREA", (JX + 0.5, JY, 0.9), 18, (1.0, 0.6, 0.3), "night", size=0.6, rot=(0, math.radians(90), 0))
b.light("N_Fill", "AREA", (0.2, -3.2, 1.8), 25, (0.8, 0.75, 0.7), "night", size=2.0, rot=(math.radians(90), 0, 0))
b.sun("N_Moon", (-0.6, 0.4, -0.5), 0.12, (0.5, 0.6, 1.0), coll="night")
b.sky["day"] = ((0.5, 0.68, 0.95), 0.75)
b.sky["night"] = ((0.01, 0.015, 0.035), 0.5)

b.render([{"name": "day", "day": True}, {"name": "night", "day": False}])
