"""Build, light and render the Shame Investigations office.

Run from the game folder:
    "D:\\Blender Files\\blender.exe" --background --python blender/build_office.py -- [--samples 128] [--preview]

Outputs
  blender/office.blend                     the scene, open it to tweak
  assets/scenes/office/back-day.webp       room, daylight
  assets/scenes/office/back-night.webp     room, night
  assets/scenes/office/front-day.webp      desks + props, transparent, daylight
  assets/scenes/office/front-night.webp    desks + props, transparent, night
  js/renders/office.js                     hotspot rectangles + marks in the game's 1600x900 space

Objects with a custom property "hotspot" are projected through the camera to build the click areas,
so the game's hotspots always match the render.
"""
import bpy
import bmesh
import json
import math
import os
import random
import sys
from mathutils import Euler, Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
OUT_DIR = os.path.join(GAME, "assets", "scenes", "office")
JS_OUT = os.path.join(GAME, "js", "renders", "office.js")
BLEND_OUT = os.path.join(HERE, "office.blend")

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
SAMPLES = int(argv[argv.index("--samples") + 1]) if "--samples" in argv else 128
PREVIEW = "--preview" in argv
random.seed(7)

# ------------------------------------------------------------------ reset
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
ROOM = bpy.data.collections.new("ROOM")
FRONT = bpy.data.collections.new("FRONT")
LIGHTS_NIGHT = bpy.data.collections.new("LIGHTS_NIGHT")
LIGHTS_DAY = bpy.data.collections.new("LIGHTS_DAY")
MARKS = bpy.data.collections.new("MARKS")
for c in (ROOM, FRONT, LIGHTS_NIGHT, LIGHTS_DAY, MARKS):
    scene.collection.children.link(c)


