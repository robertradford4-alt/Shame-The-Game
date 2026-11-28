"""Case 1 close-ups: tabletop sets shot close, one per clue you can inspect.

    "D:\\Blender Files\\blender.exe" --background --factory-startup --python blender/build_closeups.py -- [--only glass,log] [--preview|--samples 128]

Each close-up becomes its own render ("cu_<id>"): assets/scenes/cu_<id>/back-any.webp plus js/renders/cu_<id>.js
with the click areas, exactly like the rooms. Units are metres; the tabletop is at z = 0.
The mirror is rendered clean: the lipstick message is drawn over it in the game, so renaming Shame still works.
"""
import math
import os
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Build, HERE  # noqa: E402

ARGV = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ONLY = set(ARGV[ARGV.index("--only") + 1].split(",")) if "--only" in ARGV else None
FONTS = "C:/Windows/Fonts/"
R = math.radians


# ---------------------------------------------------------------------- helpers
def start(name, exposure=-2.2):
    b = Build(f"cu_{name}")
    setup = b._setup_render

    def setup_close():
        setup()
        c = b.scene.cycles
        c.max_bounces = 12
        c.transmission_bounces = 12
        c.transparent_max_bounces = 16
        c.glossy_bounces = 6
        b.scene.view_settings.exposure = exposure   # tabletop lights sit close: pull the whole shot down
    b._setup_render = setup_close
    return b


def font(file):
    return bpy.data.fonts.load(FONTS + file, check_existing=True)


def T(b, name, body, loc, size, mat, rot_z=0.0, align="LEFT", face="cour.ttf", hotspot=None, coll="room", extrude=0.0):
    """Text lying flat on a surface (reads toward the camera at -Y)."""
    o = b.text(name, body, loc, size, mat, coll=coll, rot=(0, 0, R(rot_z)), align=align, extrude=extrude, hotspot=hotspot)
    o.data.font = font(face)
    return o


