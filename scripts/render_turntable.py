"""Rebuild the two turntable layers with Blender 4.3 in background mode.

Run from the repository root with
    blender --background --factory-startup --python scripts/render_turntable.py

One scene unit is one millimeter. The front edge of the deck is at y = 360.
All geometry helpers take image coordinates and convert to Blender coordinates.
"""
import random
from pathlib import Path
from math import sin, cos, pi, radians

import bpy as b
from mathutils import Vector

if not b.app.background:
    raise RuntimeError('Run as a standalone Blender background job')
output = Path(__file__).resolve().parents[1] / 'output' / 'turntable'
output.mkdir(parents=True, exist_ok=True)
random.seed(14)
b.ops.wm.read_factory_settings(use_empty=True)
sc = b.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.samples = 40
sc.cycles.max_bounces = 4
sc.cycles.use_denoising = False
sc.render.film_transparent = True
sc.render.image_settings.file_format = 'PNG'
sc.render.image_settings.color_mode = 'RGBA'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.world = b.data.worlds.new('Studio')
sc.world.use_nodes = True
sc.world.node_tree.nodes['Background'].inputs[0].default_value = (0.15, 0.14, 0.13, 1)
sc.view_settings.exposure = -0.75


def mat(name, c, m=0, r=0.4):
    t = b.data.materials.new(name)
    t.use_nodes = True
    p = t.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*c, 1)
    p.inputs['Metallic'].default_value = m
    p.inputs['Roughness'].default_value = r
    return t


def grain(t, scale, low, hi, strength):
    tr = t.node_tree
    nodes = tr.nodes

    def link(a, b):
        tr.links.new(a, b)
    p = nodes.get('Principled BSDF')
    tex = nodes.new('ShaderNodeTexCoord')
    mapping = nodes.new('ShaderNodeMapping')
    mapping.inputs['Scale'].default_value = scale
    link(tex.outputs['Generated'], mapping.inputs[0])
    noise = nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 1
    noise.inputs['Detail'].default_value = 5
    noise.inputs['Roughness'].default_value = 0.59
    noise.inputs['Distortion'].default_value = 0.6
    link(mapping.outputs[0], noise.inputs[0])
    ramp = nodes.new('ShaderNodeValToRGB')
    for e, pos, c in zip(ramp.color_ramp.elements, [0.24, 0.76], [low, hi]):
        e.position = pos
        e.color = (*c, 1)
    link(noise.outputs[0], ramp.inputs[0])
    link(ramp.outputs[0], p.inputs['Base Color'])
    bump = nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = strength
    bump.inputs['Distance'].default_value = 0.33
    link(noise.outputs[0], bump.inputs['Height'])
    link(bump.outputs[0], p.inputs['Normal'])
    return noise


wood = mat('Oiled walnut', (0.1, 0.04, 0.01), 0, 0.38)
grain(wood, (4, 70, 3), (0.014, 0.004, 0.002), (0.201, 0.072, 0.022), 0.4)
p = wood.node_tree.nodes['Principled BSDF']
p.inputs['Coat Weight'].default_value = 0.08
p.inputs['Coat Roughness'].default_value = 0.3
silver = mat('Aluminum', (0.62, 0.6, 0.54), 0.88, 0.27)
steel = mat('Steel', (0.51, 0.52, 0.52), 0.98, 0.17)
bright = mat('Satin', (0.64, 0.62, 0.57), 0.48, 0.36)
grain(bright, (2, 180, 3), (0.33, 0.31, 0.29), (0.75, 0.73, 0.68), 0.15)
black = mat('Matte', (0.015, 0.016, 0.017), 0.28, 0.32)
gun = mat('Anodized', (0.057, 0.061, 0.061), 0.65, 0.31)
rim = mat('Black nickel', (0.085, 0.085, 0.081), 0.85, 0.19)
ink = mat('Rubber', (0.005, 0.006, 0.007), 0, 0.69)
red = mat('Ruby', (0.58, 0.029, 0.005), 0.2, 0.23)
gold = mat('Label', (0.81, 0.69, 0.49), 0.2, 0.44)


def finish(o, t, bevel=0):
    o.data.materials.append(t)
    if bevel:
        mod = o.modifiers.new('Edges', 'BEVEL')
        mod.width = bevel
        mod.segments = 4
        mod.harden_normals = True
        o.modifiers.new('Normals', 'WEIGHTED_NORMAL')
    return o


def box(x, y, z, w, h, d, t, bevel=0.4, rot=0):
    b.ops.mesh.primitive_cube_add(size=1, location=(x, -y, z))
    o = b.context.object
    for v in o.data.vertices:
        v.co.x *= w
        v.co.y *= h
        v.co.z *= d
    o.rotation_euler.z = radians(rot)
    return finish(o, t, bevel)


