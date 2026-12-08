"""Ceramic pour-over dripper on a walnut table.

Run headless:
  Blender -b -P scene.py -- render hero out.png [--samples 256] [--res 1920x1080]
  Blender -b -P scene.py -- render rim out.png ...      (porcelain subsurface close-up)
  Blender -b -P scene.py -- render wood out.png ...     (grain + caustic close-up)
  Blender -b -P scene.py -- glb ../assets/pourover.glb  (bake wood maps, export real-time model)
  Blender -b -P scene.py -- save out.blend              (open it and look around)

Units are metres, Z is up, the table top is z = 0, the glass server stands at the origin.
"""
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Euler

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.normpath(os.path.join(HERE, '..', 'assets'))
USE_MNEE = bool(os.environ.get('MNEE'))   # Cycles manifold caustics were too sparse for this scene; see README
CAUSTIC_GAIN = 1.5      # artistic: the traced caustic is physically scaled, this lifts it to read at hero size
DETAIL = 1.0            # export.py lowers this for the real-time model
RIM_Z = 0.1405           # top of the glass server: the dripper's flange rests here
COFFEE_Z = 0.066         # level of the coffee in the server
WATER_Z = 0.060          # level of the water in the tumbler
TUMBLER_AT = (0.175, 0.045)

# ---------------------------------------------------------------- helpers

def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for c in list(bpy.data.collections):
        bpy.data.collections.remove(c)


def socket(node, *names):
    for n in names:
        if n in node.inputs:
            return node.inputs[n]
    raise KeyError(names)


def setin(node, **kw):
    """Set Principled inputs by friendly name, tolerant of version renames."""
    alias = {
        'base': ('Base Color',), 'rough': ('Roughness',), 'metal': ('Metallic',), 'ior': ('IOR',),
        'trans': ('Transmission Weight', 'Transmission'), 'coat': ('Coat Weight', 'Clearcoat'),
        'coat_rough': ('Coat Roughness', 'Clearcoat Roughness'), 'sss': ('Subsurface Weight', 'Subsurface'),
        'sss_radius': ('Subsurface Radius',), 'sss_scale': ('Subsurface Scale',),
        'spec': ('Specular IOR Level', 'Specular'), 'sheen': ('Sheen Weight', 'Sheen'),
    }
    for k, v in kw.items():
        socket(node, *alias[k]).default_value = v


def new_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != 'OUTPUT_MATERIAL':
            nt.nodes.remove(n)
    out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
    return m, nt, out


def principled(nt, out):
    p = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(p.outputs['BSDF'], out.inputs['Surface'])
    return p


def link(nt, a, b):
    nt.links.new(a, b)


def node(nt, kind, **props):
    n = nt.nodes.new(kind)
    for k, v in props.items():
        setattr(n, k, v)
    return n


# ---------------------------------------------------------------- lathe

def subdivide_profile(pts, max_len):
    out = []
    n = len(pts)
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        d = math.hypot(b[0] - a[0], b[1] - a[1])
        k = max(1, int(math.ceil(d / max_len)))
        for j in range(k):
            t = j / k
            out.append(tuple(a[m] + (b[m] - a[m]) * t for m in range(len(a))))
    return out


def chaikin(pts, passes):
    for _ in range(passes):
        out, n = [], len(pts)
        for i in range(n):
            a, b = pts[i], pts[(i + 1) % n]
            out.append(tuple(a[m] * 0.75 + b[m] * 0.25 for m in range(len(a))))
            out.append(tuple(a[m] * 0.25 + b[m] * 0.75 for m in range(len(a))))
        pts = out
    return pts