def lathe(b, name, profile, mat, center=(0, 0, 0), segs=96, coll="room", hotspot=None, arc=None):
    """Spin a (radius, z) profile around Z. arc=(a0, a1) in degrees makes a partial shell."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    a0, a1 = (0.0, 360.0) if arc is None else arc
    full = arc is None
    n = segs if full else segs + 1
    rings = []
    for i in range(n):
        a = R(a0 + (a1 - a0) * i / segs)
        rings.append([bm.verts.new((center[0] + r * math.cos(a), center[1] + r * math.sin(a), center[2] + z)) for r, z in profile])
    for i in range(n if full else n - 1):
        r0, r1 = rings[i], rings[(i + 1) % n]
        for j in range(len(profile) - 1):
            bm.faces.new((r0[j], r1[j], r1[j + 1], r0[j + 1]))
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    o = bpy.data.objects.new(name, me)
    o.data.materials.append(mat)
    if hotspot:
        o["hotspot"] = hotspot
    return b._link(o, coll)


def image_plane(b, name, path, center, size, rot_z=0.0, rough=0.15, coll="room", hotspot=None):
    m = bpy.data.materials.new(name + "Mat")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path, check_existing=True)
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    bpy.ops.mesh.primitive_plane_add(size=1, location=center)
    o = bpy.context.active_object
    o.name = name
    o.scale = (size[0], size[1], 1)
    o.rotation_euler = (0, 0, R(rot_z))
    o.data.materials.append(m)
    for c in o.users_collection:
        c.objects.unlink(o)
    if hotspot:
        o["hotspot"] = hotspot
    return b._link(o, coll)


def streak_mat(b, name, color, density=0.55):
    """Rubber skid: dark where stretched noise passes a threshold, see-through elsewhere."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.blend_method = "HASHED" if hasattr(m, "blend_method") else None
    nt = m.node_tree
    out = nt.nodes["Material Output"]
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = 0.6
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (26.0, 0.5, 1.0)       # long streaks along the drag
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 3.0
    nz.inputs["Detail"].default_value = 6.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = density - 0.12
    ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    ramp.color_ramp.elements[1].position = density + 0.08
    ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    grad = nt.nodes.new("ShaderNodeTexGradient")              # fade out toward both ends of the stroke
    grad.gradient_type = "SPHERICAL"
    gmap = nt.nodes.new("ShaderNodeMapping")
    gmap.inputs["Location"].default_value = (-1.0, -0.6, 0.0)
    gmap.inputs["Scale"].default_value = (2.0, 1.2, 0.0)          # fade across the stroke, not through its thickness
    mul = nt.nodes.new("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    # generated coords run 0..1 across each box, whatever its real size
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(tc.outputs["Generated"], gmap.inputs["Vector"])
    nt.links.new(gmap.outputs["Vector"], grad.inputs["Vector"])
    nt.links.new(ramp.outputs["Color"], mul.inputs[0])
    nt.links.new(grad.outputs["Fac"], mul.inputs[1])
    nt.links.new(mul.outputs["Value"], bsdf.inputs["Alpha"])
    return m


def shot(b, loc, target, lens=40, fstop=None, focus=None):
    cam = b.camera(loc, (0, 0, 0), lens=lens)
    b.aim(cam, target)
    if fstop:
        cam.data.dof.use_dof = True
        cam.data.dof.aperture_fstop = fstop
        cam.data.dof.focus_distance = focus or (cam.location - __import__("mathutils").Vector(target)).length
    return cam


def soft(b, name, loc, energy, color=(1.0, 0.92, 0.8), size=0.6, target=(0, 0, 0)):
    return b.light(name, "AREA", loc, energy, color, "night", size=size, target=target)


def finish(b, props=None):
    b.sky["night"] = ((0.02, 0.018, 0.016), 0.3)
    b.render([{"name": "any", "day": False}], props=props or {}, front=False)


def desk(b, mat, size=(2.0, 1.4)):
    b.box("Desk", (0, 0, -0.02), (size[0], size[1], 0.04), mat, bevel=0.003)


# ---------------------------------------------------------------------- the close-ups
def scuffs():
    """Service stairs, looking up the treads: two heel-drag lines running UP."""
    b = start("scuffs")
    P = b.principled
    conc = b.grime("WetConcrete", (0.42, 0.41, 0.38), (0.24, 0.23, 0.21), scale=9, rough=0.32)
    wall = b.grime("StairWall", (0.55, 0.56, 0.5), (0.36, 0.37, 0.33), scale=3, rough=0.85)
    nose = P("Nosing", (0.6, 0.48, 0.08), rough=0.55, metal=0.4)
    skid = streak_mat(b, "Skid", (0.012, 0.01, 0.008), 0.42)
    yellow = P("Marker", (0.95, 0.72, 0.05), rough=0.45)
    TR, RI = 0.28, 0.17
    for k in range(9):
        b.box(f"Step{k}", (0, TR * k + TR / 2, RI * (k + 1) / 2), (1.1, TR, RI * (k + 1)), conc, bevel=0.004)
        b.box(f"Nose{k}", (0, TR * k + 0.02, RI * (k + 1) + 0.002), (1.08, 0.04, 0.004), nose)
    for sx in (-1, 1):
        b.box(f"Wall{sx}", (sx * 0.6, 1.2, 1.2), (0.1, 4.0, 3.2), wall)
    b.cyl("Rail", (-0.52, 1.1, 1.0), 0.02, 3.0, b.M["steel"], rot=(R(90) - math.atan2(RI, TR), 0, 0))
    # drag marks: two lines of heel scuffs up the treads, smeared over each nose
    for k in range(7):
        for i, sx in enumerate((-0.085, 0.085)):
            jx = sx + 0.012 * math.sin(k * 1.7 + i)
            top = RI * (k + 1)
            o = b.box(f"ScuffT{k}{i}", (jx, TR * k + 0.1, top + 0.0008), (0.06, 0.2, 0.0004), skid, hotspot="marks", rot=(0, 0, R(3 * math.sin(k + i))))
            o.data.materials[0] = skid
            # the heel catches the nosing: a darker smudge over the edge
            b.box(f"ScuffN{k}{i}", (jx, TR * k + 0.004, top + 0.0012), (0.03, 0.03, 0.0004), streak_mat(b, f"Smudge{k}{i}", (0.01, 0.008, 0.006), 0.45), hotspot="marks")
    # evidence marker + scale (shown once the scuffs are logged)
    tent = []
    for s in (-1, 1):
        tent.append(b.box(f"Tent{s}", (0.33, TR * 2 + 0.12 + s * 0.022, RI * 3 + 0.021), (0.09, 0.05, 0.002), yellow, coll="props", rot=(R(s * 62), 0, 0)))
    tent.append(T(b, "TentNum", "1", (0.33, TR * 2 + 0.097, RI * 3 + 0.024), 0.03, b.M["ink"], align="CENTER", face="impact.ttf", coll="props"))
    tent[-1].rotation_euler = (R(62), 0, 0)
    ruler = b.box("Ruler", (0.0, TR * 2 + 0.22, RI * 3 + 0.0015), (0.3, 0.03, 0.002), b.M["white"], coll="props")
    tent.append(ruler)
    for t in range(16):
        tent.append(b.box(f"Tick{t}", (-0.14 + t * 0.0187, TR * 2 + 0.21, RI * 3 + 0.003), (0.002, 0.012 if t % 5 else 0.02, 0.0006), b.M["ink"], coll="props"))
    shot(b, (0.05, -0.35, 1.45), (0.0, 0.95, 0.55), lens=30)
    b.light("Tube", "AREA", (0, 1.4, 2.4), 90, (0.85, 0.93, 1.0), "night", size=1.2, target=(0, 1.0, 0.6))
    soft(b, "Bounce", (0.3, -0.8, 1.2), 12, (1.0, 0.85, 0.7), size=1.0, target=(0, 0.6, 0.5))
    for o in tent:
        o.visible_shadow = False   # hidden until found: no shadow or reflection in the plain shot either
        o.visible_glossy = False
    finish(b, props={"marker": {"objects": tent, "layer": "back"}})


def bag():
    """Marcus Bell's belongings laid out in an evidence tray."""
    b = start("bag")
    P = b.principled
    steel = P("TableSteel", (0.32, 0.33, 0.35), rough=0.4, metal=0.7)
    kraft = P("Tray", (0.5, 0.42, 0.3), rough=0.85)
    leather = b.wood("Leather", (0.12, 0.06, 0.03), (0.22, 0.12, 0.06), scale=40, stretch=1, rough=0.55)
    sock = P("Sock", (0.035, 0.035, 0.05), rough=0.95)
    gold = P("Keycard", (0.72, 0.55, 0.22), rough=0.35, metal=0.6)
    enamel = P("Dial", (0.93, 0.92, 0.88), rough=0.2)
    strap = P("Strap", (0.06, 0.05, 0.045), rough=0.6)
    red = P("LabelRed", (0.5, 0.05, 0.04), rough=0.6)
    blue = P("PenBlue", (0.06, 0.13, 0.32), rough=0.25)
    crack = P("Crack", (1, 1, 1), rough=0.1, emit=(1, 1, 1), strength=0.4)
    desk(b, steel)
    b.box("Tray", (0, 0, 0.003), (0.84, 0.54, 0.006), kraft, bevel=0.002)
    for sx in (-1, 1):
        b.box(f"TrayLip{sx}", (sx * 0.42, 0, 0.012), (0.006, 0.54, 0.024), kraft)
    b.box("TrayLipBack", (0, 0.27, 0.012), (0.84, 0.006, 0.024), kraft)
    b.box("Label", (-0.3, 0.215, 0.0065), (0.17, 0.04, 0.001), red)
    T(b, "LabelText", "EVIDENCE", (-0.3, 0.215, 0.0072), 0.026, b.M["white"], align="CENTER", face="impact.ttf").data.align_y = "CENTER"
    T(b, "CaseNo", "BHPD #94-1187  BELL, M.", (0.385, 0.215, 0.0068), 0.014, b.M["ink"], align="RIGHT")
    # wallet
    b.box("Wallet", (-0.24, 0.05, 0.015), (0.115, 0.09, 0.018), leather, bevel=0.006, hotspot="wallet", rot=(0, 0, R(-8)))
    b.box("WalletFold", (-0.24, 0.05, 0.0245), (0.105, 0.002, 0.001), P("Seam", (0.05, 0.03, 0.02)), hotspot="wallet", rot=(0, 0, R(-8)))
    # wristwatch stopped at 9:12, crystal cracked
    WX, WY, WZ = 0.02, 0.03, 0.009
    for s in (-1, 1):
        b.box(f"Strap{s}", (WX, WY + s * 0.07, 0.006), (0.022, 0.1, 0.005), strap, bevel=0.002, hotspot="watch")
    b.cyl("WatchCase", (WX, WY, WZ), 0.024, 0.012, b.M["chrome"], hotspot="watch")
    b.cyl("WatchDial", (WX, WY, WZ + 0.0062), 0.0205, 0.001, enamel, hotspot="watch")
    for i in range(12):
        a = R(90 - i * 30)
        b.box(f"Tick{i}", (WX + 0.0175 * math.cos(a), WY + 0.0175 * math.sin(a), WZ + 0.0068), (0.0012, 0.004 if i % 3 else 0.006, 0.0005), b.M["ink"], rot=(0, 0, a - R(90)))
    for nm, ang, ln, wd in (("Hour", 90 - (9 + 12 / 60) * 30, 0.011, 0.0018), ("Minute", 90 - 12 * 6, 0.016, 0.0012)):
        a = R(ang)
        b.box(nm, (WX + ln / 2 * math.cos(a), WY + ln / 2 * math.sin(a), WZ + 0.0072), (ln, wd, 0.0005), b.M["ink"], rot=(0, 0, a))
    b.cyl("Pin", (WX, WY, WZ + 0.0076), 0.0012, 0.0006, b.M["ink"])
    for i, pts in enumerate((((-0.016, 0.01), (-0.004, 0.002), (0.006, 0.012)), ((-0.004, 0.002), (0.004, -0.012), (0.014, -0.006)))):
        b.curve(f"Crack{i}", [(WX + x, WY + y, WZ + 0.0085) for x, y in pts], crack, radius=0.0003)
    # sock with the Room 1114 key card tucked inside
    g = R(-14)
    SX, SY = 0.22, -0.06

    def rot(x, y):
        return SX + x * math.cos(g) - y * math.sin(g), SY + x * math.sin(g) + y * math.cos(g)
    path = [rot(0.0, 0.12), rot(0.004, 0.04), rot(-0.004, -0.04), rot(-0.03, -0.085), rot(-0.09, -0.095), rot(-0.125, -0.085)]
    so = b.curve("Sock", [(x, y, 0.012) for x, y in path], sock, radius=0.034, hotspot="sock")
    so.data.bevel_resolution = 6
    so.scale.z = 0.4
    so.data.use_fill_caps = True
    b.cyl("SockCuff", (*rot(0.0, 0.118), 0.012), 0.035, 0.012, P("Cuff", (0.06, 0.06, 0.08), rough=0.95), rot=(R(90), 0, g), hotspot="sock").scale.y = 0.4
    b.box("Card", (*rot(0.002, 0.135), 0.02), (0.054, 0.086, 0.0012), gold, hotspot="sock", rot=(0, 0, g + R(4)))
    T(b, "CardText", "BELCOURT", (*rot(0.002, 0.163), 0.0208), 0.009, b.M["ink"], rot_z=math.degrees(g) + 4, align="CENTER", face="georgia.ttf", hotspot="sock")
    # pen + receipt from Valentin & Co.
    b.cyl("Pen", (-0.24, -0.07, 0.006), 0.005, 0.135, blue, rot=(0, R(90), R(6)))
    b.cyl("PenClip", (-0.19, -0.065, 0.011), 0.0015, 0.04, b.M["chrome"], rot=(0, R(90), R(6)))
    b.box("Receipt", (-0.22, -0.17, 0.0064), (0.08, 0.1, 0.0005), b.M["paper"], hotspot="receipt", rot=(0, 0, R(4)))
    for i, line in enumerate(("VALENTIN & CO.", "DELIVERY 9:00 PM", "SIGN ON RECEIPT", "", "  ___________")):
        if line:
            T(b, f"Rcpt{i}", line, (-0.255, -0.135 - i * 0.012, 0.0068), 0.0068, b.M["ink"], rot_z=4, hotspot="receipt")
    shot(b, (0.0, -0.34, 0.7), (0.0, 0.0, 0.0), lens=42)
    soft(b, "Softbox", (0.0, -0.1, 1.2), 55, (1.0, 0.97, 0.92), size=1.2)
    soft(b, "Rim", (0.6, 0.6, 0.5), 15, (0.8, 0.88, 1.0), size=0.5)
    finish(b)


def log():
    """Pruitt's daily log on the security desk, the camera outage in red."""
    b = start("log")
    P = b.principled
    desk(b, P("Laminate", (0.32, 0.33, 0.33), rough=0.5))
    navy = P("Binder", (0.06, 0.1, 0.22), rough=0.45)
    paper = P("LogPaper", (0.9, 0.87, 0.78), rough=0.9)
    rule = P("Rule", (0.5, 0.62, 0.8), rough=0.9)
    margin = P("Margin", (0.8, 0.4, 0.4), rough=0.9)
    pen_blue = P("InkBlue", (0.04, 0.08, 0.22), rough=0.5)
    red = P("InkRedLog", (0.42, 0.06, 0.05), rough=0.5)
    ring = P("CoffeeRing", (0.3, 0.18, 0.09), rough=0.6)
    b.box("Binder", (0, 0, 0.006), (0.44, 0.32, 0.012), navy, bevel=0.004)
    b.box("Paper", (0, -0.002, 0.0125), (0.38, 0.28, 0.0006), paper)
    for i in range(14):
        b.box(f"Rule{i}", (0, 0.09 - i * 0.017, 0.01285), (0.38, 0.0008, 0.0002), rule)
    b.box("Margin", (-0.125, -0.002, 0.01287), (0.0012, 0.28, 0.0002), margin)
    T(b, "Title", "BELCOURT SECURITY  -  DAILY LOG", (-0.175, 0.112, 0.0131), 0.013, P("TitleInk", (0.08, 0.1, 0.2)), face="courbd.ttf")
    entries = [
        ("18:00", "Shift start. All cameras OK.  - G.P."),
        ("19:30", "Floor 4 noise complaint. Resolved."),
        ("20:50", "Rm 1114 guest departed (valet)."),
        ("21:05", "CAMERAS OFFLINE - scheduled maint."),
        ("21:35", "Cameras restored.  - G. Pruitt"),
        ("21:40", "Porter reports body, service stairs."),
        ("21:44", "BHPD notified. Scene secured - G.P."),
    ]
    for i, (t, txt) in enumerate(entries):
        y = 0.089 - i * 0.034 + 0.002
        ink = red if i in (3, 4) else pen_blue
        T(b, f"Time{i}", t, (-0.178, y, 0.0131), 0.0105, b.M["ink"], hotspot="entries")
        T(b, f"Entry{i}", txt, (-0.118, y, 0.0131), 0.0128, ink, face="segoesc.ttf", hotspot="entries", rot_z=0.4 * math.sin(i))
    b.torus("Ring", (0.15, -0.095, 0.0129), 0.034, 0.0022, ring, rot=(0, 0, 0))
    bpy.data.objects["Ring"].scale.z = 0.08
    b.cyl("LogPen", (0.27, 0.02, 0.006), 0.005, 0.14, b.M["black"], rot=(R(90), 0, R(-18)))
    lathe(b, "Mug", [(0.0, 0.0), (0.04, 0.0), (0.042, 0.1), (0.038, 0.1), (0.036, 0.005), (0.0, 0.005)], P("MugWhite", (0.85, 0.84, 0.8), rough=0.3), center=(0.3, 0.19, 0))
    shot(b, (0.0, -0.33, 0.5), (0.0, 0.005, 0.0), lens=40)
    soft(b, "DeskLamp", (-0.35, 0.15, 0.6), 30, (1.0, 0.88, 0.7), size=0.4)
    soft(b, "Monitors", (0.2, 0.5, 0.4), 18, (0.7, 0.85, 1.0), size=0.8)
    soft(b, "Fill", (0.0, -0.6, 0.6), 8, (1.0, 0.95, 0.9), size=1.0)
    finish(b)


def glass():
    """One champagne flute on the nightstand in 1114, lipstick on the rim."""
    b = start("glass")
    P = b.principled
    desk(b, b.wood("Nightstand", (0.05, 0.025, 0.012), (0.12, 0.06, 0.03), scale=3, stretch=10, rough=0.25), size=(1.4, 1.0))
    flute = P("Flute", (1, 1, 1), rough=0.0, transmission=1.0)
    flute.node_tree.nodes["Principled BSDF"].inputs["IOR"].default_value = 1.5
    wine = P("Champagne", (0.95, 0.78, 0.38), rough=0.0, transmission=1.0)
    wine.node_tree.nodes["Principled BSDF"].inputs["IOR"].default_value = 1.33
    plum = P("Lipstick", (0.11, 0.008, 0.03), rough=0.35)
    outer = [(0.0, 0.0), (0.036, 0.0), (0.036, 0.003), (0.008, 0.006), (0.0035, 0.012), (0.0035, 0.095), (0.008, 0.105),
             (0.02, 0.125), (0.029, 0.16), (0.0315, 0.2), (0.031, 0.235)]
    inner = [(0.0295, 0.235), (0.03, 0.2), (0.0275, 0.16), (0.0185, 0.126), (0.007, 0.108), (0.0, 0.106)]
    lathe(b, "Glass", outer + inner, flute, hotspot="lipstick")
    lathe(b, "Wine", [(0.0, 0.1065), (0.007, 0.1085), (0.0183, 0.1265), (0.0272, 0.16), (0.0285, 0.172), (0.0, 0.172)], wine, hotspot="lipstick")
    # lip print on the rim, facing the camera
    # lip print on the rim facing the camera: upper lip with a cupid's bow, fuller lower lip
    for i in range(21):
        t = i / 10 - 1
        a = R(-91 + t * 12)
        for row in (0, 1):
            if row == 0:
                z = 0.2313 + 0.0009 * (1 - t * t) - 0.0008 * math.exp(-(t / 0.18) ** 2)
                rz = 0.0019 * (1 - 0.55 * t * t)
            else:
                z = 0.2262 - 0.0007 * (1 - t * t)
                rz = 0.0024 * (1 - 0.65 * t * t)
            o = b.sphere(f"Lip{row}{i}", (0.0314 * math.cos(a), 0.0314 * math.sin(a), z), 1.0, plum, scale=(0.0006, 0.0021, rz), hotspot="lipstick")
            o.rotation_euler = (0, 0, a)
    # the room behind, out of focus: a lamp, city lights through the window
    b.box("Wall", (0, 1.6, 0.8), (4, 0.1, 2.4), P("RoomWall", (0.2, 0.13, 0.1), rough=0.8))
    lamp = P("LampGlow", (1, 0.8, 0.5), emit=(1.0, 0.72, 0.4), strength=8)
    b.sphere("LampShade", (-0.45, 0.9, 0.35), 0.12, lamp, scale=(1, 1, 0.8))
    city = P("CityBokeh", (1, 0.85, 0.6), emit=(1.0, 0.8, 0.55), strength=12)
    import random
    random.seed(4)
    for i in range(26):
        b.sphere(f"Bokeh{i}", (random.uniform(-0.2, 1.2), 1.5, random.uniform(0.15, 0.7)), random.uniform(0.006, 0.014), city)
    shot(b, (0.0, -0.78, 0.27), (0.0, 0.0, 0.14), lens=64, fstop=2.8, focus=0.8)
    soft(b, "Key", (0.35, -0.3, 0.4), 18, (1.0, 0.9, 0.78), size=0.9, target=(0, 0, 0.15))
    soft(b, "RimLeft", (-0.3, 0.35, 0.3), 25, (1.0, 0.75, 0.5), size=0.3, target=(0, 0, 0.15))
    strip = soft(b, "Strip", (0.25, 0.45, 0.35), 30, (1.0, 0.92, 0.85), size=0.25, target=(0, 0, 0.15))
    strip.visible_transmission = False
    finish(b)


def envelope():
    """Nico's desk drawer: a cash envelope and a Club Mirage matchbook."""
    b = start("envelope")
    P = b.principled
    wood = b.wood("DrawerWood", (0.12, 0.06, 0.03), (0.22, 0.12, 0.06), scale=4, stretch=12, rough=0.45)
    felt = P("Felt", (0.07, 0.12, 0.08), rough=1.0)
    env = P("Envelope", (0.85, 0.78, 0.62), rough=0.85)
    bill = P("Bill", (0.4, 0.48, 0.36), rough=0.8)
    billInk = P("BillInk", (0.12, 0.22, 0.13), rough=0.7)
    black = P("Matchbook", (0.015, 0.015, 0.018), rough=0.4)
    orange = P("Neon", (0.95, 0.4, 0.12), rough=0.35, emit=(0.95, 0.4, 0.12), strength=0.6)
    lilac = P("Lilac", (0.85, 0.72, 1.0), rough=0.35, emit=(0.85, 0.72, 1.0), strength=0.4)
    b.box("Floor", (0, 0, -0.005), (0.6, 0.42, 0.01), felt)
    for sx in (-1, 1):
        b.box(f"Side{sx}", (sx * 0.31, 0, 0.04), (0.02, 0.44, 0.1), wood, bevel=0.003)
    b.box("Back", (0, 0.22, 0.04), (0.64, 0.02, 0.1), wood)
    b.box("Front", (0, -0.22, 0.04), (0.64, 0.02, 0.1), wood)
    b.box("Rim", (0, -0.2, 0.09), (0.64, 0.06, 0.02), wood)
    g = R(-6)
    b.box("Envelope", (-0.07, 0.02, 0.004), (0.24, 0.12, 0.004), env, bevel=0.001, hotspot="envelope", rot=(0, 0, g))
    b.box("Flap", (-0.065, 0.1, 0.006), (0.24, 0.05, 0.0015), env, hotspot="envelope", rot=(R(-12), 0, g))
    for i in range(3):
        o = b.box(f"Bill{i}", (-0.09 + i * 0.012, 0.075 + i * 0.008, 0.0075 + i * 0.0008), (0.156, 0.066, 0.0004), bill, hotspot="envelope", rot=(0, 0, g + R(i * 3)))
        T(b, f"Hundred{i}", "100", (-0.15 + i * 0.012, 0.09 + i * 0.008, 0.0081 + i * 0.0008), 0.016, billInk, rot_z=math.degrees(g) + i * 3, face="georgia.ttf", hotspot="envelope")
    m = R(10)
    b.box("Matchbook", (0.17, -0.05, 0.004), (0.05, 0.075, 0.007), black, bevel=0.001, hotspot="envelope", rot=(0, 0, m))
    T(b, "Club", "Club", (0.169, -0.03, 0.0081), 0.014, orange, rot_z=10, align="CENTER", face="segoesc.ttf", hotspot="envelope")
    T(b, "Mirage", "MIRAGE", (0.172, -0.05, 0.0081), 0.011, lilac, rot_z=10, align="CENTER", face="impact.ttf", hotspot="envelope")
    b.box("Strike", (0.176, -0.077, 0.0081), (0.035, 0.006, 0.0004), P("Strike", (0.25, 0.15, 0.1), rough=1.0), rot=(0, 0, m))
    # drawer junk
    yellow = P("Pencil", (0.85, 0.62, 0.08), rough=0.5)
    for i in range(2):
        b.cyl(f"Pencil{i}", (0.05 + i * 0.03, -0.15, 0.005), 0.0035, 0.17, yellow, verts=6, rot=(0, R(90), R(8 - i * 14)))
    for i in range(4):
        b.torus(f"Clip{i}", (0.22 + i * 0.012, 0.12 - i * 0.02, 0.001), 0.007, 0.0006, b.M["chrome"])
        bpy.data.objects[f"Clip{i}"].scale = (0.4, 1, 1)
    b.box("Notepad", (0.2, 0.12, 0.006), (0.09, 0.13, 0.012), b.M["paper"], rot=(0, 0, R(-4)))
    T(b, "NotepadHead", "THE BELCOURT", (0.2, 0.17, 0.0122), 0.009, P("Burgundy", (0.35, 0.05, 0.08)), rot_z=-4, align="CENTER", face="georgia.ttf")
    shot(b, (0.0, -0.24, 0.52), (0.0, 0.0, 0.0), lens=34)
    soft(b, "Overhead", (0.05, -0.05, 0.8), 35, (1.0, 0.86, 0.66), size=0.6)
    soft(b, "Lobby", (-0.6, -0.5, 0.5), 10, (1.0, 0.8, 0.55), size=1.0)
    finish(b)


def rent():
    """The final notice on Shame's desk, with Peaches' skull in the corner."""
    b = start("rent")
    P = b.principled
    desk(b, b.wood("DeskTop", (0.1, 0.05, 0.025), (0.2, 0.11, 0.05), scale=3, stretch=14, rough=0.35))
    paper = P("Notice", (0.9, 0.88, 0.8), rough=0.9)
    red = P("NoticeRed", (0.55, 0.06, 0.05), rough=0.6)
    ballpoint = P("Ballpoint", (0.03, 0.05, 0.18), rough=0.5)
    g = -2
    b.box("Letter", (0, 0, 0.0003), (0.216, 0.279, 0.0006), paper, rot=(0, 0, R(g)))

    def at(x, y):
        a = R(g)
        return x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a)
    T(b, "Head", "FINAL NOTICE", (*at(0, 0.105), 0.0008), 0.022, red, rot_z=g, align="CENTER", face="impact.ttf")
    b.box("HeadRule", (*at(0, 0.09), 0.0008), (0.17, 0.0016, 0.0002), red, rot=(0, 0, R(g)))
    lines = ["To: Shame Investigations", "Suite 4, 8812 Wilshire Blvd", "", "RENT OWED:     $600.00", "DUE:           DAY 7", "",
             "Pay or the locks change.", 'No excuses. No "cases".', "No sweet talk this time.", "", "                 - Mgmt."]
    for i, line in enumerate(lines):
        if line:
            T(b, f"Line{i}", line, (*at(-0.085, 0.065 - i * 0.0135), 0.0008), 0.0085, b.M["ink"], rot_z=g)
    # Peaches' skull, bottom right, in ballpoint
    cx, cy = at(0.065, -0.1)
    pts = [(cx + 0.016 * math.cos(t / 20 * math.tau), cy + 0.018 * math.sin(t / 20 * math.tau) + 0.004, 0.0009) for t in range(20)]
    b.poly_curve("SkullHead", pts, ballpoint, radius=0.0005)
    b.poly_curve("SkullJaw", [(cx - 0.009, cy - 0.012, 0.0009), (cx - 0.009, cy - 0.022, 0.0009), (cx + 0.009, cy - 0.022, 0.0009), (cx + 0.009, cy - 0.012, 0.0009)], ballpoint, radius=0.0005, cyclic=False)
    for sx in (-1, 1):
        b.cyl(f"Eye{sx}", (cx + sx * 0.0065, cy + 0.004, 0.0009), 0.0042, 0.0002, ballpoint)
    b.poly_curve("Nose", [(cx, cy - 0.002, 0.0009), (cx - 0.002, cy - 0.006, 0.0009), (cx + 0.002, cy - 0.006, 0.0009)], ballpoint, radius=0.0004)
    for t in range(4):
        b.poly_curve(f"Tooth{t}", [(cx - 0.0045 + t * 0.003, cy - 0.012, 0.0009), (cx - 0.0045 + t * 0.003, cy - 0.022, 0.0009)], ballpoint, radius=0.0003, cyclic=False)
    T(b, "Doodle", "pay it!!", (cx - 0.012, cy - 0.034, 0.0009), 0.008, ballpoint, rot_z=g + 8, face="Inkfree.ttf")
    lathe(b, "RentMug", [(0.0, 0.0), (0.042, 0.0), (0.044, 0.1), (0.04, 0.1), (0.038, 0.005), (0.0, 0.005)], P("MugRed", (0.4, 0.05, 0.04), rough=0.3), center=(0.2, 0.15, 0))
    b.cyl("Coffee", (0.2, 0.15, 0.085), 0.038, 0.002, P("Coffee", (0.05, 0.025, 0.01), rough=0.1))
    shot(b, (0.0, -0.22, 0.52), (0.0, 0.0, 0.0), lens=38)
    soft(b, "Lamp", (-0.35, 0.25, 0.5), 28, (1.0, 0.82, 0.58), size=0.35)
    soft(b, "Window", (0.5, 0.2, 0.6), 10, (0.75, 0.82, 1.0), size=1.0)
    finish(b)


