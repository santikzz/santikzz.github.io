# Builds the low-poly desktop PC for the home page and exports it as a GLB.
#
#   blender --background --factory-startup --python scripts/build-pc.py -- public/assets/computer.glb [preview-dir]
#
# The look is a first-generation 3D console: few polygons, rounded with small bevels and
# smooth shading, and small pixel textures that the page samples without filtering.
# Each layer is one mesh object, so the page can lift it on its own:
# base, board, drives, cards, lid, monitor (bottom to top). "desk" (keyboard and mouse) stays put.
# The monitor holds the stand and the picture tube. Its children monitor_front and monitor_back
# slide apart front to back. The screen is a separate mesh on the tube, with UVs from 0 to 1,
# for a canvas texture.
# Units are meters. Blender is Z up and the front of the PC faces -Y.

import sys
import math
import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if not args:
    sys.exit("usage: blender --background --python build-pc.py -- <out.glb> [preview-dir]")
OUT = args[0]
PREVIEW = args[1] if len(args) > 1 else None

# start from an empty scene: no default cube, camera or light
bpy.ops.wm.read_factory_settings(use_empty=True)
rng = np.random.default_rng(7)

# texels per meter on the surfaces that repeat a tile, and the tile size in texels
DENSITY = 128
TILE = 64


# ---------------------------------------------------------------- textures

def rgb(hex_color):
    return np.array([int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)])