def lathe(name, profile, segs=128, seg_len=0.003, round_passes=2, ribs=None, closed=True, z=0.0):
    """Revolve a closed (r, z[, rib weight]) loop around Z. ribs = (count, depth, twist_rad)."""
    segs = max(24, int(segs * DETAIL))
    seg_len = seg_len / DETAIL
    prof = [p if len(p) == 3 else (p[0], p[1], 0.0) for p in profile]
    if round_passes:
        prof = chaikin(subdivide_profile(prof, seg_len), round_passes)
    bm = bmesh.new()
    rows = []
    for (r, h, w) in prof:
        row = []
        for j in range(segs):
            th = 2 * math.pi * j / segs
            rr = r
            if ribs and w > 0:
                n, depth, twist = ribs
                ridge = 0.5 + 0.5 * math.cos(n * (th + twist * h / 0.075))
                rr = r - depth * w * (ridge ** 2.2)
            row.append(bm.verts.new((rr * math.cos(th), rr * math.sin(th), h + z)))
        rows.append(row)
    for i in range(len(rows)):
        a, b = rows[i], rows[(i + 1) % len(rows)]
        for j in range(segs):
            k = (j + 1) % segs
            try:
                bm.faces.new((a[j], a[k], b[k], b[j]))
            except ValueError:
                pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-7)
    bmesh.ops.dissolve_degenerate(bm, dist=1e-8, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = True
    return ob


def interp(poly, z):
    """radius of an (r, z) polyline (z ascending) at height z."""
    for (r0, z0), (r1, z1) in zip(poly, poly[1:]):
        if z0 <= z <= z1:
            return r0 + (r1 - r0) * (z - z0) / max(1e-9, z1 - z0)
    return poly[-1][0]


# ---------------------------------------------------------------- profiles

def dripper_profile():
    outer_cone = [(0.0310, 0.0125), (0.0647, 0.0785)]
    inner_cone = [(0.0592, 0.0800), (0.0100, 0.0050)]
    pts = [(0.0100, -0.0100, 0), (0.0145, -0.0100, 0), (0.0145, 0.0, 0), (0.0460, 0.0, 0),
           (0.0505, 0.0020, 0), (0.0515, 0.0060, 0), (0.0498, 0.0100, 0), (0.0400, 0.0112, 0)]
    n_out = 22
    for i in range(n_out + 1):
        t = i / n_out
        pts.append((outer_cone[0][0] + (outer_cone[1][0] - outer_cone[0][0]) * t,
                    outer_cone[0][1] + (outer_cone[1][1] - outer_cone[0][1]) * t, 0))
    pts += [(0.0652, 0.0795, 0), (0.0640, 0.0812, 0), (0.0612, 0.0818, 0)]
    n_in = 70
    for i in range(n_in + 1):
        t = i / n_in
        fade = min(1.0, t / 0.08, (1 - t) / 0.20)             # no ribs at the lip or in the throat
        fade = max(0.0, fade)
        r = inner_cone[0][0] + (inner_cone[1][0] - inner_cone[0][0]) * t
        h = inner_cone[0][1] + (inner_cone[1][1] - inner_cone[0][1]) * t
        pts.append((r, h, fade))
    pts += [(0.0100, 0.0050, 0), (0.0100, -0.0040, 0)]
    return pts


GLASS_OUTER = [(0.0, 0.0), (0.0500, 0.0), (0.0545, 0.0040), (0.0562, 0.0120), (0.0590, 0.0500),
               (0.0582, 0.0800), (0.0520, 0.1050), (0.0442, 0.1220), (0.0425, 0.1350), (0.0430, 0.1400)]
GLASS_INNER = [(0.0392, 0.1405), (0.0366, 0.1400), (0.0370, 0.1300), (0.0405, 0.1180), (0.0480, 0.1020),
               (0.0545, 0.0800), (0.0555, 0.0500), (0.0535, 0.0160), (0.0500, 0.0128), (0.0, 0.0125)]


def inner_polyline():
    return sorted([(r, z) for r, z in GLASS_INNER if r > 0] + [(0.0, 0.0125)], key=lambda p: p[1])


def liquid_profile(poly, level, grow, ripples=False, meniscus=0.0007):
    pts = [(0.0, poly[0][1] - grow)]
    zs = [poly[0][1]] + [z for _, z in poly if poly[0][1] < z < level] + [level]
    for z in zs:
        pts.append((interp(poly, z) + grow, z))
    r_top = interp(poly, level) + grow
    pts[-1] = (r_top, level + meniscus)
    steps = 70 if ripples else 10
    for i in range(steps):
        r = r_top * (1 - (i + 1) / steps)
        z = level + meniscus * (r / r_top) ** 6
        if ripples:
            z += 0.00055 * math.cos(r * 1250.0) * math.exp(-r * 60.0) * min(1.0, r / 0.006)
        pts.append((r, z))
    pts[-1] = (0.0, pts[-1][1])
    return pts


# ---------------------------------------------------------------- materials

def porcelain():
    m, nt, out = new_mat('Porcelain')
    p = principled(nt, out)
    setin(p, base=(0.80, 0.785, 0.75, 1), rough=0.20, ior=1.5, coat=1.0, coat_rough=0.015,
          sss=0.55, sss_radius=(1.0, 0.55, 0.32), sss_scale=0.0035, spec=0.5)
    if hasattr(p, 'subsurface_method'):
        p.subsurface_method = 'RANDOM_WALK'
    # glaze orange-peel, plus a rougher, unglazed foot below the flange
    tc = node(nt, 'ShaderNodeTexCoord')
    noise = node(nt, 'ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 900
    noise.inputs['Detail'].default_value = 3
    link(nt, tc.outputs['Object'], noise.inputs['Vector'])
    bump = node(nt, 'ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.10
    bump.inputs['Distance'].default_value = 0.00018
    link(nt, noise.outputs['Fac'], bump.inputs['Height'])
    link(nt, bump.outputs['Normal'], p.inputs['Normal'])
    sep = node(nt, 'ShaderNodeSeparateXYZ')
    link(nt, tc.outputs['Object'], sep.inputs['Vector'])
    foot = node(nt, 'ShaderNodeMath', operation='LESS_THAN')
    link(nt, sep.outputs['Z'], foot.inputs[0])
    foot.inputs[1].default_value = 0.0004
    rough = node(nt, 'ShaderNodeMix', data_type='FLOAT')
    rough.inputs['A'].default_value = 0.20
    rough.inputs['B'].default_value = 0.62
    link(nt, foot.outputs[0], rough.inputs['Factor'])
    link(nt, rough.outputs['Result'], p.inputs['Roughness'])
    cmix = node(nt, 'ShaderNodeMix', data_type='RGBA')
    cmix.inputs['A'].default_value = (0.80, 0.785, 0.75, 1)
    cmix.inputs['B'].default_value = (0.86, 0.80, 0.70, 1)
    link(nt, foot.outputs[0], cmix.inputs['Factor'])
    link(nt, cmix.outputs['Result'], p.inputs['Base Color'])
    return m


def glass(name, tint=(0.97, 1.0, 0.985), rough=0.0, ior=1.5):
    m, nt, out = new_mat(name)
    p = principled(nt, out)
    setin(p, base=(*tint, 1), rough=rough, ior=ior, trans=1.0, spec=0.5)
    return m


def liquid(name, color, density, ior=1.333, tint=(1, 1, 1)):
    m, nt, out = new_mat(name)
    p = node(nt, 'ShaderNodeBsdfGlass')
    p.inputs['Color'].default_value = (*tint, 1)
    p.inputs['Roughness'].default_value = 0.0
    p.inputs['IOR'].default_value = ior
    link(nt, p.outputs['BSDF'], out.inputs['Surface'])
    a = node(nt, 'ShaderNodeVolumeAbsorption')
    a.inputs['Color'].default_value = (*color, 1)
    a.inputs['Density'].default_value = density
    if not os.environ.get('NOVOL'):
        link(nt, a.outputs['Volume'], out.inputs['Volume'])
    return m


def bean_mat():
    m, nt, out = new_mat('Bean')
    p = principled(nt, out)
    tc = node(nt, 'ShaderNodeTexCoord')
    n = node(nt, 'ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = 450
    n.inputs['Detail'].default_value = 5
    link(nt, tc.outputs['Object'], n.inputs['Vector'])
    ramp = node(nt, 'ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (0.020, 0.009, 0.004, 1)
    ramp.color_ramp.elements[1].color = (0.085, 0.040, 0.018, 1)
    link(nt, n.outputs['Fac'], ramp.inputs['Fac'])
    link(nt, ramp.outputs['Color'], p.inputs['Base Color'])
    setin(p, rough=0.34, coat=0.25, coat_rough=0.25)
    b = node(nt, 'ShaderNodeBump')
    b.inputs['Strength'].default_value = 0.45
    b.inputs['Distance'].default_value = 0.0002
    link(nt, n.outputs['Fac'], b.inputs['Height'])
    link(nt, b.outputs['Normal'], p.inputs['Normal'])
    return m


def wood_material():
    """Walnut: rings from a wobbled axis, stretched fibre streaks, pores, two chained bump maps."""
    m, nt, out = new_mat('Walnut')
    p = principled(nt, out)
    tc = node(nt, 'ShaderNodeTexCoord')
    attr = node(nt, 'ShaderNodeAttribute', attribute_name='plank', attribute_type='GEOMETRY')
    # per-plank offsets so every board is a different cut of the log
    off = node(nt, 'ShaderNodeCombineXYZ')
    for i, k in enumerate((3.7, 2.3, 5.9)):
        mul = node(nt, 'ShaderNodeMath', operation='MULTIPLY')
        link(nt, attr.outputs['Fac'], mul.inputs[0])
        mul.inputs[1].default_value = k
        link(nt, mul.outputs[0], off.inputs[i])
    c = node(nt, 'ShaderNodeVectorMath', operation='ADD')
    link(nt, tc.outputs['Object'], c.inputs[0])
    link(nt, off.outputs['Vector'], c.inputs[1])
    # a slow wobble of the ring axis along the board
    wob = node(nt, 'ShaderNodeTexNoise')
    wob.inputs['Scale'].default_value = 3.0
    wob.inputs['Detail'].default_value = 2
    link(nt, c.outputs['Vector'], wob.inputs['Vector'])
    wsc = node(nt, 'ShaderNodeVectorMath', operation='SCALE')
    link(nt, wob.outputs['Color'], wsc.inputs[0])
    wsc.inputs['Scale'].default_value = 0.03
    warp = node(nt, 'ShaderNodeVectorMath', operation='ADD')
    link(nt, c.outputs['Vector'], warp.inputs[0])
    link(nt, wsc.outputs['Vector'], warp.inputs[1])
    # ring centre sits a little under the board, off to one side
    ctr = node(nt, 'ShaderNodeVectorMath', operation='ADD')
    link(nt, warp.outputs['Vector'], ctr.inputs[0])
    ctr.inputs[1].default_value = (0.0, 0.11, 0.07)
    wave = node(nt, 'ShaderNodeTexWave', wave_type='RINGS', rings_direction='X', wave_profile='SAW')
    wave.inputs['Scale'].default_value = 190
    wave.inputs['Distortion'].default_value = 1.6
    wave.inputs['Detail'].default_value = 2
    wave.inputs['Detail Scale'].default_value = 1.6
    link(nt, ctr.outputs['Vector'], wave.inputs['Vector'])
    # fibre streaks: squeeze the coordinates hard along the grain
    sq = node(nt, 'ShaderNodeMapping')
    sq.inputs['Scale'].default_value = (14.0, 190.0, 190.0)
    link(nt, c.outputs['Vector'], sq.inputs['Vector'])
    fib = node(nt, 'ShaderNodeTexNoise')
    fib.inputs['Scale'].default_value = 1.0
    fib.inputs['Detail'].default_value = 7
    fib.inputs['Roughness'].default_value = 0.62
    link(nt, sq.outputs['Vector'], fib.inputs['Vector'])
    pore_map = node(nt, 'ShaderNodeMapping')
    pore_map.inputs['Scale'].default_value = (9.0, 520.0, 520.0)
    link(nt, c.outputs['Vector'], pore_map.inputs['Vector'])
    pore = node(nt, 'ShaderNodeTexNoise')
    pore.inputs['Scale'].default_value = 1.0
    pore.inputs['Detail'].default_value = 2
    link(nt, pore_map.outputs['Vector'], pore.inputs['Vector'])
    pore_r = node(nt, 'ShaderNodeValToRGB')
    pore_r.color_ramp.elements[0].position = 0.52
    pore_r.color_ramp.elements[1].position = 0.60
    link(nt, pore.outputs['Fac'], pore_r.inputs['Fac'])
    # colour
    ramp = node(nt, 'ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.10
    ramp.color_ramp.elements[0].color = (0.012, 0.004, 0.0015, 1)
    ramp.color_ramp.elements[1].position = 0.96
    ramp.color_ramp.elements[1].color = (0.105, 0.042, 0.015, 1)
    link(nt, wave.outputs['Fac'], ramp.inputs['Fac'])
    streak = node(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
    streak.inputs['Factor'].default_value = 0.65
    link(nt, ramp.outputs['Color'], streak.inputs['A'])
    fib_r = node(nt, 'ShaderNodeValToRGB')
    fib_r.color_ramp.elements[0].position = 0.30
    fib_r.color_ramp.elements[0].color = (0.78, 0.74, 0.70, 1)
    fib_r.color_ramp.elements[1].position = 0.70
    fib_r.color_ramp.elements[1].color = (1.10, 1.06, 1.02, 1)
    link(nt, fib.outputs['Fac'], fib_r.inputs['Fac'])
    link(nt, fib_r.outputs['Color'], streak.inputs['B'])
    tint = node(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
    tint.inputs['Factor'].default_value = 1.0
    link(nt, streak.outputs['Result'], tint.inputs['A'])
    pm = node(nt, 'ShaderNodeMath', operation='MULTIPLY_ADD')
    link(nt, attr.outputs['Fac'], pm.inputs[0])
    pm.inputs[1].default_value = 0.05
    pm.inputs[2].default_value = 0.88
    tcol = node(nt, 'ShaderNodeCombineColor')
    link(nt, pm.outputs[0], tcol.inputs[0])
    gm = node(nt, 'ShaderNodeMath', operation='MULTIPLY_ADD')
    link(nt, attr.outputs['Fac'], gm.inputs[0])
    gm.inputs[1].default_value = 0.035
    gm.inputs[2].default_value = 0.91
    link(nt, gm.outputs[0], tcol.inputs[1])
    tcol.inputs[2].default_value = 0.96
    link(nt, tcol.outputs['Color'], tint.inputs['B'])
    dark = node(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
    dark.inputs['Factor'].default_value = 0.85
    link(nt, tint.outputs['Result'], dark.inputs['A'])
    link(nt, pore_r.outputs['Color'], dark.inputs['B'])
    pore_gain = node(nt, 'ShaderNodeMapRange')
    pore_gain.inputs['To Min'].default_value = 0.55
    pore_gain.inputs['To Max'].default_value = 1.0
    link(nt, pore.outputs['Fac'], pore_gain.inputs['Value'])
    pore_gain.inputs['From Min'].default_value = 0.3
    pore_gain.inputs['From Max'].default_value = 0.65
    pore_col = node(nt, 'ShaderNodeCombineColor')
    for i in range(3):
        link(nt, pore_gain.outputs['Result'], pore_col.inputs[i])
    link(nt, pore_col.outputs['Color'], dark.inputs['B'])
    link(nt, dark.outputs['Result'], p.inputs['Base Color'])
    caustic_exr = os.path.join(ASSETS, 'caustic-emission.exr')
    if os.path.exists(caustic_exr) and not os.environ.get('NOCAUSTIC'):
        # photon-traced light that the water and coffee bend onto the table (see export.py caustics)
        im = node(nt, 'ShaderNodeTexImage', extension='CLIP', interpolation='Linear')
        im.image = bpy.data.images.load(caustic_exr)
        im.image.colorspace_settings.name = 'Non-Color'
        mp = node(nt, 'ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (1 / 1.3, 1 / 0.65, 1)
        mp.inputs['Location'].default_value = (0.5, 0.5, 0)
        link(nt, tc.outputs['Object'], mp.inputs['Vector'])
        link(nt, mp.outputs['Vector'], im.inputs['Vector'])
        em = node(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
        em.inputs['Factor'].default_value = 1.0
        link(nt, im.outputs['Color'], em.inputs['A'])
        link(nt, dark.outputs['Result'], em.inputs['B'])
        link(nt, em.outputs['Result'], socket(p, 'Emission Color'))
        socket(p, 'Emission Strength').default_value = CAUSTIC_GAIN
    # satin oil finish: rougher in the open pores, a little glossier on late-wood
    rr = node(nt, 'ShaderNodeMapRange')
    rr.inputs['To Min'].default_value = 0.52
    rr.inputs['To Max'].default_value = 0.78
    link(nt, fib.outputs['Fac'], rr.inputs['Value'])
    link(nt, rr.outputs['Result'], p.inputs['Roughness'])
    setin(p, coat=0.0, spec=0.35)
    # normal: fibres first, then the growth rings on top
    b1 = node(nt, 'ShaderNodeBump')
    b1.inputs['Strength'].default_value = 0.55
    b1.inputs['Distance'].default_value = 0.0006
    link(nt, fib.outputs['Fac'], b1.inputs['Height'])
    b2 = node(nt, 'ShaderNodeBump')
    b2.inputs['Strength'].default_value = 0.08
    b2.inputs['Distance'].default_value = 0.0004
    link(nt, wave.outputs['Fac'], b2.inputs['Height'])
    link(nt, b1.outputs['Normal'], b2.inputs['Normal'])
    b3 = node(nt, 'ShaderNodeBump')
    b3.inputs['Strength'].default_value = 0.7
    b3.inputs['Distance'].default_value = 0.0004
    link(nt, pore.outputs['Fac'], b3.inputs['Height'])
    link(nt, b2.outputs['Normal'], b3.inputs['Normal'])
    if not os.environ.get('NOBUMP'):
        link(nt, b3.outputs['Normal'], p.inputs['Normal'])
    if os.environ.get('NOCOAT'):
        setin(p, coat=0.0)
    return m


# ---------------------------------------------------------------- objects

def assign(ob, mat):
    ob.data.materials.append(mat)


def caustic(ob, caster=False, receiver=False):
    if not USE_MNEE:                      # caustics come from the photon trace in export.py, not Cycles' MNEE
        return
    for holder in (ob, getattr(ob, 'cycles', None)):
        if holder is None:
            continue
        if hasattr(holder, 'is_caustics_caster'):
            holder.is_caustics_caster = caster
        if hasattr(holder, 'is_caustics_receiver'):
            holder.is_caustics_receiver = receiver


def tabletop(count=25, length=3.2, stagger=0.18):
    """Nine walnut boards as one mesh; each vertex carries its board number for the shader."""
    bm = bmesh.new()
    ids = {}
    width, gap, thick = 0.16, 0.0012, 0.035
    random.seed(7)
    for i in range(count):
        y0 = (i - count / 2) * (width + gap) + gap / 2
        cut = random.uniform(-stagger, stagger)
        res = bmesh.ops.create_cube(bm, size=1.0)
        verts = res['verts']
        for v in verts:
            v.co.x = v.co.x * length + cut
            v.co.y = y0 + width / 2 + v.co.y * width
            v.co.z = -thick / 2 + v.co.z * thick
        for v in verts:
            ids[v.index] = i / (count - 1)
    bm.verts.ensure_lookup_table()
    me = bpy.data.meshes.new('Tabletop')
    bm.to_mesh(me)
    bm.free()
    attr = me.attributes.new('plank', 'FLOAT', 'POINT')
    for i, v in enumerate(me.vertices):
        attr.data[i].value = ids[i]
    ob = bpy.data.objects.new('Tabletop', me)
    bpy.context.scene.collection.objects.link(ob)
    bev = ob.modifiers.new('Edge', 'BEVEL')
    bev.width = 0.0009
    bev.segments = 2
    bev.limit_method = 'ANGLE'
    assign(ob, wood_material())
    caustic(ob, receiver=True)
    return ob


def build_dripper():
    prof = dripper_profile()
    ob = lathe('Dripper', prof, segs=224, seg_len=0.0026, round_passes=2, ribs=(14, 0.0019, 5.2), z=RIM_Z)
    assign(ob, porcelain())
    # the ear: a flat loop of porcelain
    cu = bpy.data.curves.new('Ear', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = 0.0042
    cu.bevel_resolution = 6
    cu.use_fill_caps = True
    sp = cu.splines.new('BEZIER')
    pts = [(0.0630, 0.0772), (0.0850, 0.0805), (0.0990, 0.0640), (0.0905, 0.0420), (0.0600, 0.0320)]
    sp.bezier_points.add(len(pts) - 1)
    for bp, (x, z) in zip(sp.bezier_points, pts):
        bp.co = (x, 0.0, z + RIM_Z)
        bp.handle_left_type = bp.handle_right_type = 'AUTO'
    eo = bpy.data.objects.new('Ear', cu)
    eo.scale = (1.0, 1.7, 1.0)
    bpy.context.scene.collection.objects.link(eo)
    assign(eo, ob.data.materials[0])
    return ob, eo


def build_glassware():
    server = lathe('Server', GLASS_OUTER + GLASS_INNER, segs=160, seg_len=0.0025, round_passes=2)
    assign(server, glass('ServerGlass', tint=(0.965, 0.995, 0.975)))
    poly = inner_polyline()
    coffee = lathe('Coffee', liquid_profile(poly, COFFEE_Z, 0.00025, ripples=True), segs=160, seg_len=0.0016, round_passes=0)
    assign(coffee, liquid('CoffeeLiquid', (0.52, 0.20, 0.05), 140.0, 1.34, tint=(0.80, 0.55, 0.38)))
    # stream from the spout to the surface
    stream_pts = [(0.0, RIM_Z - 0.0100, 0), (0.0021, RIM_Z - 0.0100, 0), (0.0014, RIM_Z - 0.0200, 0),
                  (0.0011, RIM_Z - 0.0450, 0), (0.0011, COFFEE_Z + 0.0012, 0), (0.0, COFFEE_Z + 0.0012, 0)]
    stream = lathe('Stream', stream_pts, segs=40, seg_len=0.002, round_passes=1)
    assign(stream, coffee.data.materials[0])
    # tumbler of water: the strongest lens on the table
    tumbler_o = [(0.0, 0.0), (0.0290, 0.0), (0.0315, 0.0030), (0.0330, 0.0100), (0.0345, 0.0850)]
    tumbler_i = [(0.0325, 0.0855), (0.0312, 0.0850), (0.0300, 0.0140), (0.0275, 0.0105), (0.0, 0.0100)]
    tum = lathe('Tumbler', tumbler_o + tumbler_i, segs=128, seg_len=0.0022, round_passes=2)
    assign(tum, glass('TumblerGlass', tint=(0.985, 1.0, 0.99)))
    tpoly = sorted([(r, z) for r, z in tumbler_i if r > 0] + [(0.0, 0.0100)], key=lambda p: p[1])
    water = lathe('Water', liquid_profile(tpoly, WATER_Z, 0.0002, meniscus=0.0011), segs=128, seg_len=0.0015, round_passes=0)
    assign(water, liquid('WaterLiquid', (0.93, 0.985, 0.97), 1.2, 1.333, tint=(1, 1, 1)))
    tx, ty = TUMBLER_AT
    for o in (tum, water):
        o.location = (tx, ty, 0)
    for o in (coffee, stream, water):
        caustic(o, caster=True)
    for o in (server, tum):                    # thin walls: seen by the camera, invisible to light rays,
        o.visible_shadow = False               # so the liquid inside is the lens that makes the caustic
    return [server, coffee, stream, tum, water]


def build_beans():
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1.0)
    for v in bm.verts:
        v.co.x *= 0.0080
        v.co.y *= 0.0052
        v.co.z *= 0.0037
        if v.co.z > -0.0006:
            fall = max(0.0, 1.0 - (v.co.x / 0.0080) ** 2)
            v.co.z -= 0.0013 * math.exp(-(v.co.y / 0.00085) ** 2) * fall
            v.co.y += 0.0004 * math.sin(v.co.x * 520) * fall * (1 if v.co.y > 0 else -1)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('Bean')
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(bean_mat())
    random.seed(11)
    spots = [(-0.088, -0.092, 0.4), (-0.104, -0.070, 2.1), (-0.072, -0.118, 1.2), (-0.132, -0.104, 2.8),
             (-0.040, -0.128, 0.2), (0.020, -0.116, 1.7), (-0.150, -0.060, 0.9), (0.092, -0.104, 2.5),
             (0.118, -0.082, 0.6), (-0.116, -0.140, 1.5), (0.058, -0.138, 2.9), (0.255, -0.020, 1.9),
             (0.238, 0.095, 0.3), (-0.185, -0.018, 2.4)]
    beans = []
    for i, (x, y, a) in enumerate(spots):
        ob = bpy.data.objects.new(f'Bean.{i:02d}', me)
        tilt = random.uniform(-0.18, 0.18)
        ob.location = (x, y, 0.0033)
        ob.rotation_euler = Euler((tilt, random.uniform(-0.15, 0.15), a), 'XYZ')
        if i in (3, 7, 11):                       # a few lie face-down
            ob.rotation_euler = Euler((math.pi + tilt, 0, a), 'XYZ')
            ob.location.z = 0.0030
        bpy.context.scene.collection.objects.link(ob)
        beans.append(ob)
    return beans


# ---------------------------------------------------------------- lights, world, camera

def hdr_world(strength=0.10):
    w = bpy.data.worlds.new('Studio')
    w.use_nodes = True
    nt = w.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputWorld')
    bg = nt.nodes.new('ShaderNodeBackground')
    env = nt.nodes.new('ShaderNodeTexEnvironment')
    env.image = bpy.data.images.load(os.path.join(ASSETS, 'studio.hdr'))
    bg.inputs['Strength'].default_value = strength
    link(nt, env.outputs['Color'], bg.inputs['Color'])
    # what the camera sees: a warm, dark falloff, not the studio
    cam = nt.nodes.new('ShaderNodeBackground')
    cam.inputs['Color'].default_value = (0.010, 0.0075, 0.006, 1)
    cam.inputs['Strength'].default_value = 1.0
    lp = nt.nodes.new('ShaderNodeLightPath')
    mix = nt.nodes.new('ShaderNodeMixShader')
    link(nt, lp.outputs['Is Camera Ray'], mix.inputs['Fac'])
    link(nt, bg.outputs['Background'], mix.inputs[1])
    link(nt, cam.outputs['Background'], mix.inputs[2])
    link(nt, mix.outputs['Shader'], out.inputs['Surface'])
    bpy.context.scene.world = w


def add_light(name, kind, loc, target, energy, color=(1, 1, 1), **kw):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = color
    for k, v in kw.items():
        setattr(ld, k, v)
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    bpy.context.scene.collection.objects.link(ob)
    d = Vector(target) - Vector(loc)
    ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    return ob


def lights():
    key = add_light('Key', os.environ.get('KEYTYPE','SPOT'), (-0.46, 0.34, 0.88), (0.03, 0.0, 0.05), 440, color=(1.0, 0.90, 0.78),
                    shadow_soft_size=0.005, **({'spot_size': math.radians(48), 'spot_blend': 1.0} if os.environ.get('KEYTYPE','SPOT')=='SPOT' else {}))
    key.data.cycles.is_caustics_light = USE_MNEE
    add_light('Fill', 'AREA', (-0.55, -0.85, 0.55), (0.0, 0.0, 0.08), 24, color=(0.86, 0.92, 1.0), size=0.9, size_y=0.5)
    add_light('Rim', 'AREA', (0.85, 0.55, 0.42), (0.0, 0.0, 0.12), 50, color=(1.0, 0.95, 0.88), size=0.12, size_y=0.7)
    add_light('Floor kick', 'AREA', (0.2, -0.5, 0.02), (0.0, 0.0, 0.10), 2.5, color=(1.0, 0.8, 0.6), size=0.4, size_y=0.1)


def camera(kind='hero'):
    cd = bpy.data.cameras.new('Cam')
    cd.sensor_width = 36
    ob = bpy.data.objects.new('Cam', cd)
    bpy.context.scene.collection.objects.link(ob)
    spec = {
        'hero': ((0.70, -1.02, 0.64), (0.075, 0.0, 0.105), 85, 3.6),
        'rim': ((0.17, -0.40, 0.285), (0.040, -0.058, 0.2165), 100, 20),
        'wood': ((0.40, -0.27, 0.115), (0.205, -0.005, 0.0), 85, 8),
    }[kind]
    loc, tgt, lens, fstop = spec
    ob.location = loc
    cd.lens = lens
    d = Vector(tgt) - Vector(loc)
    ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    cd.dof.use_dof = not os.environ.get('NODOF')
    cd.dof.focus_distance = d.length
    cd.dof.aperture_fstop = fstop
    bpy.context.scene.camera = ob
    return ob


def configure_render(samples, res, device='GPU'):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    cy = sc.cycles
    cy.samples = samples
    cy.use_adaptive_sampling = False
    cy.use_denoising = True
    cy.denoiser = 'OPENIMAGEDENOISE'
    cy.denoising_prefilter = 'ACCURATE'
    cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    cy.max_bounces = 14
    cy.transmission_bounces = 14
    cy.transparent_max_bounces = 14
    cy.volume_bounces = 6
    cy.glossy_bounces = 8
    cy.diffuse_bounces = 5
    cy.sample_clamp_indirect = 0
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    cy.volume_step_rate = 0.5
    if os.environ.get('RAW'):
        cy.use_denoising = False
        cy.use_adaptive_sampling = False
        cy.sample_clamp_indirect = 0
    if device == 'GPU':
        try:
            prefs = bpy.context.preferences.addons['cycles'].preferences
            prefs.compute_device_type = 'METAL'
            prefs.get_devices()
            for d in prefs.devices:
                d.use = True
            cy.device = 'GPU'
        except Exception as e:
            print('GPU unavailable, using CPU:', e)
            cy.device = 'CPU'
    else:
        cy.device = 'CPU'
    w, h = res
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.view_settings.view_transform = 'Khronos PBR Neutral'
    for look in ('AgX - Medium High Contrast', 'Medium High Contrast', 'AgX - Punchy', 'Punchy'):
        try:
            sc.view_settings.look = look
            break
        except TypeError:
            continue
    sc.view_settings.exposure = -0.7
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_depth = '16'


def build(shot='hero'):
    clean()
    tabletop()
    build_dripper()
    build_glassware()
    build_beans()
    hdr_world()
    lights()
    camera(shot)


# ---------------------------------------------------------------- real-time export

def bake_maps(size=2048, box=(-1.2, 1.2, -1.2, 1.2)):
    """Bake the walnut's albedo and normal (bump included) into images for the glTF."""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 16
    sc.cycles.device = 'CPU'
    src = bpy.data.objects['Tabletop']
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = src
    src.select_set(True)
    bpy.ops.object.modifier_apply(modifier='Edge')
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.cube_project(cube_size=1.0, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    # a planar top-down map that covers the whole table once
    me = src.data
    uv = me.uv_layers.active
    for loop in me.loops:
        co = me.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = ((co.x - box[0]) / (box[1] - box[0]), (co.y - box[2]) / (box[3] - box[2]))
    wood = src.data.materials[0]
    nt = wood.node_tree
    out = nt.nodes['Material Output']
    bsdf = [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]
    results = {}
    for kind in ('DIFFUSE', 'NORMAL', 'ROUGHNESS'):
        img = bpy.data.images.new(f'walnut_{kind.lower()}', size, size, float_buffer=False)
        if kind != 'DIFFUSE':
            img.colorspace_settings.name = 'Non-Color'
        tex = nt.nodes.new('ShaderNodeTexImage')
        tex.image = img
        nt.nodes.active = tex
        tex.select = True
        kwargs = dict(type=kind, margin=8, use_clear=True)
        if kind == 'DIFFUSE':
            kwargs['pass_filter'] = {'COLOR'}
        bpy.ops.object.bake(**kwargs)
        path = os.path.join(ASSETS, f'walnut-{kind.lower()}.png')
        img.filepath_raw = path
        img.file_format = 'PNG'
        img.save()
        results[kind] = path
        nt.nodes.remove(tex)
    return results


def glb_materials(maps):
    """Swap procedural materials for ones glTF can carry."""
    ob = bpy.data.objects['Tabletop']
    m, nt, out = new_mat('WalnutBaked')
    p = principled(nt, out)
    base = node(nt, 'ShaderNodeTexImage')
    base.image = bpy.data.images.load(maps['DIFFUSE'])
    link(nt, base.outputs['Color'], p.inputs['Base Color'])
    rough = node(nt, 'ShaderNodeTexImage')
    rough.image = bpy.data.images.load(maps['ROUGHNESS'])
    rough.image.colorspace_settings.name = 'Non-Color'
    link(nt, rough.outputs['Color'], p.inputs['Roughness'])
    norm = node(nt, 'ShaderNodeTexImage')
    norm.image = bpy.data.images.load(maps['NORMAL'])
    norm.image.colorspace_settings.name = 'Non-Color'
    nm = node(nt, 'ShaderNodeNormalMap')
    link(nt, norm.outputs['Color'], nm.inputs['Color'])
    link(nt, nm.outputs['Normal'], p.inputs['Normal'])
    ob.data.materials.clear()
    ob.data.materials.append(m)


def export_glb(path):
    maps = bake_maps()
    glb_materials(maps)
    # the table is the stage; real-time scene supplies its own lights and ground
    bpy.ops.object.select_all(action='DESELECT')
    for ob in bpy.data.objects:
        if ob.type in ('MESH', 'CURVE'):
            ob.select_set(True)
    for ob in list(bpy.data.objects):
        if ob.type == 'CURVE':
            bpy.context.view_layer.objects.active = ob
            bpy.ops.object.convert(target='MESH')
    # the glTF model stands on its own base: origin at the table top, so model() sits it on the floor
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True,
                              export_apply=True, export_image_format='JPEG', export_jpeg_quality=88,
                              export_yup=True, export_cameras=False, export_lights=False)
    print('GLB written', path, os.path.getsize(path))


# ---------------------------------------------------------------- main

def main():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    if not argv:
        print(__doc__)
        return
    cmd = argv[0]
    opts = {'--samples': 128, '--res': '1280x720', '--device': 'GPU', '--frames': 72}
    rest = argv[1:]
    pos = []
    i = 0
    while i < len(rest):
        if rest[i] in opts:
            opts[rest[i]] = rest[i + 1]
            i += 2
        else:
            pos.append(rest[i])
            i += 1
    w, h = (int(v) for v in str(opts['--res']).split('x'))
    if cmd == 'render':
        shot, out = pos[0], os.path.abspath(pos[1])
        build(shot)
        configure_render(int(opts['--samples']), (w, h), opts['--device'])
        bpy.context.scene.view_settings.exposure += {'rim': -1.2, 'wood': 0.0}.get(shot, 0.0)
        bpy.context.scene.render.filepath = out
        bpy.ops.render.render(write_still=True)
        print('RENDERED', out)
    elif cmd == 'video':
        frames = int(opts.get('--frames', 72))
        build('hero')
        sc = bpy.context.scene
        cam = sc.camera
        tgt = bpy.data.objects.new('Aim', None)
        tgt.location = (0.075, 0.0, 0.105)
        sc.collection.objects.link(tgt)
        con = cam.constraints.new('TRACK_TO')
        con.target, con.track_axis, con.up_axis = tgt, 'TRACK_NEGATIVE_Z', 'UP_Y'
        cam.data.dof.focus_object = tgt
        configure_render(int(opts['--samples']), (w, h), opts['--device'])
        sc.render.image_settings.color_depth = '8'
        sc.frame_start, sc.frame_end = 1, frames
        sc.render.fps = 24
        r0 = math.hypot(0.70 - 0.075, -1.02)
        a0 = math.atan2(-1.02, 0.70 - 0.075)
        for f in range(1, frames + 1):
            t = (f - 1) / (frames - 1)
            e = t * t * (3 - 2 * t)                      # ease in and out
            ang = a0 + math.radians(-34 + 62 * e)
            rad = r0 * (1.0 - 0.14 * e)
            cam.location = (0.075 + rad * math.cos(ang), rad * math.sin(ang), 0.64 - 0.18 * e)
            cam.keyframe_insert('location', frame=f)
        # One PNG per frame, skipping finished ones: Blender crashed mid-animation
        # when writing the movie directly, so a rerun has to be able to resume.
        out = os.path.abspath(pos[0])
        for f in range(1, frames + 1):
            path = os.path.join(out, 'f%04d.png' % f)
            if os.path.exists(path):
                continue
            sc.frame_set(f)
            sc.render.filepath = path
            bpy.ops.render.render(write_still=True)
        print('RENDERED', out)
    elif cmd == 'encode':
        # encode <frame folder> <out.mp4>
        names = sorted(n for n in os.listdir(pos[0]) if n.endswith('.png'))
        sc = bpy.context.scene
        strip = sc.sequence_editor_create().strips.new_image('f', os.path.join(os.path.abspath(pos[0]), names[0]), 1, 1)
        for n in names[1:]:
            strip.elements.append(n)
        sc.frame_start, sc.frame_end = 1, len(names)
        sc.render.fps = 24
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.view_settings.view_transform = 'Standard'
        sc.render.image_settings.media_type = 'VIDEO'
        sc.render.image_settings.file_format = 'FFMPEG'
        sc.render.ffmpeg.format = 'MPEG4'
        sc.render.ffmpeg.codec = 'H264'
        sc.render.ffmpeg.constant_rate_factor = 'HIGH'
        sc.render.use_file_extension = False
        sc.render.filepath = os.path.abspath(pos[1])
        bpy.ops.render.render(animation=True)
        print('ENCODED', pos[1])
    elif cmd == 'woodtest':
        clean()
        tabletop()
        hdr_world(0.5)
        add_light('Side', 'AREA', (-0.5, -0.3, 0.35), (0, 0, 0), 60, size=0.5, size_y=0.5)
        cd = bpy.data.cameras.new('C')
        cd.lens = float(pos[1]) if len(pos) > 1 else 60
        co = bpy.data.objects.new('C', cd)
        bpy.context.scene.collection.objects.link(co)
        co.location = (0.05, -0.02, 0.45)
        bpy.context.scene.camera = co
        configure_render(int(opts['--samples']), (w, h), opts['--device'])
        bpy.context.scene.render.filepath = os.path.abspath(pos[0])
        bpy.ops.render.render(write_still=True)
    elif cmd == 'save':
        build('hero')
        configure_render(128, (w, h), opts['--device'])
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(pos[0]))
    elif cmd == 'glb':
        build('hero')
        export_glb(os.path.abspath(pos[0]))


main()
