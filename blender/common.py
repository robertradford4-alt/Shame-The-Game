"""Shared toolkit for the scene build scripts.

A build script does:
    from common import Build
    b = Build("lobby")
    ... b.box(...), b.light(...), b.camera(...)
    b.render(variants=[...], props={...})

Collections
  room     the set; seen in the "back" pass
  front    furniture nearest the camera; seen in the "front" pass (transparent background)
  props    objects that come and go during play (a glass you pick up); each prop group gets its own transparent pass
  day / night   lights for each time of day
  city     buildings outside windows (materials swap between day and night)
  marks    empties: "<who>Feet" and "<who>Head" mark where a drawn character stands

Every pass renders the whole set; only what the camera sees changes, so shadows and bounce light stay correct.
Objects with a custom property "hotspot" become click areas, projected through the game camera.
"""
import bpy
import bmesh
import json
import math
import os
import random
import sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.dirname(HERE)
GW, GH = 1600, 900


class Build:
    def __init__(self, name, seed=7):
        self.name = name
        argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
        self.samples = int(argv[argv.index("--samples") + 1]) if "--samples" in argv else 128
        self.preview = "--preview" in argv
        random.seed(seed)
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.scene = bpy.context.scene
        self.out_dir = os.path.join(GAME, "assets", "scenes", name)
        self.js_out = os.path.join(GAME, "js", "renders", f"{name}.js")
        self.blend_out = os.path.join(HERE, f"{name}.blend")
        self.C = {}
        for c in ("room", "front", "props", "day", "night", "city", "marks"):
            self.coll(c)
        self.M = {}
        self._stock_materials()
        self.cam = None
        self.world = bpy.data.worlds.new("World")
        self.scene.world = self.world
        self.world.use_nodes = True
        self.bg = self.world.node_tree.nodes["Background"]
        self.sky = {"day": ((0.55, 0.7, 0.95), 1.0), "night": ((0.01, 0.012, 0.03), 0.6)}
        self.emit_by_time = []   # (material, day_strength, night_strength)

    # ------------------------------------------------------------------ collections
    def coll(self, name):
        if name not in self.C:
            c = bpy.data.collections.new(name.upper())
            self.scene.collection.children.link(c)
            self.C[name] = c
        return self.C[name]

    def _link(self, obj, coll):
        (self.coll(coll) if isinstance(coll, str) else coll).objects.link(obj)
        return obj

    # ------------------------------------------------------------------ materials
    def principled(self, name, color, rough=0.5, metal=0.0, emit=None, strength=0.0, transmission=0.0, alpha=1.0):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*color, 1)
        b.inputs["Roughness"].default_value = rough
        b.inputs["Metallic"].default_value = metal
        if emit:
            b.inputs["Emission Color"].default_value = (*emit, 1)
            b.inputs["Emission Strength"].default_value = strength
        if transmission:
            b.inputs["Transmission Weight"].default_value = transmission
        if alpha < 1:
            b.inputs["Alpha"].default_value = alpha
        return m

    def wood(self, name, dark, light, scale=3.0, stretch=14, rough=0.4, axis=(1, 1, 1), distortion=2.0):
        """Wood grain from stretched noise. axis picks the grain direction (small number = long fibres)."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (axis[0] * stretch, axis[1] * stretch, axis[2])
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = scale
        nz.inputs["Detail"].default_value = 8.0
        nz.inputs["Distortion"].default_value = distortion
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (*dark, 1)
        ramp.color_ramp.elements[1].color = (*light, 1)
        nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
        nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        return m

    def marble(self, name, base, vein, scale=2.5, rough=0.12):
        """Polished marble: distorted wave bands make thin veins."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        wave = nt.nodes.new("ShaderNodeTexWave")
        wave.inputs["Scale"].default_value = scale
        wave.inputs["Distortion"].default_value = 14.0
        wave.inputs["Detail"].default_value = 6.0
        wave.inputs["Detail Scale"].default_value = 2.0
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.0
        ramp.color_ramp.elements[0].color = (*vein, 1)
        ramp.color_ramp.elements[1].position = 0.12
        ramp.color_ramp.elements[1].color = (*base, 1)
        nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
        nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        return m

    def checker(self, name, a, c2, scale=1.0, rough=0.12, veins=True):
        """Checkerboard floor (two marbles)."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        ch = nt.nodes.new("ShaderNodeTexChecker")
        ch.inputs["Scale"].default_value = scale
        ch.inputs["Color1"].default_value = (*a, 1)
        ch.inputs["Color2"].default_value = (*c2, 1)
        nt.links.new(tc.outputs["Object"], ch.inputs["Vector"])
        if veins:
            wave = nt.nodes.new("ShaderNodeTexWave")
            wave.inputs["Scale"].default_value = 1.5
            wave.inputs["Distortion"].default_value = 12.0
            wave.inputs["Detail"].default_value = 5.0
            mix = nt.nodes.new("ShaderNodeMixRGB")
            mix.blend_type = "MULTIPLY"
            ramp = nt.nodes.new("ShaderNodeValToRGB")
            ramp.color_ramp.elements[0].color = (0.55, 0.55, 0.55, 1)
            ramp.color_ramp.elements[1].position = 0.15
            ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
            nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
            nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
            mix.inputs["Fac"].default_value = 1.0
            nt.links.new(ch.outputs["Color"], mix.inputs["Color1"])
            nt.links.new(ramp.outputs["Color"], mix.inputs["Color2"])
            nt.links.new(mix.outputs["Color"], b.inputs["Base Color"])
        else:
            nt.links.new(ch.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        return m

    def grime(self, name, base, dirt, scale=4.0, rough=0.8):
        """Concrete / painted plaster with blotchy dirt."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = scale
        nz.inputs["Detail"].default_value = 10.0
        nz.inputs["Roughness"].default_value = 0.65
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.35
        ramp.color_ramp.elements[0].color = (*dirt, 1)
        ramp.color_ramp.elements[1].position = 0.65
        ramp.color_ramp.elements[1].color = (*base, 1)
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
        nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        return m

    def planks(self, name, dark, light, rough=0.35):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        br = nt.nodes.new("ShaderNodeTexBrick")
        br.inputs["Scale"].default_value = 1.2
        br.inputs["Mortar Size"].default_value = 0.004
        br.inputs["Brick Width"].default_value = 1.6
        br.inputs["Row Height"].default_value = 0.16
        br.inputs["Color1"].default_value = (*dark, 1)
        br.inputs["Color2"].default_value = (*light, 1)
        br.inputs["Mortar"].default_value = (0.02, 0.012, 0.008, 1)
        nt.links.new(tc.outputs["Object"], br.inputs["Vector"])
        nt.links.new(br.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = rough
        return m

    def window_grid(self, name, base, lit, strength, cell=(6.0, 0.5, 0.35), density=0.55):
        """Building face with a grid of lit windows. Register with emit_by_time to switch off by day."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        br = nt.nodes.new("ShaderNodeTexBrick")
        br.offset = 0.0
        br.inputs["Scale"].default_value = cell[0]
        br.inputs["Mortar Size"].default_value = 0.05
        br.inputs["Brick Width"].default_value = cell[1]
        br.inputs["Row Height"].default_value = cell[2]
        br.inputs["Color1"].default_value = (*lit, 1)
        br.inputs["Color2"].default_value = (0, 0, 0, 1)
        br.inputs["Mortar"].default_value = (0, 0, 0, 1)
        wn = nt.nodes.new("ShaderNodeTexWhiteNoise")
        wn.noise_dimensions = "3D"
        snap = nt.nodes.new("ShaderNodeVectorMath")
        snap.operation = "SNAP"
        snap.inputs[1].default_value = (0.17, 0.17, 0.12)
        gt = nt.nodes.new("ShaderNodeMath")
        gt.operation = "GREATER_THAN"
        gt.inputs[1].default_value = density
        mul = nt.nodes.new("ShaderNodeMixRGB")
        mul.blend_type = "MULTIPLY"
        mul.inputs["Fac"].default_value = 1.0
        nt.links.new(tc.outputs["Object"], br.inputs["Vector"])
        nt.links.new(tc.outputs["Object"], snap.inputs[0])
        nt.links.new(snap.outputs[0], wn.inputs["Vector"])
        nt.links.new(wn.outputs["Value"], gt.inputs[0])
        nt.links.new(br.outputs["Color"], mul.inputs["Color1"])
        nt.links.new(gt.outputs["Value"], mul.inputs["Color2"])
        nt.links.new(mul.outputs["Color"], b.inputs["Emission Color"])
        b.inputs["Emission Strength"].default_value = strength
        b.inputs["Base Color"].default_value = (*base, 1)
        b.inputs["Roughness"].default_value = 0.8
        return m

    def _stock_materials(self):
        P = self.principled
        self.M.update({
            "black": P("BlackPlastic", (0.012, 0.012, 0.012), rough=0.3),
            "brass": P("Brass", (0.75, 0.52, 0.22), rough=0.22, metal=1.0),
            "chrome": P("Chrome", (0.8, 0.8, 0.8), rough=0.12, metal=1.0),
            "steel": P("Steel", (0.45, 0.45, 0.47), rough=0.35, metal=1.0),
            "paper": P("Paper", (0.85, 0.8, 0.68), rough=0.9),
            "white": P("WhiteCloth", (0.85, 0.84, 0.8), rough=0.8),
            "ink": P("Ink", (0.02, 0.015, 0.01), rough=0.6),
            "inkRed": P("InkRed", (0.45, 0.04, 0.03), rough=0.6),
            "glass": P("Glass", (0.9, 0.95, 1.0), rough=0.02, transmission=1.0),
            # thin panes (doors, windows): see-through with a faint reflection; refractive glass renders milky here
            "pane": P("Pane", (0.05, 0.06, 0.07), rough=0.04, alpha=0.12),
            "frost": P("FrostedGlass", (0.75, 0.73, 0.65), rough=0.35, transmission=0.6),
            "plant": P("Leaf", (0.03, 0.12, 0.04), rough=0.6),
            "pot": P("Pot", (0.3, 0.12, 0.06), rough=0.7),
            "trim": P("Trim", (0.045, 0.025, 0.014), rough=0.35),
            "rubber": P("Rubber", (0.02, 0.02, 0.02), rough=0.7),
            "cityDay": P("CityDay", (0.35, 0.38, 0.45), rough=0.8),
        })
        self.M["cityNight"] = self.window_grid("CityNight", (0.004, 0.005, 0.01), (1.0, 0.75, 0.4), 1.6)

    # ------------------------------------------------------------------ geometry
    def box(self, name, center, size, mat, coll="room", bevel=0.0, hotspot=None, rot=(0, 0, 0)):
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
        return self._link(obj, coll)

    def cyl(self, name, center, radius, depth, mat, coll="room", verts=32, rot=(0, 0, 0), hotspot=None, r2=None, smooth=True):
        me = bpy.data.meshes.new(name)
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=radius, radius2=radius if r2 is None else r2, depth=depth)
        bm.to_mesh(me)
        bm.free()
        if smooth:
            for p in me.polygons:
                p.use_smooth = True
        obj = bpy.data.objects.new(name, me)
        obj.location = center
        obj.rotation_euler = rot
        me.materials.append(mat)
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def sphere(self, name, center, radius, mat, coll="room", scale=(1, 1, 1), hotspot=None, segs=24):
        me = bpy.data.meshes.new(name)
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=segs // 2, radius=radius)
        bm.to_mesh(me)
        bm.free()
        for p in me.polygons:
            p.use_smooth = True
        obj = bpy.data.objects.new(name, me)
        obj.location = center
        obj.scale = scale
        me.materials.append(mat)
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def torus(self, name, center, major, minor, mat, coll="room", rot=(0, 0, 0), hotspot=None):
        bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, location=center, rotation=rot)
        obj = bpy.context.active_object
        obj.name = name
        for c in obj.users_collection:
            c.objects.unlink(obj)
        obj.data.materials.append(mat)
        for p in obj.data.polygons:
            p.use_smooth = True
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def text(self, name, body, loc, size, mat, coll="room", rot=(math.radians(90), 0, 0), align="CENTER", extrude=0.0, hotspot=None, font=None):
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
        return self._link(obj, coll)

    def curve(self, name, pts, mat, coll="room", radius=0.004, hotspot=None):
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
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def poly_curve(self, name, pts, mat, coll="room", radius=0.006, cyclic=True, hotspot=None):
        cu = bpy.data.curves.new(name, "CURVE")
        cu.dimensions = "3D"
        cu.bevel_depth = radius
        sp = cu.splines.new("POLY")
        sp.points.add(len(pts) - 1)
        for p, co in zip(sp.points, pts):
            p.co = (*co, 1)
        sp.use_cyclic_u = cyclic
        obj = bpy.data.objects.new(name, cu)
        cu.materials.append(mat)
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def lathe(self, name, profile, mat, center=(0, 0, 0), segs=64, coll="room", hotspot=None, smooth=True):
        """Spin a (radius, z) profile around the vertical axis: bowls, basins, vases."""
        me = bpy.data.meshes.new(name)
        bm = bmesh.new()
        rings = [[bm.verts.new((center[0] + r * math.cos(i / segs * math.tau), center[1] + r * math.sin(i / segs * math.tau), center[2] + z))
                  for r, z in profile] for i in range(segs)]
        for i in range(segs):
            r0, r1 = rings[i], rings[(i + 1) % segs]
            for j in range(len(profile) - 1):
                bm.faces.new((r0[j], r1[j], r1[j + 1], r0[j + 1]))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)   # close the centre where the profile touches the axis
        bm.to_mesh(me)
        bm.free()
        for p in me.polygons:
            p.use_smooth = smooth
        obj = bpy.data.objects.new(name, me)
        obj.data.materials.append(mat)
        if hotspot:
            obj["hotspot"] = hotspot
        return self._link(obj, coll)

    def empty(self, name, loc):
        e = bpy.data.objects.new(name, None)
        e.location = loc
        return self._link(e, "marks")

    def mark(self, who, feet, height=1.68):
        """Where a drawn character stands (feet on the floor)."""
        self.empty(f"{who}Feet", feet)
        self.empty(f"{who}Head", (feet[0], feet[1], feet[2] + height))

    def palm(self, name, base, height=3.0, mat=None, coll="room", fronds=8):
        mat = mat or self.M["plant"]
        x, y, z = base
        self.cyl(f"{name}Trunk", (x, y, z + height / 2), 0.07, height, self.M.get("trunk", self.M["trim"]), coll=coll, r2=0.045)
        for k in range(fronds):
            a = k / fronds * math.tau
            self.box(f"{name}Frond{k}", (x + math.cos(a) * 0.55, y + math.sin(a) * 0.55, z + height - 0.15), (1.2, 0.22, 0.015), mat, coll=coll,
                     rot=(0.15 * math.sin(a), 0.45, a))

    def potted_palm(self, name, base, coll="room"):
        x, y, z = base
        self.cyl(f"{name}Pot", (x, y, z + 0.3), 0.3, 0.6, self.M.get("potBrass", self.M["brass"]), coll=coll, r2=0.24)
        for k in range(10):
            a = k / 10 * math.tau
            self.box(f"{name}Leaf{k}", (x + math.cos(a) * 0.35, y + math.sin(a) * 0.35, z + 1.1 + (k % 3) * 0.25), (0.85, 0.16, 0.01), self.M["plant"], coll=coll,
                     rot=(0.25 * math.sin(a), -0.5 - (k % 3) * 0.12, a))
        self.cyl(f"{name}Stem", (x, y, z + 0.9), 0.03, 0.8, self.M["plant"], coll=coll)

    def skyline(self, y0=12.0, count=34, x0=-10.0, step=0.75, zbase=-3.0, coll="city", hmin=3, hmax=18):
        for i in range(count):
            x = x0 + i * step + random.uniform(-0.2, 0.2)
            y = y0 + random.uniform(0, 14)
            hgt = random.uniform(hmin, hmax)
            w = random.uniform(1.0, 2.4)
            o = self.box(f"Bldg{i}", (x, y, hgt / 2 + zbase), (w, w, hgt), self.M["cityNight"], coll=coll)
            o["city"] = True

    # ------------------------------------------------------------------ camera + lights
    def camera(self, loc, rot_deg, lens=26):
        cd = bpy.data.cameras.new("GameCam")
        cd.lens = lens
        cd.sensor_width = 36
        cam = bpy.data.objects.new("GameCam", cd)
        cam.location = loc
        cam.rotation_euler = tuple(math.radians(a) for a in rot_deg)
        self.scene.collection.objects.link(cam)
        self.scene.camera = cam
        self.cam = cam
        return cam

    def light(self, name, kind, loc, energy, color, coll, rot=(0, 0, 0), size=None, spot=None, radius=None, target=None, blend=0.3):
        ld = bpy.data.lights.new(name, kind)
        ld.energy = energy
        ld.color = color
        if size is not None:
            ld.size = size
        if radius is not None:
            ld.shadow_soft_size = radius
        if spot is not None:
            ld.spot_size = spot
            ld.spot_blend = blend
        ob = bpy.data.objects.new(name, ld)
        ob.location = loc
        ob.rotation_euler = rot
        ob.visible_camera = False   # light the set, never appear in it
        if target is not None:
            self.aim(ob, target)
        return self._link(ob, coll)

    def sun(self, name, direction, strength, color, coll="day", angle=1.5):
        ob = self.light(name, "SUN", (0, 0, 10), strength, color, coll)
        ob.data.angle = math.radians(angle)
        ob.rotation_euler = Vector(direction).normalized().to_track_quat("-Z", "Y").to_euler()
        return ob

    @staticmethod
    def aim(ob, target):
        d = Vector(target) - ob.location
        ob.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

    # ------------------------------------------------------------------ render
    def _setup_render(self):
        s = self.scene
        s.render.engine = "CYCLES"
        s.cycles.samples = 24 if self.preview else self.samples
        s.cycles.use_denoising = True
        try:
            s.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            pass
        s.cycles.max_bounces = 6
        s.render.resolution_x = 960 if self.preview else 1920
        s.render.resolution_y = 540 if self.preview else 1080
        s.render.resolution_percentage = 100
        try:
            s.view_settings.view_transform = "AgX"
            s.view_settings.look = "AgX - Medium High Contrast"
        except Exception:
            pass
        device = "CPU"
        try:
            prefs = bpy.context.preferences.addons["cycles"].preferences
            for kind in ("OPTIX", "CUDA"):
                try:
                    prefs.compute_device_type = kind
                    prefs.get_devices()
                    if [d for d in prefs.devices if d.type == kind]:
                        for d in prefs.devices:
                            d.use = d.type == kind
                        s.cycles.device = "GPU"
                        device = kind
                        break
                except Exception:
                    continue
        except Exception:
            pass
        print("RENDER DEVICE:", device)
        s.render.image_settings.file_format = "WEBP"
        s.render.image_settings.quality = 90

    def _set_time(self, day):
        for ob in self.C["day"].all_objects:
            ob.hide_render = not day
        for ob in self.C["night"].all_objects:
            ob.hide_render = day
        for ob in self.C["city"].all_objects:
            if ob.get("city"):
                ob.data.materials[0] = self.M["cityDay"] if day else self.M["cityNight"]
        col, strength = self.sky["day" if day else "night"]
        self.bg.inputs["Color"].default_value = (*col, 1)
        self.bg.inputs["Strength"].default_value = strength
        for mat, d, n in self.emit_by_time:
            mat.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = d if day else n

    def _visible(self, colls_seen, extra=()):
        """Only objects in colls_seen (and extra) are visible to the camera."""
        seen = set()
        for c in colls_seen:
            for ob in self.C[c].all_objects:
                seen.add(ob.name)
        for ob in extra:
            seen.add(ob.name)
        for ob in self.scene.objects:
            if ob.type in ("LIGHT", "CAMERA", "EMPTY"):
                continue
            ob.visible_camera = ob.name in seen

    def _apply_variant(self, v):
        for c in v.get("show", []):
            for ob in self.coll(c).all_objects:
                ob.hide_render = False
        for c in v.get("hide", []):
            for ob in self.coll(c).all_objects:
                ob.hide_render = True

    def render(self, variants, props=None, front=True):
        """variants: list of {"name": "day", "day": True, "show": [...collections], "hide": [...]}.
        props: {"glass": {"objects": [...], "layer": "front"}} each rendered alone per variant."""
        props = props or {}
        self._setup_render()
        os.makedirs(self.out_dir, exist_ok=True)
        os.makedirs(os.path.dirname(self.js_out), exist_ok=True)
        # collections only shown by some variants start hidden
        toggled = {c for v in variants for c in v.get("show", [])}
        for c in toggled:
            for ob in self.coll(c).all_objects:
                ob.hide_render = True
        bpy.ops.wm.save_as_mainfile(filepath=self.blend_out)
        layers = {}
        prop_layers = {}
        rel = f"assets/scenes/{self.name}"
        for v in variants:
            self._set_time(v["day"])
            self._apply_variant(v)
            name = v["name"]
            out = {}
            # back pass sees every set collection (room, city, tidy, tossed...); hidden ones are off via hide_render
            set_colls = [c for c in self.C if c not in ("front", "props", "day", "night", "marks")]
            passes = [("back", set_colls, False)]
            if front:
                passes.append(("front", ["front"], True))
            for layer, colls, transparent in passes:
                self.scene.render.film_transparent = transparent
                self.scene.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
                self._visible(colls)
                path = os.path.join(self.out_dir, f"{layer}-{name}.webp")
                self.scene.render.filepath = path
                bpy.ops.render.render(write_still=True)
                out[layer] = f"{rel}/{layer}-{name}.webp"
                print("WROTE", path)
            for pname, spec in props.items():
                if name not in spec.get("variants", [name]):
                    continue
                self.scene.render.film_transparent = True
                self.scene.render.image_settings.color_mode = "RGBA"
                self._visible([], extra=spec["objects"])
                path = os.path.join(self.out_dir, f"prop-{pname}-{name}.webp")
                self.scene.render.filepath = path
                bpy.ops.render.render(write_still=True)
                prop_layers.setdefault(pname, {"layer": spec.get("layer", "back"), "images": {}})["images"][name] = f"{rel}/prop-{pname}-{name}.webp"
                print("WROTE", path)
            # undo this variant's show/hide
            for c in v.get("show", []):
                for ob in self.coll(c).all_objects:
                    ob.hide_render = True
            for c in v.get("hide", []):
                for ob in self.coll(c).all_objects:
                    ob.hide_render = False
            layers[name] = out
        self._visible(["room", "city", "front", "props"])
        self._set_time(False)
        bpy.ops.wm.save_as_mainfile(filepath=self.blend_out)
        self._export(layers, prop_layers)

    # ------------------------------------------------------------------ hotspots
    def _project(self, co):
        p = world_to_camera_view(self.scene, self.cam, co)
        return p.x * GW, (1 - p.y) * GH

    def _bbox(self, objs, pad=6):
        dg = bpy.context.evaluated_depsgraph_get()
        xs, ys = [], []
        for ob in objs:
            ev = ob.evaluated_get(dg)
            for c in ev.bound_box:
                x, y = self._project(ev.matrix_world @ Vector(c))
                xs.append(x)
                ys.append(y)
        x0, x1 = max(0, min(xs) - pad), min(GW, max(xs) + pad)
        y0, y1 = max(0, min(ys) - pad), min(GH, max(ys) + pad)
        return {"x": round(x0), "y": round(y0), "w": round(x1 - x0), "h": round(y1 - y0)}

    def _export(self, layers, prop_layers):
        bpy.context.view_layer.update()
        groups = {}
        for ob in self.scene.objects:
            if "hotspot" in ob.keys():
                groups.setdefault(ob["hotspot"], []).append(ob)
        hotspots = {k: self._bbox(v) for k, v in groups.items()}
        marks = {}
        for ob in self.C["marks"].objects:
            if ob.name.endswith("Feet"):
                who = ob.name[:-4]
                head = bpy.data.objects.get(who + "Head")
                fx, fy = self._project(ob.location)
                hx, hy = self._project(head.location)
                hgt = fy - hy
                marks[who] = {"x": round(fx), "y": round(fy), "height": round(hgt)}
                if who not in hotspots:
                    hotspots[who] = {"x": round(fx - hgt * 0.17), "y": round(hy - hgt * 0.06), "w": round(hgt * 0.34), "h": round(hgt * 0.75)}
        meta = {"layers": layers, "props": prop_layers, "hotspots": hotspots, "marks": marks}
        with open(self.js_out, "w", encoding="utf-8") as f:
            f.write(f"// Generated by blender/build_{self.name}.py. Do not edit by hand; re-run the script.\n")
            f.write("export default " + json.dumps(meta, indent=2) + ";\n")
        print("HOTSPOTS", json.dumps(hotspots))
        print("DONE")