def disk(x, y, z, r, d, t, bevel=0.45, axis='z'):
    b.ops.mesh.primitive_cylinder_add(vertices=192 if r > 55 else 64, radius=r, depth=d, location=(x, -y, z))
    o = b.context.object
    if axis == 'y':
        o.rotation_euler.x = pi / 2
    if axis == 'x':
        o.rotation_euler.y = pi / 2
    for face in o.data.polygons:
        face.use_smooth = len(face.vertices) == 4
    return finish(o, t, bevel)


def tube(coords, r, t):
    c = b.data.curves.new('Bent tube', 'CURVE')
    c.dimensions = '3D'
    c.resolution_u = 18
    c.bevel_depth = r
    c.bevel_resolution = 6
    spline = c.splines.new('BEZIER')
    spline.bezier_points.add(len(coords) - 1)
    for pt, (x, y, z) in zip(spline.bezier_points, coords):
        pt.co = (x, -y, z)
        pt.handle_left_type = pt.handle_right_type = 'AUTO'
    o = b.data.objects.new('tube', c)
    sc.collection.objects.link(o)
    return finish(o, t)


def screw(x, y, z, r=2, t=steel):
    disk(x, y, z, r + 0.6, 0.75, ink, 0.2)
    disk(x, y, z + 0.45, r, 0.9, t, 0.34)
    box(x, y, z + 0.92, r * 1.6, 0.6, 0.1, black, 0, random.randint(0, 170))


def printtext(x, y, z, s, size, t):
    b.ops.object.text_add(location=(x, -y, z))
    o = b.context.object
    o.data.body = s
    o.data.align_x = 'CENTER'
    o.data.align_y = 'CENTER'
    o.data.size = size
    o.data.space_character = 1.15
    return finish(o, t)