def photo():
    """Sunny's photo: a street shot of Angela on Rodeo, two nights ago."""
    b = start("photo")
    P = b.principled
    desk(b, b.wood("SunnyDesk", (0.1, 0.05, 0.025), (0.2, 0.11, 0.05), scale=3, stretch=14, rough=0.35))
    g = 3
    border = P("PrintBorder", (0.92, 0.9, 0.84), rough=0.3)
    b.box("Print", (0, -0.004, 0.0004), (0.17, 0.155, 0.0008), border, rot=(0, 0, R(g)))
    image_plane(b, "PrintImage", os.path.join(HERE, "tex", "photo_rodeo.png"), (-0.0007, 0.008, 0.0009), (0.15, 0.1125), rot_z=g, rough=0.12)
    a = R(g)
    T(b, "Caption", "Rodeo Dr.  \u00b7  2 days ago", (0.003 * math.cos(a) + 0.062 * math.sin(a), -0.062 * math.cos(a), 0.0009), 0.008,
      P("Sharpie", (0.03, 0.03, 0.05), rough=0.5), rot_z=g, align="CENTER", face="segoesc.ttf")
    # a BHPD folder underneath and Sunny's coffee
    b.box("Folder", (-0.03, 0.04, -0.0002), (0.32, 0.24, 0.0006), P("Manila", (0.78, 0.65, 0.4), rough=0.8), rot=(0, 0, R(-5)))
    T(b, "FolderTab", "BHPD - BELL, M.", (-0.13, 0.15, 0.0002), 0.008, b.M["ink"], rot_z=-5)
    lathe(b, "SunnyCup", [(0.0, 0.0), (0.035, 0.0), (0.042, 0.1), (0.039, 0.1), (0.033, 0.005), (0.0, 0.005)], P("PaperCup", (0.9, 0.88, 0.84), rough=0.7), center=(0.17, 0.12, 0))
    shot(b, (0.0, -0.17, 0.38), (0.0, 0.005, 0.0), lens=40)
    soft(b, "Overhead", (0.1, 0.0, 0.7), 30, (1.0, 0.93, 0.85), size=0.8)
    soft(b, "Glint", (-0.3, 0.4, 0.3), 12, (0.85, 0.9, 1.0), size=0.4)
    finish(b)