# ------------------------------------------------------------------ materials
def principled(name, color, rough=0.5, metal=0.0, emit=None, strength=0.0, alpha=1.0, transmission=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = strength
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
    if transmission:
        b.inputs["Transmission Weight"].default_value = transmission
    return m


def wood(name, dark, light, scale=6.0, stretch=12.0, rough=0.45, distortion=2.0, axis=(1.0, 1.0, 1.0)):
    """Wood grain: a noise texture stretched along one axis gives long fine fibres."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (axis[0] * stretch, axis[1] * stretch, axis[2])
    wave = nt.nodes.new("ShaderNodeTexNoise")
    wave.inputs["Scale"].default_value = scale
    wave.inputs["Detail"].default_value = 8.0
    wave.inputs["Distortion"].default_value = distortion
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*dark, 1)
    ramp.color_ramp.elements[1].color = (*light, 1)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    return m


def planks(name, dark, light):
    """Floor boards: brick texture as planks with wood grain variation."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.inputs["Scale"].default_value = 1.2
    brick.inputs["Mortar Size"].default_value = 0.004
    brick.inputs["Brick Width"].default_value = 1.6
    brick.inputs["Row Height"].default_value = 0.16
    brick.inputs["Color1"].default_value = (*dark, 1)
    brick.inputs["Color2"].default_value = (*light, 1)
    brick.inputs["Mortar"].default_value = (0.02, 0.012, 0.008, 1)
    nt.links.new(tc.outputs["Object"], brick.inputs["Vector"])
    nt.links.new(brick.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.35
    return m


def city_windows(name, base, lit, strength):
    """Dark building faces with a grid of lit windows (emission from a brick texture)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.offset = 0.0
    brick.inputs["Scale"].default_value = 6.0
    brick.inputs["Mortar Size"].default_value = 0.05
    brick.inputs["Brick Width"].default_value = 0.5
    brick.inputs["Row Height"].default_value = 0.35
    brick.inputs["Color1"].default_value = (*lit, 1)
    brick.inputs["Color2"].default_value = (0, 0, 0, 1)
    brick.inputs["Mortar"].default_value = (0, 0, 0, 1)
    noise = nt.nodes.new("ShaderNodeTexWhiteNoise")
    noise.noise_dimensions = "3D"
    snap = nt.nodes.new("ShaderNodeVectorMath")
    snap.operation = "SNAP"
    snap.inputs[1].default_value = (0.17, 0.17, 0.12)
    gt = nt.nodes.new("ShaderNodeMath")
    gt.operation = "GREATER_THAN"
    gt.inputs[1].default_value = 0.55
    mul = nt.nodes.new("ShaderNodeMixRGB")
    mul.blend_type = "MULTIPLY"
    mul.inputs["Fac"].default_value = 1.0
    nt.links.new(tc.outputs["Object"], brick.inputs["Vector"])
    nt.links.new(tc.outputs["Object"], snap.inputs[0])
    nt.links.new(snap.outputs[0], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Value"], gt.inputs[0])
    nt.links.new(brick.outputs["Color"], mul.inputs["Color1"])
    nt.links.new(gt.outputs["Value"], mul.inputs["Color2"])
    nt.links.new(mul.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = strength
    b.inputs["Base Color"].default_value = (*base, 1)
    b.inputs["Roughness"].default_value = 0.8
    return m


M = {
    # wall panels: grain runs vertically (squash X and Y, keep Z long)
    "wall": wood("WallPanel", (0.06, 0.034, 0.02), (0.1, 0.058, 0.032), scale=3.0, stretch=18, rough=0.5, axis=(1, 1, 0.06)),
    "wainscot": wood("Wainscot", (0.03, 0.016, 0.009), (0.06, 0.033, 0.018), scale=3.0, stretch=18, rough=0.35, axis=(1, 1, 0.06)),
    "trim": principled("Trim", (0.045, 0.025, 0.014), rough=0.35),
    "floor": planks("Floor", (0.045, 0.025, 0.014), (0.09, 0.05, 0.028)),
    "ceiling": principled("Ceiling", (0.35, 0.32, 0.28), rough=0.9),
    # desk tops: grain runs along X
    "desk": wood("DeskWood", (0.045, 0.02, 0.009), (0.13, 0.062, 0.03), scale=3.0, stretch=14, rough=0.3, axis=(0.07, 1, 1)),
    "desk2": wood("DeskWood2", (0.08, 0.045, 0.022), (0.17, 0.095, 0.05), scale=3.0, stretch=14, rough=0.4, axis=(0.07, 1, 1)),
    "door": wood("DoorWood", (0.06, 0.03, 0.015), (0.12, 0.065, 0.034), scale=3.0, stretch=18, rough=0.4, axis=(1, 1, 0.06)),
    "trench": principled("Trenchcoat", (0.32, 0.24, 0.14), rough=0.85),
    "hallGlow": principled("HallGlow", (0, 0, 0), emit=(1.0, 0.75, 0.45), strength=1.5),
    "leatherChair": principled("ChairLeather", (0.12, 0.03, 0.02), rough=0.45),
    "books": principled("Books", (0.2, 0.06, 0.04), rough=0.7),
    "books2": principled("Books2", (0.05, 0.1, 0.15), rough=0.7),
    "books3": principled("Books3", (0.45, 0.35, 0.15), rough=0.7),
    "leather": principled("DeskLeather", (0.03, 0.06, 0.035), rough=0.6),
    "cork": principled("Cork", (0.36, 0.2, 0.09), rough=0.95),
    "frame": principled("Frame", (0.06, 0.035, 0.02), rough=0.4),
    "paper": principled("Paper", (0.85, 0.8, 0.68), rough=0.9),
    "paperY": principled("PaperYellow", (0.95, 0.75, 0.2), rough=0.9),
    "paperP": principled("PaperPink", (0.9, 0.6, 0.55), rough=0.9),
    "ink": principled("Ink", (0.02, 0.015, 0.01), rough=0.6),
    "inkRed": principled("InkRed", (0.45, 0.04, 0.03), rough=0.6),
    "string": principled("RedString", (0.55, 0.02, 0.02), rough=0.7),
    "brass": principled("Brass", (0.75, 0.52, 0.22), rough=0.25, metal=1.0),
    "chrome": principled("Chrome", (0.8, 0.8, 0.8), rough=0.15, metal=1.0),
    "black": principled("BlackPlastic", (0.012, 0.012, 0.012), rough=0.3),
    "frost": principled("FrostedGlass", (0.75, 0.73, 0.65), rough=0.35, transmission=0.6),
    "glass": principled("Glass", (0.9, 0.95, 1.0), rough=0.02, transmission=1.0),
    "whiskey": principled("Whiskey", (0.75, 0.35, 0.08), rough=0.05, transmission=0.9),
    "lampGreen": principled("LampGreen", (0.04, 0.22, 0.1), rough=0.15),
    "lampGlow": principled("LampGlow", (1, 0.8, 0.5), emit=(1.0, 0.62, 0.3), strength=6),
    "crt": principled("CRTCase", (0.62, 0.58, 0.48), rough=0.5),
    "alu": principled("Aluminium", (0.78, 0.79, 0.8), rough=0.28, metal=0.9),
    "screenGlass": principled("ScreenGlass", (0.006, 0.006, 0.008), rough=0.14),
    "ibuzzScreen": principled("IBuzzScreen", (0.01, 0.012, 0.02), rough=0.2, emit=(0.12, 0.2, 0.45), strength=0.12),
    "ibuzzOrange": principled("IBuzzOrange", (0.95, 0.42, 0.04), rough=0.4),
    "keycap": principled("Keycap", (0.9, 0.9, 0.9), rough=0.45),
    "execLeather": principled("ExecLeather", (0.018, 0.018, 0.02), rough=0.32),
    "crtScreen": principled("CRTScreen", (0.01, 0.03, 0.015), rough=0.1, emit=(0.25, 1.0, 0.4), strength=1.8),
    "metal": principled("FileCabinet", (0.18, 0.2, 0.17), rough=0.45, metal=0.6),
    "blind": principled("Blinds", (0.42, 0.36, 0.28), rough=0.6),
    "plant": principled("Leaf", (0.03, 0.12, 0.04), rough=0.6),
    "pot": principled("Pot", (0.3, 0.12, 0.06), rough=0.7),
    "photo": principled("PhotoDark", (0.08, 0.08, 0.1), rough=0.3),
    "white": principled("WhiteCloth", (0.85, 0.84, 0.8), rough=0.8),
    "fedora": principled("Fedora", (0.05, 0.045, 0.04), rough=0.8),
    "rug": wood("Rug", (0.06, 0.012, 0.01), (0.14, 0.03, 0.022), scale=9.0, stretch=1, rough=0.95, distortion=6.0),
}


# ------------------------------------------------------------------ geometry helpers
def link(obj, coll):
    coll.objects.link(obj)
    return obj


def box(name, center, size, mat, coll=ROOM, bevel=0.0, hotspot=None, rot=(0, 0, 0)):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    obj.location = center
    obj.rotation_euler = rot
    me.materials.append(mat)
    if bevel:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    if hotspot:
        obj["hotspot"] = hotspot
    return link(obj, coll)


def cyl(name, center, radius, depth, mat, coll=ROOM, verts=32, rot=(0, 0, 0), hotspot=None, r2=None):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=radius, radius2=radius if r2 is None else r2, depth=depth)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, me)
    obj.location = center
    obj.rotation_euler = rot
    me.materials.append(mat)
    if hotspot:
        obj["hotspot"] = hotspot
    return link(obj, coll)


def sphere(name, center, radius, mat, coll=ROOM, scale=(1, 1, 1)):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=12, radius=radius)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, me)
    obj.location = center
    obj.scale = scale
    me.materials.append(mat)
    return link(obj, coll)


def text(name, body, loc, size, mat, coll=ROOM, rot=(math.radians(90), 0, 0), align="CENTER", extrude=0.0, hotspot=None):
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body
    cu.size = size
    cu.align_x = align
    cu.align_y = "CENTER"
    cu.extrude = extrude
    obj = bpy.data.objects.new(name, cu)
    obj.location = loc
    obj.rotation_euler = rot
    cu.materials.append(mat)
    if hotspot:
        obj["hotspot"] = hotspot
    return link(obj, coll)


def curve_string(name, pts, mat, coll=ROOM, radius=0.004):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = radius
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(len(pts) - 1)
    for bp, p in zip(sp.bezier_points, pts):
        bp.co = p
        bp.handle_left_type = bp.handle_right_type = "AUTO"
    obj = bpy.data.objects.new(name, cu)
    cu.materials.append(mat)
    return link(obj, coll)


def image_plane(name, path, center, size, coll=ROOM, rot=(math.radians(90), 0, 0), rough=0.6, glow=0.0, hotspot=None):
    """A picture laid on a surface. Default rotation stands it upright, facing the camera (-Y).
    glow > 0 lets it light itself a little (a sign backlit by the hallway)."""
    m = bpy.data.materials.new(name + "Mat")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path, check_existing=True)
    tex.interpolation = "Cubic"
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    if glow:
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = glow
    me = bpy.data.meshes.new(name)
    hw, hh = size[0] / 2, size[1] / 2
    me.from_pydata([(-hw, -hh, 0), (hw, -hh, 0), (hw, hh, 0), (-hw, hh, 0)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name="UVMap")
    for loop, co in zip(uv.data, [(0, 0), (1, 0), (1, 1), (0, 1)]):
        loop.uv = co
    obj = bpy.data.objects.new(name, me)
    obj.location = center
    obj.rotation_euler = rot
    me.materials.append(m)
    if hotspot:
        obj["hotspot"] = hotspot
    return link(obj, coll)


TEX = os.path.join(HERE, "tex")


def empty(name, loc, coll=MARKS):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    return link(e, coll)


# ------------------------------------------------------------------ the room
W, D, H = 4.3, 3.2, 3.1          # half width, back wall y, ceiling height
box("Floor", (0, 0.3, -0.05), (2 * W, 8.0, 0.1), M["floor"])
box("Ceiling", (0, 0.3, H + 0.05), (2 * W, 8.0, 0.1), M["ceiling"])
box("Rug", (-0.6, 0.5, 0.006), (3.2, 2.2, 0.012), M["rug"])
box("RugBorder", (-0.6, 0.5, 0.004), (3.4, 2.4, 0.008), M["trim"])

# back wall with a window hole: built from four panels around the opening
WX0, WX1, WZ0, WZ1 = 0.15, 1.95, 0.95, 2.6
box("BackWall_L", ((-W + WX0) / 2, D + 0.05, H / 2), (WX0 + W, 0.1, H), M["wall"])
box("BackWall_R", ((WX1 + W) / 2, D + 0.05, H / 2), (W - WX1, 0.1, H), M["wall"])
box("BackWall_B", ((WX0 + WX1) / 2, D + 0.05, WZ0 / 2), (WX1 - WX0, 0.1, WZ0), M["wall"])
box("BackWall_T", ((WX0 + WX1) / 2, D + 0.05, (WZ1 + H) / 2), (WX1 - WX0, 0.1, H - WZ1), M["wall"])
box("SideWall_L", (-W - 0.05, 0.3, H / 2), (0.1, 8.0, H), M["wall"])
box("SideWall_R", (W + 0.05, 0.3, H / 2), (0.1, 8.0, H), M["wall"])
# wainscot + trims
box("Wainscot_Back", (0, D - 0.005, 0.5), (2 * W, 0.04, 1.0), M["wainscot"])
box("ChairRail_Back", (0, D - 0.03, 1.0), (2 * W, 0.07, 0.06), M["trim"], bevel=0.01)
box("Crown_Back", (0, D - 0.04, H - 0.05), (2 * W, 0.09, 0.1), M["trim"])
for sx in (-1, 1):
    box(f"Wainscot_Side{sx}", (sx * (W - 0.005), 0.3, 0.5), (0.04, 8.0, 1.0), M["wainscot"])
    box(f"ChairRail_Side{sx}", (sx * (W - 0.03), 0.3, 1.0), (0.07, 8.0, 0.06), M["trim"])
# vertical panel seams on the back wall
for i in range(-8, 9):
    x = i * 0.5
    if WX0 - 0.05 < x < WX1 + 0.05:
        continue
    box(f"Seam{i}", (x, D - 0.002, 2.05), (0.012, 0.01, 2.0), M["trim"])

# ------------------------------------------------------------------ window, blinds, city
box("WinFrame_B", ((WX0 + WX1) / 2, D - 0.02, WZ0 - 0.03), (WX1 - WX0 + 0.16, 0.22, 0.06), M["trim"], bevel=0.01)
box("WinFrame_T", ((WX0 + WX1) / 2, D - 0.02, WZ1 + 0.03), (WX1 - WX0 + 0.16, 0.16, 0.06), M["trim"])
box("WinFrame_L", (WX0 - 0.04, D - 0.02, (WZ0 + WZ1) / 2), (0.08, 0.16, WZ1 - WZ0), M["trim"])
box("WinFrame_R", (WX1 + 0.04, D - 0.02, (WZ0 + WZ1) / 2), (0.08, 0.16, WZ1 - WZ0), M["trim"])
box("WinMullion", ((WX0 + WX1) / 2, D + 0.02, (WZ0 + WZ1) / 2), (0.05, 0.05, WZ1 - WZ0), M["trim"])
wg = box("WinGlass", ((WX0 + WX1) / 2, D + 0.04, (WZ0 + WZ1) / 2), (WX1 - WX0, 0.01, WZ1 - WZ0), M["glass"], hotspot="window")
wg.visible_shadow = False   # refractive glass would otherwise block the light coming through the blinds
# venetian blinds: slats tilted so light leaks through in stripes
n_slats = 26
for i in range(n_slats):
    z = WZ1 - 0.03 - i * ((WZ1 - WZ0 - 0.1) / n_slats)
    box(f"Slat{i}", ((WX0 + WX1) / 2, D - 0.07, z), (WX1 - WX0 - 0.04, 0.045, 0.004), M["blind"], rot=(math.radians(-38), 0, 0))
for sx in (WX0 + 0.25, WX1 - 0.25):
    box(f"BlindCord{sx:.2f}", (sx, D - 0.09, (WZ0 + WZ1) / 2), (0.004, 0.004, WZ1 - WZ0), M["white"])

# skyline outside
CITY = bpy.data.collections.new("CITY")
scene.collection.children.link(CITY)
M["cityNight"] = city_windows("CityNight", (0.004, 0.005, 0.01), (1.0, 0.75, 0.4), 1.6)
M["cityDay"] = principled("CityDay", (0.35, 0.38, 0.45), rough=0.8)
for i in range(34):
    x = -9 + i * 0.75 + random.uniform(-0.2, 0.2)
    y = 14 + random.uniform(0, 14)
    hgt = random.uniform(3, 18)
    w = random.uniform(1.0, 2.4)
    b = box(f"Bldg{i}", (x, y, hgt / 2 - 3), (w, w, hgt), M["cityNight"], coll=CITY)
    b["city"] = True
# palm silhouettes
for i, (px, py) in enumerate([(-1.5, 10), (3.2, 11), (6.0, 12.5)]):
    cyl(f"PalmTrunk{i}", (px, py, 2.0), 0.08, 8.0, M["black"], coll=CITY, r2=0.05)
    for k in range(7):
        a = k / 7 * math.tau
        frond = box(f"Palm{i}_{k}", (px + math.cos(a) * 0.9, py + math.sin(a) * 0.4, 6.0 - abs(math.sin(a)) * 0.3), (1.8, 0.25, 0.03), M["black"], coll=CITY,
                    rot=(0.2 * math.sin(a), -0.35, a))

# ------------------------------------------------------------------ bulletin board
# The board is a painted picture (blender/tex/office_board.webp): frame, case cards, pins and red string included.
CB_X, CB_Z = -2.7, 1.8
CB_W = 2.05
CB_H = CB_W * 1003 / 1568          # keep the picture's proportions
box("BoardBacking", (CB_X, D - 0.025, CB_Z), (CB_W + 0.02, 0.04, CB_H + 0.02), M["frame"], bevel=0.008, hotspot="board")
image_plane("BulletinBoard", os.path.join(TEX, "office_board.webp"), (CB_X, D - 0.047, CB_Z), (CB_W, CB_H), rough=0.75, hotspot="board")

# ------------------------------------------------------------------ door
DR_X = -0.75
box("DoorFrame_L", (DR_X - 0.52, D - 0.03, 1.1), (0.08, 0.1, 2.2), M["trim"])
box("DoorFrame_R", (DR_X + 0.52, D - 0.03, 1.1), (0.08, 0.1, 2.2), M["trim"])
box("DoorFrame_T", (DR_X, D - 0.03, 2.22), (1.12, 0.1, 0.08), M["trim"])
box("Door", (DR_X, D - 0.01, 1.08), (0.96, 0.05, 2.16), M["door"], hotspot="door")
# the window is the sign itself (blender/tex/office_door_sign.png), glowing faintly from the hallway light behind it
SIGN_H = 0.92
image_plane("DoorSignGlass", os.path.join(TEX, "office_door_sign.png"), (DR_X, D - 0.041, 1.56), (SIGN_H * 410 / 597, SIGN_H), rough=0.25, glow=0.35, hotspot="door")
# hallway light behind the frosted glass
box("HallGlow", (DR_X, D + 0.3, 1.6), (0.9, 0.02, 1.0), M["hallGlow"])
cyl("DoorKnob", (DR_X + 0.38, D - 0.07, 1.0), 0.035, 0.06, M["brass"], rot=(math.radians(90), 0, 0))
# coat rack with fedora
cyl("CoatRack", (0.0, D - 0.35, 0.95), 0.025, 1.9, M["frame"])
cyl("CoatRackBase", (0.0, D - 0.35, 0.03), 0.22, 0.05, M["frame"])
cyl("FedoraBrim", (0.0, D - 0.35, 1.86), 0.2, 0.02, M["fedora"])
cyl("FedoraCrown", (0.0, D - 0.35, 1.93), 0.11, 0.13, M["fedora"], r2=0.09)
cyl("Trenchcoat", (0.0, D - 0.42, 1.3), 0.24, 0.95, M["trench"], r2=0.14)
cyl("CoatCollar", (0.0, D - 0.42, 1.8), 0.15, 0.08, M["trench"], r2=0.08)

# client chair facing Shame's desk: black leather executive chair, chrome arms, five-star chrome base
CH = Vector((0.45, 0.75, 0))
LEAN = math.radians(-9)            # back reclines away from the camera
blk = M["execLeather"]


def soft(obj, segments=6):
    """Rounder bevels: padded leather rather than a box."""
    obj.modifiers["Bevel"].segments = segments
    return obj


def back_part(name, local_z, size, bevel):
    """Place a cushion on the reclined back: local_z is height up the back from the seat."""
    pivot = Vector((CH.x, CH.y + 0.22, 0.52))
    off = Vector((0, -size[1] / 2, local_z))
    off.rotate(Euler((LEAN, 0, 0)))
    return soft(box(name, pivot + off, size, blk, bevel=bevel, rot=(LEAN, 0, 0)))


# base: gas lift, mechanism, five chrome spokes with casters
cyl("ChairGasLift", (CH.x, CH.y, 0.26), 0.028, 0.3, M["chrome"])
cyl("ChairGasSleeve", (CH.x, CH.y, 0.16), 0.04, 0.12, M["black"])
box("ChairMechanism", (CH.x, CH.y, 0.415), (0.24, 0.2, 0.05), M["black"], bevel=0.01)
for k in range(5):
    a = k / 5 * math.tau + math.radians(90)
    tip = Vector((CH.x + math.cos(a) * 0.32, CH.y + math.sin(a) * 0.32, 0.07))
    box(f"ChairSpoke{k}", (CH.x + math.cos(a) * 0.16, CH.y + math.sin(a) * 0.16, 0.09), (0.33, 0.045, 0.03), M["chrome"], bevel=0.008,
        rot=(0, math.radians(6), a))
    sphere(f"ChairCaster{k}", (tip.x, tip.y, 0.035), 0.033, M["black"], scale=(0.7, 1, 1))
# seat: thick padded cushion with a rolled front edge
box("ChairSeatBase", (CH.x, CH.y, 0.47), (0.58, 0.54, 0.07), blk, bevel=0.025)
soft(box("ChairSeat", (CH.x, CH.y - 0.01, 0.54), (0.56, 0.5, 0.1), blk, bevel=0.045))
soft(box("ChairSeatRoll", (CH.x, CH.y - 0.24, 0.54), (0.56, 0.08, 0.09), blk, bevel=0.04))
# back: shell plus three stacked tufted cushions and a pillow headrest
back_part("ChairBackShell", 0.42, (0.6, 0.08, 0.88), 0.04)
for i, (z, h, w) in enumerate(((0.15, 0.26, 0.58), (0.39, 0.24, 0.56), (0.6, 0.2, 0.5))):
    back_part(f"ChairBackCushion{i}", z, (w, 0.15, h), 0.075)
back_part("ChairHeadrest", 0.8, (0.44, 0.15, 0.17), 0.075)
# arms: chrome hoops with padded leather rests
for sx in (-1, 1):
    x = CH.x + sx * 0.33
    curve_string(f"ChairArmChrome{sx}", [Vector((x, CH.y + 0.12, 0.46)), Vector((x + sx * 0.03, CH.y + 0.05, 0.68)), Vector((x, CH.y - 0.2, 0.66)),
                                         Vector((x - sx * 0.01, CH.y - 0.26, 0.5))], M["chrome"], radius=0.012)
    soft(box(f"ChairArmPad{sx}", (x, CH.y - 0.04, 0.7), (0.09, 0.36, 0.055), blk, bevel=0.025))

# bookshelf behind Peaches
BS = Vector((3.05, D - 0.22, 0))
box("ShelfSideL", (BS.x - 0.55, BS.y, 1.0), (0.04, 0.38, 2.0), M["desk2"])
box("ShelfSideR", (BS.x + 0.55, BS.y, 1.0), (0.04, 0.38, 2.0), M["desk2"])
box("ShelfBack", (BS.x, BS.y + 0.18, 1.0), (1.1, 0.02, 2.0), M["desk2"])
for k in range(5):
    z = 0.08 + k * 0.46
    box(f"Shelf{k}", (BS.x, BS.y, z), (1.1, 0.38, 0.03), M["desk2"])
    if k == 4:
        continue
    x = BS.x - 0.5
    while x < BS.x + 0.45:
        w = random.uniform(0.04, 0.08)
        hgt = random.uniform(0.26, 0.38)
        lean = random.choice([0, 0, 0, 0.15])
        box(f"Book{k}_{x:.2f}", (x + w / 2, BS.y + 0.02, z + 0.015 + hgt / 2), (w, 0.26, hgt), M[random.choice(["books", "books2", "books3"])], rot=(0, lean, 0))
        x += w + 0.005 + (0.05 if lean else 0)

# filing cabinet + plant
box("FileCabinet", (-3.75, D - 0.4, 0.68), (0.55, 0.65, 1.36), M["metal"], bevel=0.01)
for k in range(3):
    box(f"Drawer{k}", (-3.75, D - 0.735, 0.25 + k * 0.42), (0.48, 0.01, 0.36), M["metal"])
    box(f"Handle{k}", (-3.75, D - 0.75, 0.38 + k * 0.42), (0.14, 0.02, 0.025), M["chrome"])
cyl("PlantPot", (3.75, D - 0.45, 0.22), 0.22, 0.44, M["pot"], r2=0.17)
for k in range(9):
    a = k / 9 * math.tau
    box(f"Leaf{k}", (3.75 + math.cos(a) * 0.25, D - 0.45 + math.sin(a) * 0.2, 0.75 + (k % 3) * 0.18), (0.6, 0.14, 0.01), M["plant"],
        rot=(0.25 * math.sin(a), -0.6 - (k % 3) * 0.15, a))

# ------------------------------------------------------------------ Peaches' desk (front layer)
PD = Vector((2.55, 1.55, 0))
box("PDeskTop", (PD.x, PD.y, 0.76), (1.9, 0.8, 0.05), M["desk2"], coll=FRONT, bevel=0.01)
box("PDeskFront", (PD.x, PD.y - 0.37, 0.4), (1.86, 0.04, 0.68), M["desk2"], coll=FRONT)
box("PDeskSideL", (PD.x - 0.92, PD.y, 0.38), (0.05, 0.76, 0.74), M["desk2"], coll=FRONT)
box("PDeskSideR", (PD.x + 0.92, PD.y, 0.38), (0.05, 0.76, 0.74), M["desk2"], coll=FRONT)
CRT = Vector((PD.x + 0.42, PD.y + 0.05, 0.79))   # the i-Buzz (name kept: lights refer to CRT)
IB = CRT
# aluminium stand: foot plate and the bent arm that holds the screen
box("iBuzzFoot", (IB.x, IB.y + 0.08, IB.z + 0.005), (0.2, 0.18, 0.01), M["alu"], coll=FRONT, bevel=0.004, hotspot="computer")
box("iBuzzArm", (IB.x, IB.y + 0.14, IB.z + 0.13), (0.16, 0.012, 0.26), M["alu"], coll=FRONT, rot=(math.radians(-12), 0, 0), hotspot="computer")
# display: slim body, black glass screen, silver chin with the logo
DZ = IB.z + 0.36
box("iBuzzBody", (IB.x, IB.y + 0.1, DZ), (0.6, 0.025, 0.46), M["alu"], coll=FRONT, bevel=0.012, hotspot="computer")
box("iBuzzGlass", (IB.x, IB.y + 0.086, DZ + 0.045), (0.585, 0.004, 0.355), M["screenGlass"], coll=FRONT, hotspot="computer")
box("iBuzzScreen", (IB.x, IB.y + 0.0835, DZ + 0.05), (0.55, 0.002, 0.32), M["ibuzzScreen"], coll=FRONT, hotspot="computer")
text("iBuzzLogo", "I-BUZZ", (IB.x, IB.y + 0.085, DZ - 0.175), 0.05, M["ibuzzOrange"], coll=FRONT, extrude=0.002, hotspot="computer")
sphere("iBuzzOrange", (IB.x, IB.y + 0.084, DZ - 0.13), 0.013, M["ibuzzOrange"], coll=FRONT)
box("iBuzzLeaf", (IB.x + 0.006, IB.y + 0.083, DZ - 0.112), (0.012, 0.003, 0.006), M["plant"], coll=FRONT, rot=(0, math.radians(-30), 0))
# white keyboard with a grid of keys, and a white mouse
KB = Vector((IB.x - 0.05, IB.y - 0.25, IB.z))
box("Keyboard", (KB.x, KB.y, KB.z + 0.006), (0.34, 0.12, 0.012), M["alu"], coll=FRONT, bevel=0.004, rot=(math.radians(3), 0, 0), hotspot="computer")
for r in range(5):
    for c in range(14):
        box(f"Key{r}_{c}", (KB.x - 0.152 + c * 0.0234, KB.y - 0.046 + r * 0.023, KB.z + 0.015 + r * 0.0012), (0.019, 0.019, 0.005),
            M["keycap"], coll=FRONT, bevel=0.002)
sphere("Mouse", (KB.x + 0.28, KB.y + 0.01, KB.z + 0.012), 0.032, M["keycap"], coll=FRONT, scale=(0.62, 1, 0.42))
box("PPapers", (PD.x - 0.45, PD.y - 0.1, 0.795), (0.34, 0.26, 0.02), M["paper"], coll=FRONT, rot=(0, 0, 0.2))
cyl("PMug", (PD.x - 0.1, PD.y - 0.15, 0.84), 0.045, 0.1, M["white"], coll=FRONT)

# where Peaches stands (the drawn figure goes here until she's modeled)
empty("PeachesFeet", (PD.x - 0.25, PD.y + 0.65, 0.0))
empty("PeachesHead", (PD.x - 0.25, PD.y + 0.65, 1.68))

# ------------------------------------------------------------------ Shame's desk (front layer)
SD = Vector((-0.55, -0.85, 0))
box("SDeskTop", (SD.x, SD.y, 0.78), (2.5, 1.15, 0.06), M["desk"], coll=FRONT, bevel=0.015)
box("SDeskBlotter", (SD.x + 0.1, SD.y + 0.05, 0.812), (1.1, 0.6, 0.006), M["leather"], coll=FRONT)
box("SDeskFront", (SD.x, SD.y - 0.55, 0.4), (2.4, 0.04, 0.74), M["desk"], coll=FRONT)
box("SDeskPedL", (SD.x - 0.92, SD.y, 0.38), (0.55, 1.05, 0.74), M["desk"], coll=FRONT)
box("SDeskPedR", (SD.x + 0.92, SD.y, 0.38), (0.55, 1.05, 0.74), M["desk"], coll=FRONT)
# banker's lamp
L = Vector((SD.x - 0.8, SD.y + 0.3, 0.81))
cyl("LampBase", (L.x, L.y, L.z + 0.015), 0.09, 0.03, M["brass"], coll=FRONT)
cyl("LampStem", (L.x, L.y, L.z + 0.2), 0.012, 0.36, M["brass"], coll=FRONT)
cyl("LampShade", (L.x, L.y - 0.05, L.z + 0.4), 0.075, 0.42, M["lampGreen"], coll=FRONT, rot=(0, math.radians(90), 0), verts=24)
cyl("LampBulbGlow", (L.x, L.y - 0.05, L.z + 0.36), 0.05, 0.36, M["lampGlow"], coll=FRONT, rot=(0, math.radians(90), 0))
# phone
P = Vector((SD.x + 0.05, SD.y + 0.25, 0.81))
box("PhoneBase", (P.x, P.y, P.z + 0.04), (0.24, 0.2, 0.08), M["black"], coll=FRONT, bevel=0.02, hotspot="phone")
box("PhoneHandset", (P.x, P.y - 0.02, P.z + 0.11), (0.26, 0.06, 0.04), M["black"], coll=FRONT, bevel=0.015, hotspot="phone")
cyl("PhoneDial", (P.x, P.y - 0.09, P.z + 0.05), 0.05, 0.01, M["chrome"], coll=FRONT, rot=(math.radians(70), 0, 0), hotspot="phone")
# rent notice
R = Vector((SD.x - 0.45, SD.y - 0.2, 0.817))
box("RentNotice", (R.x, R.y, R.z), (0.24, 0.3, 0.003), M["paper"], coll=FRONT, rot=(0, 0, math.radians(-10)), hotspot="rent")
text("RentText1", "FINAL NOTICE", (R.x, R.y + 0.08, R.z + 0.003), 0.03, M["inkRed"], coll=FRONT, rot=(0, 0, math.radians(-10)), hotspot="rent")
text("RentText2", "RENT  $600", (R.x, R.y + 0.02, R.z + 0.003), 0.028, M["ink"], coll=FRONT, rot=(0, 0, math.radians(-10)), hotspot="rent")
# photo of Angela (white hat), propped up
F = Vector((SD.x + 0.6, SD.y - 0.15, 0.81))
box("PhotoCard", (F.x, F.y, F.z + 0.06), (0.2, 0.005, 0.14), M["paper"], coll=FRONT, rot=(math.radians(-20), 0, math.radians(8)), hotspot="photo")
box("PhotoImage", (F.x, F.y - 0.005, F.z + 0.065), (0.17, 0.004, 0.1), M["photo"], coll=FRONT, rot=(math.radians(-20), 0, math.radians(8)), hotspot="photo")
cyl("PhotoHat", (F.x, F.y - 0.01, F.z + 0.09), 0.035, 0.003, M["white"], coll=FRONT, rot=(math.radians(70), 0, math.radians(8)))
# whiskey glass + ashtray
G = Vector((SD.x + 1.05, SD.y + 0.15, 0.81))
cyl("WhiskeyGlass", (G.x, G.y, G.z + 0.05), 0.04, 0.1, M["glass"], coll=FRONT, hotspot="whiskey")
cyl("Whiskey", (G.x, G.y, G.z + 0.03), 0.036, 0.05, M["whiskey"], coll=FRONT, hotspot="whiskey")
cyl("Ashtray", (SD.x - 0.4, SD.y + 0.35, 0.83), 0.08, 0.03, M["glass"], coll=FRONT)

# ------------------------------------------------------------------ camera
cam_data = bpy.data.cameras.new("GameCam")
cam_data.lens = 26
cam_data.sensor_width = 36
cam = bpy.data.objects.new("GameCam", cam_data)
cam.location = (0.0, -3.4, 1.75)
cam.rotation_euler = (math.radians(80), 0, 0)
scene.collection.objects.link(cam)
scene.camera = cam

# ------------------------------------------------------------------ lights
def light(name, kind, loc, energy, color, coll, rot=(0, 0, 0), size=None, spot=None, radius=None):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = color
    if size is not None:
        ld.size = size
    if radius is not None:
        ld.shadow_soft_size = radius
    if spot is not None:
        ld.spot_size = spot
        ld.spot_blend = 0.3
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    ob.rotation_euler = rot
    return link(ob, coll)


def aim(ob, target):
    d = Vector(target) - ob.location
    ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


# night: desk lamp, CRT glow, cold city light striped by the blinds
light("N_Lamp", "POINT", (L.x, L.y - 0.05, L.z + 0.33), 55, (1.0, 0.62, 0.32), LIGHTS_NIGHT, radius=0.04)
light("N_LampFill", "POINT", (L.x + 0.5, L.y - 0.3, L.z + 0.6), 12, (1.0, 0.6, 0.3), LIGHTS_NIGHT, radius=0.3)
s = light("N_WindowSpot", "SPOT", ((WX0 + WX1) / 2 + 0.2, D + 2.2, 3.4), 3500, (0.55, 0.65, 1.0), LIGHTS_NIGHT, spot=math.radians(50), radius=0.02)
aim(s, (0.4, -0.2, 0.0))
screen_glow = light("N_CRT", "AREA", (CRT.x, CRT.y + 0.06, CRT.z + 0.41), 5, (0.45, 0.6, 1.0), LIGHTS_NIGHT, size=0.5, rot=(math.radians(-90), 0, 0))
screen_glow.visible_glossy = False
light("N_Ambient", "AREA", (0, 0.5, H - 0.1), 45, (0.6, 0.5, 0.45), LIGHTS_NIGHT, size=4.0)
light("N_CamFill", "AREA", (0.3, -4.2, 1.4), 18, (1.0, 0.7, 0.45), LIGHTS_NIGHT, size=1.5, rot=(math.radians(90), 0, 0))
light("N_HallSpill", "AREA", (DR_X, D - 0.3, 1.6), 6, (1.0, 0.75, 0.45), LIGHTS_NIGHT, size=0.7, rot=(math.radians(-90), 0, 0))
light("N_PeachesRim", "AREA", (PD.x + 0.8, PD.y + 1.2, 2.2), 25, (1.0, 0.45, 0.3), LIGHTS_NIGHT, size=0.6, rot=(math.radians(-60), math.radians(30), 0))

# day: low sun raking through the blinds, soft sky fill
sun = light("D_Sun", "SUN", (0, 0, 10), 4.5, (1.0, 0.88, 0.7), LIGHTS_DAY)
sun.data.angle = math.radians(1.5)
# coming in through the window from outside (+Y), angled down toward the room and a little to the left
sun.rotation_euler = Vector((-0.25, -0.75, -0.6)).normalized().to_track_quat("-Z", "Y").to_euler()
light("D_WindowFill", "AREA", ((WX0 + WX1) / 2, D - 0.2, (WZ0 + WZ1) / 2), 120, (0.8, 0.88, 1.0), LIGHTS_DAY, size=1.7, rot=(math.radians(-90), 0, 0))
light("D_Ambient", "AREA", (0, 0.5, H - 0.1), 90, (1.0, 0.92, 0.82), LIGHTS_DAY, size=5.0)
light("D_Lamp", "POINT", (L.x, L.y - 0.05, L.z + 0.33), 20, (1.0, 0.62, 0.32), LIGHTS_DAY, radius=0.04)

# ------------------------------------------------------------------ world
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]

# ------------------------------------------------------------------ render settings
scene.render.engine = "CYCLES"
scene.cycles.samples = 24 if PREVIEW else SAMPLES
scene.cycles.use_denoising = True
try:
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
except Exception:
    pass
scene.cycles.max_bounces = 6
scene.render.resolution_x = 960 if PREVIEW else 1920
scene.render.resolution_y = 540 if PREVIEW else 1080
scene.render.resolution_percentage = 100
try:
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
except Exception:
    pass

device = "CPU"
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = kind
            prefs.get_devices()
            devs = [d for d in prefs.devices if d.type == kind]
            if devs:
                for d in prefs.devices:
                    d.use = d.type == kind
                scene.cycles.device = "GPU"
                device = kind
                break
        except Exception:
            continue
except Exception:
    pass
print("RENDER DEVICE:", device)

scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 90


# ------------------------------------------------------------------ variants
def set_time(day):
    for ob in LIGHTS_DAY.objects:
        ob.hide_render = not day
    for ob in LIGHTS_NIGHT.objects:
        ob.hide_render = day
    for ob in CITY.objects:
        if ob.get("city"):
            ob.data.materials[0] = M["cityDay"] if day else M["cityNight"]
    bg.inputs["Color"].default_value = (0.55, 0.7, 0.95, 1) if day else (0.01, 0.012, 0.03, 1)
    bg.inputs["Strength"].default_value = 1.0 if day else 0.6
    M["crtScreen"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 1.2 if day else 2.2


def set_layer(layer):
    """Both passes render the whole set; only what the camera sees changes.
    back  = room visible, desks hidden from the camera (they still cast their shadows on the floor).
    front = desks visible, room hidden from the camera (it still lights and reflects onto the desks)."""
    front = layer == "front"
    scene.render.film_transparent = front
    scene.render.image_settings.color_mode = "RGBA" if front else "RGB"
    for ob in FRONT.objects:
        ob.visible_camera = front
    for coll in (ROOM, CITY):
        for ob in coll.objects:
            ob.visible_camera = not front


os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(JS_OUT), exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)

renders = []
for t in ("night", "day"):
    set_time(t == "day")
    for layer in ("back", "front"):
        set_layer(layer)
        path = os.path.join(OUT_DIR, f"{layer}-{t}.webp")
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        renders.append(path)
        print("WROTE", path)

# leave the saved file in its night/back state for editing
set_time(False)
set_layer("back")
bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)

# ------------------------------------------------------------------ hotspots
bpy.context.view_layer.update()
GW, GH = 1600, 900


def project(co):
    p = world_to_camera_view(scene, cam, co)
    return p.x * GW, (1 - p.y) * GH


def bbox_2d(objs):
    xs, ys = [], []
    for ob in objs:
        if ob.type == "FONT":
            dg = bpy.context.evaluated_depsgraph_get()
            corners = [ob.evaluated_get(dg).matrix_world @ Vector(c) for c in ob.evaluated_get(dg).bound_box]
        else:
            corners = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
        for c in corners:
            x, y = project(c)
            xs.append(x)
            ys.append(y)
    pad = 6
    return {"x": round(min(xs) - pad), "y": round(min(ys) - pad), "w": round(max(xs) - min(xs) + 2 * pad), "h": round(max(ys) - min(ys) + 2 * pad)}


groups = {}
for ob in scene.objects:
    if "hotspot" in ob.keys():
        groups.setdefault(ob["hotspot"], []).append(ob)
hotspots = {k: bbox_2d(v) for k, v in groups.items()}

fx, fy = project(bpy.data.objects["PeachesFeet"].location)
hx, hy = project(bpy.data.objects["PeachesHead"].location)
marks = {"peaches": {"x": round(fx), "y": round(fy), "height": round(fy - hy)}}
h = fy - hy
hotspots["peaches"] = {"x": round(fx - h * 0.2), "y": round(hy - h * 0.08), "w": round(h * 0.4), "h": round(h * 0.62)}

meta = {
    "layers": {
        "night": {"back": "assets/scenes/office/back-night.webp", "front": "assets/scenes/office/front-night.webp"},
        "day": {"back": "assets/scenes/office/back-day.webp", "front": "assets/scenes/office/front-day.webp"},
    },
    "hotspots": hotspots,
    "marks": marks,
}
with open(JS_OUT, "w", encoding="utf-8") as f:
    f.write("// Generated by blender/build_office.py. Do not edit by hand; re-run the script.\n")
    f.write("export default " + json.dumps(meta, indent=2) + ";\n")
print("HOTSPOTS", json.dumps(hotspots))
print("DONE")