def light(x, y, z, w, h, energy, color):
    b.ops.object.light_add(type='AREA', location=(x, -y, z))
    o = b.context.object
    o.data.shape = 'RECTANGLE'
    o.data.energy = energy * 10000
    o.data.size = w
    o.data.size_y = h
    o.data.color = color
    o.rotation_euler = (Vector((230, -180, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler()


light(-100, -60, 320, 295, 140, 600, (1, 0.89, 0.76))
light(650, 270, 360, 68, 470, 315, (0.86, 0.92, 1))
light(150, 460, 130, 300, 32, 175, (1, 0.73, 0.49))
light(310, -100, 85, 215, 56, 180, (1, 0.91, 0.84))
b.ops.object.camera_add(location=(230, -180, 1000))
cam = sc.camera = b.context.object
cam.data.type = 'ORTHO'
cam.data.clip_end = 2200

# Top view in millimetres. Top surface is z = 0.
box(230, 180, -25, 460, 360, 50, wood, 5)
for x in (13, 447):
    for y in (13, 347):
        screw(x, y, 0.2, 2.4, rim)

# Lathe-turned platter and rubber mat
for i, (r, t) in enumerate([(159, ink), (157, gun), (155.9, steel), (154, black), (152.8, silver), (151.6, ink), (150, gun), (148.6, ink)]):
    disk(175, 180, 1.4 + i * 1.45, r, 3, t, 0.5)

# Strobe marks
verts = []
faces = []
for n in range(216):
    a = n * 2 * pi / 216
    for dx, dy in [(-0.7, -0.85), (0.7, -0.85), (0.7, 0.85), (-0.7, 0.85)]:
        verts.append((175 + (153.5 + dx) * cos(a) - dy * sin(a), -180 + (153.5 + dx) * sin(a) + dy * cos(a), 8.35))
    faces.append([n * 4 + i for i in range(4)])
mesh = b.data.meshes.new('index')
mesh.from_pydata(verts, [], faces)
o = b.data.objects.new('index', mesh)
sc.collection.objects.link(o)
finish(o, bright)
for r in range(20, 149, 7):
    b.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.55, major_segments=160, minor_segments=6, location=(175, -180, 13))
    finish(b.context.object, black)
disk(175, 180, 16, 3.8, 11, steel)

# Pivot, bias and cue lift
for i, (r, t) in enumerate([(42, ink), (40, gun), (38, steel), (36, black), (30, rim), (27, black), (23, silver), (20, gun)]):
    disk(386, 86, 1 + i * 2.7, r, 4, t, 1)
for a in [0, 120, 240]:
    screw(386 + 33 * cos(radians(a)), 86 + 33 * sin(radians(a)), 12, 2.2, silver)
for r, z, t in [(12, 1, black), (10, 4, steel), (9, 7, gun), (7, 9, black)]:
    disk(424, 135, z, r, 4, t)
for i in range(-4, 5):
    a = radians(i * 33)
    box(424 + 8 * sin(a), 135 - 8 * cos(a), 10, 0.62, 1.6, 0.5, gold, 0.04, -33 * i)
box(424, 131, 11.1, 0.8, 4, 0.3, bright, 0.05)
tube([(356, 133, 18), (370, 144, 18), (391, 146, 18), (404, 138, 18)], 3.5, black)
tube([(392, 122, 8), (402, 127, 11), (403, 162, 20)], 1.5, steel)
disk(403, 165, 21, 3, 14, black, 0.7, 'y')

# Rubberized arm clip
disk(386, 195, 5, 11, 10, black, 1)
box(386, 195, 16, 23, 9, 17, steel, 1)
for x in (378, 394):
    box(x, 195, 25, 5, 10, 14, black, 1.5)

# Inlaid control panel
box(392, 309, 0, 104, 62, 3, ink, 1.3)
box(392, 309, 2, 101, 59, 3, gun, 1.35)
for x in (347, 437):
    for y in (286, 332):
        screw(x, y, 3.6, 1.6)
printtext(392, 289, 3.6, 'WARM GROOVES', 6.5, gold)
for x, r in [(366, 12), (416, 14)]:
    disk(x, 311, 4, r + 2, 2, ink)
    disk(x, 311, 6, r, 4, steel, 0.8)
    disk(x, 311, 8, r - 1, 2, bright, 0.7)
disk(366, 311, 9, 10.6, 1, black, 0.3)
printtext(366, 330, 3.7, 'RPM', 4.4, gold)
printtext(416, 330, 3.7, 'START / STOP', 3.9, gold)
disk(392, 310, 4, 3, 1, black)
disk(392, 310, 5, 2, 1, red)


def render(name, x, y, w, h, scale):
    cam.location.x = x
    cam.location.y = -y
    cam.data.ortho_scale = max(w, h)
    sc.render.resolution_x = w * scale
    sc.render.resolution_y = h * scale
    sc.render.resolution_percentage = 100
    sc.render.filepath = str(output / (name + '.png'))
    b.ops.render.render(write_still=True)


render('deck', 230, 180, 460, 360, 3)
for o in sc.objects:
    if o.type not in ['CAMERA', 'LIGHT']:
        o.hide_render = True

# Separate, transparent arm layer. Pivot = 386,86.

# Machined removable counterweight
disk(386, 56, 36, 6, 56, steel, 1, 'y')
for y, r, d, t in [(25, 15, 4, gun), (36, 16, 19, steel), (46, 16.3, 3, silver), (51, 16, 7, black), (55, 16, 1.8, silver), (60, 10, 10, rim)]:
    disk(386, y, 36, r, d, t, 0.55, 'y')
for x in range(-12, 13, 3):
    box(386 + x, 51, 36 + (256 - x * x) ** 0.5, 0.65, 4 if x % 6 == 0 else 2, 0.6, gold, 0.08)
disk(386, 86, 33, 19, 24, gun, 1.6)
disk(386, 86, 38, 10, 48, steel, 1.4, 'x')
disk(386, 86, 45, 17, 8, black, 1.2)
disk(386, 86, 50, 14, 4, silver, 0.9)
disk(386, 86, 53, 11, 3, gun, 0.6)
screw(386, 86, 55, 5)
for x in (364, 408):
    box(x, 86, 43, 4, 12, 10, rim, 1)

# S-shaped polished arm, socket and cartridge
tube([(386, 98, 36), (386, 143, 36), (392, 199, 36), (389, 227, 36), (365, 259, 36), (355, 278, 36)], 4.85, steel)
for y, r, d, t in [(107, 7, 14, black), (115, 6.7, 3, silver), (119, 6.5, 4, gun)]:
    disk(386, y, 36, r, d, t, 0.5, 'y')
for x, y, r, d, t in [(366, 258, 7, 16, black), (363, 263, 7.3, 4, steel), (361, 266, 7, 4, rim)]:
    disk(x, y, 36, r, d, t, 0.45, 'y').rotation_euler.z = radians(-32)
box(350, 288, 29, 17, 32, 13, red, 1.2, -28)
box(352, 284, 37, 19, 34, 6, black, 1.8, -28)
box(352, 284, 40, 14, 30, 1, gun, 0.4, -28)
for dx in [-4, 4]:
    box(351 + dx, 286 + dx * 0.53, 40.5, 2.9, 13, 1, ink, 0.4, -28)
    screw(351 + dx, 286 + dx * 0.53, 41, 1.85)
tube([(358, 285, 38), (369, 290, 43), (382, 291, 46)], 1.5, steel)
box(376, 291, 46, 16, 5, 2, black, 0.95)
render('arm', 376, 160, 112, 320, 4)