def mirror():
    """The bathroom mirror in 1114 (the lipstick note is drawn over it in the game)."""
    b = start("mirror")
    P = b.principled
    tile = b.grime("Tile", (0.55, 0.5, 0.45), (0.42, 0.37, 0.33), scale=6, rough=0.3)
    b.box("WallBack", (0, 0.05, 1.4), (3, 0.1, 2.8), tile)
    b.box("WallBehindCam", (0, -2.6, 1.4), (5, 0.1, 2.8), P("Wallpaper", (0.28, 0.12, 0.12), rough=0.8))
    for sx in (-1, 1):
        b.box(f"Side{sx}", (sx * 2.4, -1.3, 1.4), (0.1, 2.8, 2.8), P("SideWall", (0.2, 0.1, 0.1), rough=0.8))
    b.box("Ceiling", (0, -1.3, 2.8), (5, 2.8, 0.1), P("Ceil", (0.5, 0.48, 0.45), rough=0.9))
    b.box("Floor", (0, -1.3, -0.05), (5, 2.8, 0.1), b.checker("BathFloor", (0.8, 0.78, 0.74), (0.1, 0.1, 0.1), scale=4))
    b.box("Counter", (0, -0.25, 0.86), (1.6, 0.55, 0.05), b.marble("Counter", (0.85, 0.82, 0.78), (0.4, 0.38, 0.36)), bevel=0.01)
    b.box("Vanity", (0, -0.25, 0.42), (1.55, 0.5, 0.84), P("VanityWood", (0.12, 0.06, 0.03), rough=0.4))
    lathe(b, "Basin", [(0.0, -0.06), (0.16, -0.06), (0.2, 0.0), (0.21, 0.005), (0.0, 0.005)], P("Porcelain", (0.92, 0.92, 0.9), rough=0.1), center=(0, -0.25, 0.86))
    b.cyl("Faucet", (0, -0.02, 0.97), 0.015, 0.2, b.M["brass"])
    b.cyl("Spout", (0, -0.08, 1.06), 0.012, 0.13, b.M["brass"], rot=(R(90), 0, 0))
    # oval mirror in a gold frame
    mirror = P("Mirror", (0.9, 0.9, 0.9), rough=0.02, metal=1.0)
    frame = b.torus("Frame", (0, 0.0, 1.55), 0.42, 0.016, b.M["brass"], rot=(R(90), 0, 0))
    frame.scale = (0.78, 1.0, 1.0)
    face = b.cyl("Glass", (0, 0.0, 1.55), 0.42, 0.01, mirror, rot=(R(90), 0, 0), smooth=False)   # flat, or the edge acts like a fisheye
    face.scale = (0.78, 1.0, 1.0)
    glow = P("Sconce", (1, 0.85, 0.6), emit=(1.0, 0.8, 0.55), strength=12)
    for sx in (-1, 1):
        b.cyl(f"SconceShade{sx}", (sx * 0.55, -0.04, 1.62), 0.05, 0.16, glow)
        b.cyl(f"SconceArm{sx}", (sx * 0.55, 0.0, 1.5), 0.01, 0.12, b.M["brass"], rot=(R(90), 0, 0))
    b.cyl("Lipstick", (0.25, -0.2, 0.92), 0.009, 0.06, b.M["brass"])
    b.cyl("LipstickBullet", (0.25, -0.2, 0.96), 0.007, 0.02, P("Plum", (0.25, 0.02, 0.06), rough=0.3))
    b.cyl("Cap", (0.31, -0.18, 0.885), 0.01, 0.05, b.M["brass"], rot=(0, R(90), R(20)))
    # behind the camera, seen in the mirror: a towel and the door
    b.box("Towel", (-0.6, -2.54, 1.2), (0.45, 0.04, 0.7), P("Towel", (0.85, 0.82, 0.75), rough=1.0))
    b.box("Door", (0.5, -2.54, 1.05), (0.8, 0.04, 2.1), P("DoorWood", (0.2, 0.1, 0.05), rough=0.4))
    shot(b, (0.0, -1.25, 1.45), (0.0, 0.0, 1.45), lens=34)
    b.light("Vanity", "AREA", (0, -0.6, 2.4), 60, (1.0, 0.86, 0.68), "night", size=0.8, target=(0, 0, 1.2))
    soft(b, "SconceL", (-0.55, -0.15, 1.62), 8, (1.0, 0.8, 0.55), size=0.12, target=(0, -1, 1.4))
    soft(b, "SconceR", (0.55, -0.15, 1.62), 8, (1.0, 0.8, 0.55), size=0.12, target=(0, -1, 1.4))
    finish(b)


ALL = {"scuffs": scuffs, "bag": bag, "log": log, "glass": glass, "envelope": envelope, "rent": rent, "photo": photo, "mirror": mirror}
for key, fn in ALL.items():
    if ONLY is None or key in ONLY:
        print("=== CLOSE-UP", key)
        fn()