def noise(hex_color, width=TILE, height=TILE, grain=0.014, grime=0.012):
    # a flat color with soft patches four texels wide, a little grain, and a few darker texels as dirt
    a = np.empty((height, width, 3))
    a[:] = rgb(hex_color)
    patches = rng.normal(0, grain * 1.6, (height // 4 + 1, width // 4 + 1, 1))
    a += patches.repeat(4, axis=0).repeat(4, axis=1)[:height, :width]
    a += rng.normal(0, grain, (height, width, 1))
    a[rng.random((height, width)) < grime] *= 0.8
    return a


def rect(a, x0, y0, x1, y1, hex_color):
    # row 0 is the top of the picture
    patch = a[y0:y1, x0:x1]
    patch[:] = rgb(hex_color) + rng.normal(0, 0.015, patch.shape[:2] + (1,))


def image(name, a):
    # 5 bits per channel, like the hardware this look comes from
    a = np.round(np.clip(a, 0, 1) * 31) / 31
    height, width, _ = a.shape
    img = bpy.data.images.new(name, width, height)
    rgba = np.concatenate([a[::-1], np.ones((height, width, 1))], axis=2)
    img.pixels.foreach_set(rgba.astype(np.float32).ravel())
    img.pack()
    return img


BEIGE, BEIGE_DARK, STEEL, DARK = "#bfb192", "#a09373", "#8a8780", "#24221d"


def paint_pcb():
    a = noise("#1d5636", grain=0.01, grime=0)
    for _ in range(26):
        x, y = rng.integers(0, TILE, 2)
        length = rng.integers(8, 30)
        if rng.random() < 0.5:
            a[y, x:x + length] = rgb("#2f7d4e")
        else:
            a[y:y + length, x] = rgb("#2f7d4e")
        a[y, x] = rgb("#b9a24a")  # solder pad
    return a


def paint_front_panel():
    # the face of the case, 4 mm per texel: vents, a badge and two drive bays
    a = noise(BEIGE, 112, 32)
    a[26:] *= np.linspace(1, 0.86, 6)[:, None, None]
    rect(a, 5, 3, 19, 6, STEEL)
    rect(a, 7, 4, 12, 5, DARK)
    for row in range(10, 23, 2):
        rect(a, 6, row, 44, row + 1, DARK)
    rect(a, 76, 4, 111, 17, "#857a5f")
    rect(a, 77, 5, 110, 16, BEIGE_DARK)
    rect(a, 81, 10, 106, 12, DARK)
    rect(a, 92, 12, 95, 14, BEIGE)
    rect(a, 80, 18, 107, 25, "#857a5f")
    rect(a, 81, 19, 106, 24, BEIGE_DARK)
    rect(a, 84, 21, 100, 22, DARK)
    rect(a, 102, 22, 105, 23, DARK)
    return a


def paint_keys():
    a = noise("#6f6753", 64, 22, grime=0)
    for row in range(5):
        for key in range(15):
            x, y = 2 + key * 4, 2 + row * 4
            rect(a, x, y, x + 3, y + 3, "#cfc7b1" if 0 < key < 13 or row == 4 else "#a59a80")
    rect(a, 18, 18, 45, 21, "#cfc7b1")  # space bar
    return a


def paint_sticker():
    a = noise("#d8d1bf", 24, 16, grain=0.01, grime=0)
    rect(a, 2, 2, 14, 5, DARK)
    for row in (7, 9, 11, 13):
        rect(a, 2, row, int(rng.integers(12, 22)), row + 1, "#5b574c")
    return a


def paint_vent(hex_color):
    a = noise(hex_color, 16, 16)
    for row in range(2, 14, 2):
        rect(a, 2, row, 14, row + 1, DARK)
    return a


# name: (image or None, plain color, roughness, emission strength)
SURFACES = {
    "beige": (image("beige", noise(BEIGE)), None, 0.8, 0),
    "beige_dark": (image("beige_dark", noise(BEIGE_DARK)), None, 0.8, 0),
    "steel": (image("steel", noise(STEEL, grain=0.02, grime=0.03)), None, 0.6, 0),
    "dark": (image("dark", noise(DARK, grain=0.008, grime=0)), None, 0.85, 0),
    "pcb": (image("pcb", paint_pcb()), None, 0.6, 0),
    "chip": (image("chip", noise("#1c1b17", grain=0.006, grime=0)), None, 0.5, 0),
    "gold": (image("gold", noise("#b38b36", grain=0.025, grime=0)), None, 0.45, 0),
    "copper": (image("copper", noise("#a35a2c", grain=0.03, grime=0)), None, 0.5, 0),
    "tube": (image("tube", noise("#2c302d", grain=0.01, grime=0)), None, 0.4, 0),
    "front_panel": (image("front_panel", paint_front_panel()), None, 0.8, 0),
    "keys": (image("keys", paint_keys()), None, 0.8, 0),
    "sticker": (image("sticker", paint_sticker()), None, 0.9, 0),
    "vent_beige": (image("vent_beige", paint_vent(BEIGE)), None, 0.8, 0),
    "vent_steel": (image("vent_steel", paint_vent(STEEL)), None, 0.6, 0),
    "led_green": (None, "#4fd16e", 0.4, 3.0),
    "led_red": (None, "#e0542c", 0.4, 3.0),
    "screen": (None, "#0f1411", 0.25, 0),
}


def linear(hex_color):
    return [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb(hex_color)] + [1.0]


def make_material(name, img, color, rough, emit):
    mat = bpy.data.materials.new(name)
    if mat.node_tree is None:
        mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    if img:
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = img
        tex.interpolation = "Closest"
        mat.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = linear(color)
        mat.diffuse_color = linear(color)
    if emit:
        bsdf.inputs["Emission Color"].default_value = linear(color)
        bsdf.inputs["Emission Strength"].default_value = emit
    return mat


# one list for every layer, so an index means the same material everywhere
MATERIALS = [make_material(name, *spec) for name, spec in SURFACES.items()]
M = {name: i for i, name in enumerate(SURFACES)}


# ---------------------------------------------------------------- geometry

def bevel_all(bm, faces, offset):
    edges = list({e for f in faces for e in f.edges})
    bmesh.ops.bevel(bm, geom=edges, offset=offset, segments=2, affect="EDGES")


def box(bm, mat, x0, x1, y0, y1, z0, z1, bevel=0.0):
    size = Matrix.Diagonal((x1 - x0, y1 - y0, z1 - z0, 1.0))
    where = Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    verts = bmesh.ops.create_cube(bm, size=1.0, matrix=where @ size)["verts"]
    faces = {f for v in verts for f in v.link_faces}
    # set before the bevel: the bevel faces take the material of their neighbors
    for f in faces:
        f.material_index = M[mat]
    if bevel:
        bevel_all(bm, faces, bevel)


def taper(bm, mat, y0, y1, front_end, back_end, bevel=0.0, open_ends=""):
    # a box from y0 to y1 with a different cross-section at each end.
    # each end is (half width, half height, center z).
    # open_ends removes the front face ("f"), the back face ("b") or both, for a hollow housing
    before = set(bm.faces)
    verts = bmesh.ops.create_cube(bm, size=1.0)["verts"]
    for v in verts:
        (w, h, cz), y = (front_end, y0) if v.co.y < 0 else (back_end, y1)
        v.co = (math.copysign(w, v.co.x), y, cz + math.copysign(h, v.co.z))
    faces = {f for v in verts for f in v.link_faces}
    for f in faces:
        f.material_index = M[mat]
    if bevel:
        edges = {e for f in faces for e in f.edges}
        if open_ends:
            # round the four long edges only, so the open rims stay flat
            edges = {e for e in edges if abs(e.verts[0].co.y - e.verts[1].co.y) > 1e-6}
        bmesh.ops.bevel(bm, geom=list(edges), offset=bevel, segments=2, affect="EDGES")
    if open_ends:
        bm.normal_update()
        doomed = [
            f for f in bm.faces if f not in before
            and ((f.normal.y < -0.9 and "f" in open_ends) or (f.normal.y > 0.9 and "b" in open_ends))
        ]
        bmesh.ops.delete(bm, geom=doomed, context="FACES")


def cylinder(bm, mat, center, r, depth, axis="Z", segments=10, r_top=None):
    turn = {"Z": Matrix.Identity(4), "Y": Matrix.Rotation(math.pi / 2, 4, "X")}[axis]
    verts = bmesh.ops.create_cone(
        bm, cap_ends=True, segments=segments, radius1=r, radius2=r if r_top is None else r_top, depth=depth,
        matrix=Matrix.Translation(center) @ turn,
    )["verts"]
    for f in {f for v in verts for f in v.link_faces}:
        f.material_index = M[mat]


def shell(bm, mat, x0, x1, y0, y1, z0, z1, bevel):
    # the case cover: a box with rounded top edges, open at the bottom and at the back
    before = set(bm.faces)
    box(bm, mat, x0, x1, y0, y1, z0, z1)
    mine = [f for f in bm.faces if f not in before]
    long_top = {
        e for f in mine for e in f.edges
        if all(v.co.z > z1 - 1e-4 for v in e.verts) and abs(e.verts[0].co.y - e.verts[1].co.y) > 1e-4
    }
    bmesh.ops.bevel(bm, geom=list(long_top), offset=bevel, segments=2, affect="EDGES")
    bm.normal_update()
    doomed = [f for f in bm.faces if f not in before and (f.normal.z < -0.9 or f.normal.y > 0.9)]
    bmesh.ops.delete(bm, geom=doomed, context="FACES")


# painted quads, added after the solid parts get their normals and tile UVs
DECALS = []


# the corners of a face as seen from outside: bottom left, bottom right, top right, top left
def front(x0, x1, z0, z1, y):
    return [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)]


def top(x0, x1, y0, y1, z):
    return [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)]


def right(y0, y1, z0, z1, x):
    return [(x, y0, z0), (x, y1, z0), (x, y1, z1), (x, y0, z1)]


def left(y0, y1, z0, z1, x):
    return [(x, y1, z0), (x, y0, z0), (x, y0, z1), (x, y1, z1)]


def taper_faces(y0, y1, front_end, back_end):
    (fw, fh, fz), (bw, bh, bz) = front_end, back_end
    return {
        "top": [(-fw, y0, fz + fh), (fw, y0, fz + fh), (bw, y1, bz + bh), (-bw, y1, bz + bh)],
        "right": [(fw, y0, fz - fh), (bw, y1, bz - bh), (bw, y1, bz + bh), (fw, y0, fz + fh)],
        "left": [(-bw, y1, bz - bh), (-fw, y0, fz - fh), (-fw, y0, fz + fh), (-bw, y1, bz + bh)],
        "back": [(bw, y1, bz - bh), (-bw, y1, bz - bh), (-bw, y1, bz + bh), (bw, y1, bz + bh)],
    }


def decal(mat, corners, area=(0, 0, 1, 1)):
    # area is the part of the face the picture covers: u0, v0, u1, v1 from 0 to 1
    DECALS.append((mat, [Vector(c) for c in corners], area))


def add_decals(bm, uv):
    for mat, (bl, br, tr, tl), (u0, v0, u1, v1) in DECALS:
        lift = (br - bl).cross(tl - bl).normalized() * 0.0008
        face = bm.faces.new([
            bm.verts.new(bl.lerp(br, u).lerp(tl.lerp(tr, u), v) + lift)
            for u, v in ((u0, v0), (u1, v0), (u1, v1), (u0, v1))
        ])
        face.material_index = M[mat]
        for loop, coord in zip(face.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
            loop[uv].uv = coord
    DECALS.clear()


def tile_uvs(bm, uv):
    # project each face along the axis it faces, so the texels have one size everywhere
    for f in bm.faces:
        axis = max(range(3), key=lambda i: abs(f.normal[i]))
        a, b = [i for i in range(3) if i != axis]
        for loop in f.loops:
            loop[uv].uv = (loop.vert.co[a] * DENSITY / TILE, loop.vert.co[b] * DENSITY / TILE)


def layer(name, build, parent=None, tiled=True):
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    build(bm)
    if tiled:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.normal_update()
        tile_uvs(bm, uv)
    add_decals(bm, uv)
    for f in bm.faces:
        f.smooth = True
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    # bevels blend into their faces, square corners stay crisp
    mesh.set_sharp_from_angle(angle=math.radians(40))
    for mat in MATERIALS:
        mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    obj.parent = parent
    bpy.context.scene.collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------- the machine

# x of the four expansion slots
SLOTS = (-0.19, -0.162, -0.134, -0.106)


def build_base(bm):
    for x in (-0.19, 0.19):
        for y in (-0.17, 0.17):
            box(bm, "dark", x - 0.02, x + 0.02, y - 0.015, y + 0.015, 0.0, 0.012, bevel=0.003)
    box(bm, "steel", -0.225, 0.225, -0.205, 0.205, 0.012, 0.018)
    box(bm, "steel", -0.225, 0.225, -0.205, -0.199, 0.018, 0.03)
    box(bm, "steel", -0.225, 0.225, 0.199, 0.205, 0.018, 0.14)
    # card bracket openings, keyboard and mouse ports, power supply fan on the back panel
    for x in SLOTS:
        box(bm, "dark", x - 0.004, x + 0.006, 0.205, 0.206, 0.04, 0.11)
    for x in (-0.06, -0.03):
        cylinder(bm, "dark", (x, 0.2055, 0.05), 0.007, 0.002, axis="Y", segments=8)
    cylinder(bm, "dark", (0.15, 0.2055, 0.062), 0.034, 0.002, axis="Y", segments=12)
    # motherboard standoffs
    for x, y in ((-0.205, -0.05), (0.055, -0.05), (-0.205, 0.185), (0.055, 0.185)):
        cylinder(bm, "steel", (x, y, 0.022), 0.004, 0.008, segments=6)
    # power supply
    box(bm, "steel", 0.085, 0.215, 0.07, 0.198, 0.018, 0.105, bevel=0.004)
    decal("vent_steel", top(0.095, 0.205, 0.085, 0.185, 0.105))
    decal("sticker", front(0.1, 0.16, 0.035, 0.085, 0.07))
    decal("vent_steel", left(0.09, 0.18, 0.03, 0.095, 0.085))


def build_board(bm):
    box(bm, "pcb", -0.215, 0.065, -0.06, 0.195, 0.026, 0.029)
    for x in SLOTS:
        box(bm, "dark", x - 0.004, x + 0.004, 0.02, 0.17, 0.029, 0.039)
    # processor and its heatsink
    box(bm, "chip", -0.075, -0.025, -0.02, 0.03, 0.029, 0.036)
    box(bm, "steel", -0.075, -0.025, -0.02, 0.03, 0.036, 0.04)
    for i in range(6):
        x = -0.074 + i * 0.0094
        box(bm, "steel", x, x + 0.003, -0.018, 0.028, 0.04, 0.06)
    # memory sticks in their slots
    for y in (0.15, 0.163):
        box(bm, "dark", -0.105, 0.025, y - 0.003, y + 0.006, 0.029, 0.035)
        box(bm, "pcb", -0.1, 0.02, y, y + 0.003, 0.035, 0.064)
        box(bm, "gold", -0.098, 0.018, y - 0.0005, y + 0.0035, 0.034, 0.037)
        for i in range(4):
            x = -0.095 + i * 0.029
            box(bm, "chip", x, x + 0.022, y - 0.002, y, 0.042, 0.056)
    for x0, x1, y0, y1 in ((-0.01, 0.02, -0.048, -0.025), (0.025, 0.055, 0.0, 0.03), (0.02, 0.045, 0.04, 0.065),
                           (0.0, 0.04, 0.08, 0.1), (-0.2, -0.17, -0.045, -0.02), (0.0, 0.012, 0.045, 0.07)):
        box(bm, "chip", x0, x1, y0, y1, 0.029, 0.033)
    decal("sticker", top(0.003, 0.037, 0.082, 0.098, 0.033))
    # capacitors, the clock battery and the power connector
    for x, y in ((-0.088, 0.0), (-0.088, 0.015), (-0.088, 0.03), (0.045, -0.04), (0.057, 0.06), (-0.16, -0.04)):
        cylinder(bm, "chip", (x, y, 0.036), 0.0045, 0.014, segments=6)
        cylinder(bm, "steel", (x, y, 0.0435), 0.0045, 0.001, segments=6)
    cylinder(bm, "steel", (-0.125, -0.035, 0.0305), 0.01, 0.003, segments=10)
    box(bm, "beige_dark", 0.035, 0.06, 0.115, 0.14, 0.029, 0.04)


def build_cards(bm):
    # four cards of different sizes: the slot, the front end and the top edge of each
    for i, (x, y0, z1) in enumerate(zip(SLOTS, (0.015, 0.04, 0.015, 0.07), (0.115, 0.095, 0.11, 0.085))):
        box(bm, "pcb", x - 0.0015, x + 0.0015, y0, 0.175, 0.039, z1)
        box(bm, "gold", x - 0.002, x + 0.002, 0.075, 0.15, 0.031, 0.039)
        box(bm, "steel", x - 0.001, x + 0.008, 0.193, 0.198, 0.035, 0.125)
        # a row of chips, then two capacitors near the bracket
        y = y0 + 0.012
        while y + 0.022 < 0.15:
            box(bm, "chip", x + 0.0015, x + 0.005, y, y + 0.022, 0.052, z1 - 0.014)
            y += 0.03 + 0.008 * (i % 2)
        for y in (0.158, 0.168):
            cylinder(bm, "chip", (x + 0.005, y, z1 - 0.02), 0.004, 0.007, axis="Y", segments=6)


def build_drives(bm):
    # no cage: four thin rails hold the drives, and each drive shows its controller board
    for x in (0.084, 0.212):
        for y in (-0.14, 0.02):
            box(bm, "steel", x, x + 0.004, y, y + 0.004, 0.018, 0.118)
    # hard disk
    box(bm, "steel", 0.09, 0.21, -0.15, 0.04, 0.022, 0.046, bevel=0.003)
    box(bm, "pcb", 0.096, 0.204, -0.1, 0.034, 0.046, 0.048)
    cylinder(bm, "steel", (0.15, -0.125, 0.0475), 0.02, 0.003, segments=10)
    for x0, x1, y0, y1 in ((0.105, 0.135, -0.08, -0.05), (0.15, 0.19, -0.09, -0.07),
                           (0.11, 0.125, -0.03, 0.02), (0.16, 0.195, -0.02, 0.01)):
        box(bm, "chip", x0, x1, y0, y1, 0.048, 0.051)
    box(bm, "dark", 0.1, 0.2, 0.034, 0.042, 0.03, 0.044)
    # 3.5 inch floppy drive
    box(bm, "steel", 0.1, 0.2, -0.19, -0.02, 0.056, 0.074)
    box(bm, "pcb", 0.105, 0.195, -0.11, -0.025, 0.074, 0.076)
    box(bm, "chip", 0.12, 0.15, -0.09, -0.06, 0.076, 0.079)
    box(bm, "chip", 0.165, 0.185, -0.07, -0.04, 0.076, 0.079)
    cylinder(bm, "steel", (0.15, -0.15, 0.075), 0.018, 0.003, segments=10)
    box(bm, "beige_dark", 0.1, 0.2, -0.197, -0.19, 0.056, 0.074)
    box(bm, "dark", 0.11, 0.17, -0.1975, -0.197, 0.064, 0.067)
    box(bm, "dark", 0.18, 0.19, -0.1975, -0.197, 0.059, 0.063)
    # 5.25 inch floppy drive
    box(bm, "steel", 0.083, 0.217, -0.19, 0.03, 0.082, 0.118)
    box(bm, "pcb", 0.09, 0.21, -0.1, 0.025, 0.118, 0.12)
    for x0, x1, y0, y1 in ((0.1, 0.14, -0.08, -0.05), (0.155, 0.2, -0.085, -0.065),
                           (0.105, 0.12, -0.03, 0.015), (0.14, 0.2, -0.03, -0.005)):
        box(bm, "chip", x0, x1, y0, y1, 0.12, 0.123)
    cylinder(bm, "steel", (0.15, -0.145, 0.1195), 0.03, 0.003, segments=12)
    box(bm, "beige", 0.083, 0.217, -0.197, -0.19, 0.082, 0.12)
    box(bm, "dark", 0.1, 0.2, -0.1975, -0.197, 0.099, 0.104)
    box(bm, "beige_dark", 0.145, 0.155, -0.2, -0.197, 0.095, 0.108)


def build_lid(bm):
    shell(bm, "beige", -0.23, 0.23, -0.2, 0.21, 0.014, 0.15, bevel=0.012)
    decal("vent_beige", right(0.04, 0.17, 0.04, 0.105, 0.23))
    decal("vent_beige", left(0.04, 0.17, 0.04, 0.105, -0.23))
    # front bezel: the picture carries the vents, the badge and the drive bays
    box(bm, "beige", -0.234, 0.234, -0.216, -0.198, 0.011, 0.153, bevel=0.006)
    decal("front_panel", front(-0.224, 0.224, 0.018, 0.146, -0.216))
    box(bm, "beige_dark", -0.2, -0.17, -0.221, -0.215, 0.028, 0.05, bevel=0.002)
    box(bm, "led_green", -0.155, -0.147, -0.2175, -0.215, 0.037, 0.042)
    box(bm, "led_red", -0.14, -0.132, -0.2175, -0.215, 0.037, 0.042)


SCREEN = (-0.15, 0.15, 0.245, 0.47)  # x0, x1, z0, z1
GLASS_Y = -0.148  # the front of the picture tube

# the two parts of the CRT housing behind the front frame: y0, y1 and both ends
NECK = (-0.08, 0.06, (0.178, 0.148, 0.345), (0.15, 0.125, 0.34))
TAIL = (0.06, 0.23, (0.15, 0.125, 0.34), (0.095, 0.085, 0.33))


def build_monitor(bm):
    # what stays in the middle when the monitor comes apart:
    # the stand, the chassis with its board, and the picture tube
    cylinder(bm, "beige_dark", (0.0, 0.0, 0.1575), 0.1, 0.015, segments=12, r_top=0.075)
    cylinder(bm, "beige_dark", (0.0, 0.0, 0.182), 0.05, 0.036, segments=10)
    box(bm, "steel", -0.14, 0.14, -0.145, 0.0, 0.208, 0.221)
    box(bm, "pcb", -0.135, 0.135, -0.06, 0.06, 0.221, 0.224)
    box(bm, "chip", 0.075, 0.115, 0.0, 0.04, 0.224, 0.256)  # flyback transformer
    for i in range(5):
        x = -0.12 + i * 0.008
        box(bm, "steel", x, x + 0.003, -0.04, 0.02, 0.224, 0.25)
    for x, y in ((-0.05, -0.03), (-0.03, -0.03), (0.0, 0.03), (0.04, -0.035), (0.05, 0.045)):
        cylinder(bm, "chip", (x, y, 0.234), 0.006, 0.02, segments=6)
        cylinder(bm, "steel", (x, y, 0.2445), 0.006, 0.001, segments=6)
    box(bm, "chip", -0.06, -0.02, 0.01, 0.04, 0.224, 0.229)
    # picture tube: face, funnel, deflection coil, neck and its small board
    box(bm, "tube", -0.155, 0.155, GLASS_Y, -0.11, 0.24, 0.475, bevel=0.006)
    taper(bm, "tube", -0.11, 0.08, (0.155, 0.1175, 0.3575), (0.03, 0.03, 0.345), bevel=0.01)
    cylinder(bm, "copper", (0.0, 0.07, 0.346), 0.032, 0.05, axis="Y", segments=10, r_top=0.062)
    cylinder(bm, "tube", (0.0, 0.135, 0.345), 0.02, 0.11, axis="Y", segments=8)
    box(bm, "pcb", -0.035, 0.035, 0.19, 0.193, 0.31, 0.38)
    box(bm, "chip", -0.02, 0.0, 0.193, 0.197, 0.33, 0.36)


def build_monitor_front(bm):
    # the frame around the glass: a rounded box, open at the back,
    # whose face steps in and then slopes back to a hole for the tube
    before = set(bm.faces)
    box(bm, "beige", -0.19, 0.19, -0.166, -0.08, 0.185, 0.505, bevel=0.012)
    bm.normal_update()
    face = max((f for f in bm.faces if f not in before and f.normal.y < -0.9), key=lambda f: f.calc_area())
    x0, x1, z0, z1 = SCREEN
    for margin, y in ((0.012, -0.166), (0.0, -0.152)):
        bmesh.ops.inset_region(bm, faces=[face], thickness=0.001, depth=0.0)
        center = face.calc_center_median()
        for v in face.verts:
            v.co = (x1 + margin if v.co.x > center.x else x0 - margin, y, z1 + margin if v.co.z > center.z else z0 - margin)
    bm.normal_update()
    doomed = [face] + [f for f in bm.faces if f not in before and f.normal.y > 0.9]
    bmesh.ops.delete(bm, geom=doomed, context="FACES")

    # controls under the screen
    for x in (0.08, 0.1, 0.12):
        cylinder(bm, "dark", (x, -0.168, 0.215), 0.006, 0.008, axis="Y", segments=8)
    box(bm, "beige_dark", -0.15, -0.125, -0.17, -0.165, 0.208, 0.222, bevel=0.002)
    box(bm, "led_green", -0.115, -0.108, -0.1675, -0.165, 0.213, 0.217)


def build_monitor_back(bm):
    # the hollow rear housing
    taper(bm, "beige", *NECK, bevel=0.012, open_ends="fb")
    taper(bm, "beige", *TAIL, bevel=0.012, open_ends="f")
    tail = taper_faces(*TAIL)
    decal("vent_beige", tail["top"], (0.2, 0.15, 0.8, 0.85))
    decal("vent_beige", tail["right"], (0.2, 0.25, 0.8, 0.75))
    decal("vent_beige", tail["left"], (0.2, 0.25, 0.8, 0.75))
    decal("sticker", tail["back"], (0.25, 0.3, 0.75, 0.7))


def build_screen(bm):
    # the glass bulges toward the viewer. UV (0,0) is the bottom left as seen from the front
    x0, x1, z0, z1 = SCREEN
    uv = bm.loops.layers.uv["UVMap"]
    columns, rows = 6, 4
    grid = []
    for j in range(rows + 1):
        for i in range(columns + 1):
            u, v = i / columns, j / rows
            bulge = 0.009 * (1 - (2 * u - 1) ** 2) * (1 - (2 * v - 1) ** 2)
            grid.append((bm.verts.new((x0 + (x1 - x0) * u, GLASS_Y - 0.0005 - bulge, z0 + (z1 - z0) * v)), (u, v)))
    for j in range(rows):
        for i in range(columns):
            k = j * (columns + 1) + i
            quad = [grid[k], grid[k + 1], grid[k + columns + 2], grid[k + columns + 1]]
            face = bm.faces.new([vert for vert, _ in quad])
            face.material_index = M["screen"]
            for loop, (_, coord) in zip(face.loops, quad):
                loop[uv].uv = coord


KEYBOARD = (-0.445, -0.295, (0.2, 0.007, 0.007), (0.2, 0.017, 0.017))


def build_desk(bm):
    taper(bm, "beige", *KEYBOARD, bevel=0.004)
    decal("keys", taper_faces(*KEYBOARD)["top"], (0.04, 0.1, 0.96, 0.92))
    # mouse and the gap between its two buttons
    box(bm, "beige", 0.262, 0.318, -0.41, -0.32, 0.0, 0.028, bevel=0.009)
    box(bm, "beige_dark", 0.2895, 0.2905, -0.365, -0.325, 0.02, 0.0285)


layers = [
    layer("base", build_base),
    layer("board", build_board),
    layer("drives", build_drives),
    layer("cards", build_cards),
    layer("lid", build_lid),
]
monitor = layer("monitor", build_monitor)
layers.append(monitor)
layer("screen", build_screen, parent=monitor, tiled=False)
monitor_front = layer("monitor_front", build_monitor_front, parent=monitor)
monitor_back = layer("monitor_back", build_monitor_back, parent=monitor)
layer("desk", build_desk)

bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True, export_yup=True)
print("EXPORTED", OUT)

if PREVIEW:
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "TEXTURE"
    scene.display.shading.show_shadows = True
    scene.render.resolution_x = 900
    scene.render.resolution_y = 1100
    scene.render.film_transparent = False
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.data.lens = 50

    def shot(name, offsets, split, target_z, distance, elevation):
        # offsets: how far each layer is lifted, bottom to top, like the page does it.
        # split: how far the monitor frame and housing slide apart
        for obj, z in zip(layers, offsets):
            obj.location.z = z
        monitor_front.location.y = -split[0]
        monitor_back.location.y = split[1]
        target = Vector((0.0, -0.05, target_z))
        direction = Vector((0.6, -1.0, elevation)).normalized()
        cam.location = target + direction * distance
        cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = f"{PREVIEW}/{name}.png"
        bpy.ops.render.render(write_still=True)

    # the sums of LIFT and the monitor split in src/components/index/stack-pc.ts
    apart = [0, 0.16, 0.34, 0.52, 0.76, 0.9]
    shot("assembled", [0] * 6, (0, 0), 0.22, 1.9, 0.55)
    shot("exploded", apart, (0.2, 0.3), 0.65, 3.8, 0.35)
    shot("exploded-back", apart, (0.2, 0.3), 0.65, -3.8, -0.35)
    print("PREVIEW", PREVIEW)
