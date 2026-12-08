"""Real-time export: one glb, plus the table's baked shadow and caustic maps.

  Blender -b -P export.py -- glb       ../assets/pourover.glb
  Blender -b -P export.py -- lightmap  ../assets            (writes table-shadow.png, table-caustic.png)

glTF cannot carry subsurface scattering, caustics or procedural nodes, so this script bakes what it can
(walnut albedo, roughness and normal; the table's light) and rewrites what it cannot (porcelain becomes
a clearcoat glaze, liquids become transmissive with a volume extension patched into the file).
"""
import os, sys, json, struct

HERE = os.path.dirname(os.path.abspath(__file__))
_src = open(os.path.join(HERE, 'scene.py')).read().rsplit('\nmain()', 1)[0]
_ns = {'__name__': 'scene', '__file__': os.path.join(HERE, 'scene.py')}
exec(compile(_src, 'scene.py', 'exec'), _ns)
globals().update({k: v for k, v in _ns.items() if not k.startswith('__')})

BOX = (-0.65, 0.65, -0.325, 0.325)   # the slab as the maps see it: x, y extents in metres


def build_slab_scene():
    clean()
    tabletop(count=4, length=1.3, stagger=0.0)
    build_dripper()
    build_glassware()
    build_beans()
    hdr_world()
    lights()


def gltf_materials():
    """Replace node-built materials with ones the exporter reads."""
    pm, nt, out = new_mat('PorcelainGlaze')
    p = principled(nt, out)
    setin(p, base=(0.93, 0.92, 0.885, 1), rough=0.17, ior=1.5, coat=1.0, coat_rough=0.03, spec=0.5)
    sheen = socket(p, 'Sheen Weight', 'Sheen')
    sheen.default_value = 0.25                  # stand-in for the warm bleed that subsurface scattering gives
    for name in ('Dripper', 'Ear'):
        ob = bpy.data.objects[name]
        ob.data.materials.clear()
        ob.data.materials.append(pm)
    for name, mat_name, tint, ior in (('Coffee', 'CoffeeLiquid', (0.30, 0.13, 0.05), 1.34),
                                      ('Stream', 'CoffeeLiquid', (0.30, 0.13, 0.05), 1.34),
                                      ('Water', 'WaterLiquid', (0.97, 0.995, 0.985), 1.333)):
        m = bpy.data.materials.get(mat_name + 'GL')
        if m is None:
            m, nt2, out2 = new_mat(mat_name + 'GL')
            q = principled(nt2, out2)
            setin(q, base=(*tint, 1), rough=0.0, ior=ior, trans=1.0, spec=0.5)
        ob = bpy.data.objects[name]
        ob.data.materials.clear()
        ob.data.materials.append(m)
    bm_, nt3, out3 = new_mat('BeanGL')
    b = principled(nt3, out3)
    setin(b, base=(0.055, 0.024, 0.011, 1), rough=0.38, coat=0.2, coat_rough=0.25)
    for ob in bpy.data.objects:
        if ob.name.startswith('Bean.'):
            ob.data.materials.clear()
            ob.data.materials.append(bm_)
            break


def make_glb(path):
    _ns['DETAIL'] = 0.5
    build_slab_scene()
    maps = bake_maps(2048, BOX)
    gltf_materials()
    glb_materials(maps)
    bpy.ops.object.select_all(action='DESELECT')
    for ob in list(bpy.data.objects):
        if ob.type == 'CURVE':
            bpy.context.view_layer.objects.active = ob
            ob.select_set(True)
            bpy.ops.object.convert(target='MESH')
            ob.select_set(False)
    for ob in bpy.data.objects:
        ob.select_set(ob.type == 'MESH')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True,
                              export_image_format='JPEG', export_jpeg_quality=86, export_yup=True,
                              export_cameras=False, export_lights=False)
    sys.path.insert(0, HERE)
    import patch_glb
    patch_glb.patch(path)
    print('GLB', path, os.path.getsize(path))


def topdown(res, samples, out_exr, empty):
    sc = bpy.context.scene
    for ob in bpy.data.objects:
        if empty and ob.name != 'Tabletop' and ob.type in ('MESH', 'CURVE'):
            ob.hide_render = True
    white, nt, out = new_mat('LightProbe')
    p = principled(nt, out)
    setin(p, base=(0.8, 0.8, 0.8, 1), rough=1.0, spec=0.0)
    tt = bpy.data.objects['Tabletop']
    tt.data.materials.clear()
    tt.data.materials.append(white)
    cd = bpy.data.cameras.new('Top')
    cd.type = 'ORTHO'
    cd.ortho_scale = BOX[1] - BOX[0]
    co = bpy.data.objects.new('Top', cd)
    co.location = (0, 0, 1.5)
    bpy.context.scene.collection.objects.link(co)
    sc.camera = co
    configure_render(samples, res, 'GPU')
    sc.cycles.samples = samples
    sc.render.image_settings.file_format = 'OPEN_EXR'
    sc.render.image_settings.color_depth = '32'
    sc.render.filepath = out_exr
    bpy.ops.render.render(write_still=True)


def read_exr(path, w, h):
    import numpy as np
    img = bpy.data.images.load(path)
    px = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)
    return px[:, :, :3] @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def write_png(path, arr):
    import numpy as np
    h, w = arr.shape
    img = bpy.data.images.new(os.path.basename(path), w, h, alpha=False)
    img.colorspace_settings.name = 'Non-Color'
    rgba = np.dstack([arr, arr, arr, np.ones_like(arr)]).astype(np.float32)
    img.pixels = rgba.flatten().tolist()
    img.filepath_raw = path
    img.file_format = 'PNG'
    img.save()


def make_lightmaps(folder, samples=1536):
    import numpy as np
    w, h = 2048, 1024
    tmp = os.path.join(folder, '_lit.exr')
    tmp0 = os.path.join(folder, '_empty.exr')
    build_slab_scene()
    topdown((w, h), samples, tmp, empty=False)
    build_slab_scene()
    topdown((w, h), 192, tmp0, empty=True)
    lit, base = read_exr(tmp, w, h), read_exr(tmp0, w, h)
    ratio = lit / np.maximum(base, 1e-4)
    shadow = np.clip(ratio, 0.0, 1.0)
    write_png(os.path.join(folder, 'table-shadow.png'), shadow)
    os.remove(tmp)
    os.remove(tmp0)
    print('LIGHTMAPS', folder, 'peak caustic ratio', float(ratio.max()))


# ------------------------------------------------------------ photon-traced caustics

def key_only_radiance(res, samples):
    """Top-down radiance of a white 0.8 diffuse floor lit by the key light alone: the 'direct light' the caustic adds to."""
    for ob in bpy.data.objects:
        if ob.type == 'LIGHT' and ob.name != 'Key':
            ob.hide_render = True
    for n in bpy.context.scene.world.node_tree.nodes:
        if n.type == 'BACKGROUND':
            n.inputs['Strength'].default_value = 0.0
    out = os.path.join(ASSETS, '_bkey.exr')
    topdown(res, samples, out, empty=True)
    w, h = res
    b = read_exr(out, w, h)
    os.remove(out)
    return b


def casters():
    """Triangles of the liquids (refractive) and the dripper (opaque) in world space, with a tag per triangle."""
    import mathutils
    dg = bpy.context.evaluated_depsgraph_get()
    verts, tris, tags = [], [], []
    kinds = {'Water': ('liquid', 1.333, (0.93, 0.985, 0.97), 1.2), 'Coffee': ('liquid', 1.34, (0.52, 0.20, 0.05), 140.0),
             'Dripper': ('opaque', 1.0, None, 0.0), 'Ear': ('opaque', 1.0, None, 0.0)}
    info = []
    for name, (kind, ior, color, dens) in kinds.items():
        ob = bpy.data.objects[name].evaluated_get(dg)
        me = ob.to_mesh()
        bm = bmesh.new()
        bm.from_mesh(me)
        bm.transform(ob.matrix_world)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        base = len(verts)
        verts += [v.co.copy() for v in bm.verts]
        for f in bm.faces:
            tris.append(tuple(base + v.index for v in f.verts))
            tags.append(len(info))
        info.append((kind, ior, color, dens))
        bm.free()
        ob.to_mesh_clear()
    return mathutils.bvhtree.BVHTree.FromPolygons(verts, tris), tags, info


def trace_photons(bvh, tags, info, light, aim, radius, n, seed, hist):
    import random, math
    from mathutils import Vector
    rnd = random.Random(seed)
    L = Vector(light)
    axis = (Vector(aim) - L).normalized()
    u = axis.cross(Vector((0, 0, 1))).normalized()
    v = axis.cross(u).normalized()
    cos_in = abs(axis.z)
    x0, x1, y0, y1 = BOX
    W, H = hist.shape[1], hist.shape[0]
    for _ in range(n):
        r = radius * math.sqrt(rnd.random())
        a = rnd.random() * 6.2831853
        target = Vector(aim) + u * (r * math.cos(a)) + v * (r * math.sin(a))
        d = (target - L).normalized()
        o = L
        T = [1.0, 1.0, 1.0]
        inside = None
        alive = True
        for _b in range(10):
            hit = bvh.ray_cast(o, d)
            if hit[0] is None:
                break
            loc, nrm, idx, dist = hit
            if inside is not None:
                kind, ior, color, dens = info[inside]
                if color is not None:
                    for c in range(3):
                        T[c] *= math.exp(-(1.0 - color[c]) * dens * dist)
            k = tags[idx]
            kind, ior, color, dens = info[k]
            if kind == 'opaque':
                alive = False
                break
            entering = d.dot(nrm) < 0
            nf = nrm if entering else -nrm
            n1, n2 = (1.0, ior) if entering else (ior, 1.0)
            cosi = -d.dot(nf)
            f0 = ((n1 - n2) / (n1 + n2)) ** 2
            F = f0 + (1 - f0) * (1 - cosi) ** 5
            eta = n1 / n2
            disc = 1.0 - eta * eta * (1.0 - cosi * cosi)
            nd = d * eta + nf * (eta * cosi - math.sqrt(disc)) if disc > 0 else None
            if nd is None:
                d = d.reflect(nf)                      # total internal reflection: stay in the medium
                o = loc + d * 1e-6
                continue
            for c in range(3):
                T[c] *= (1.0 - F)
            d = nd.normalized()
            o = loc + d * 1e-6
            inside = k if entering else None
        if not alive or inside is not None or d.z >= -1e-4:
            continue
        t = -o.z / d.z
        px, py = o.x + d.x * t, o.y + d.y * t
        if not (x0 <= px < x1 and y0 <= py < y1):
            continue
        ix = int((px - x0) / (x1 - x0) * W)
        iy = int((py - y0) / (y1 - y0) * H)
        hist[iy, ix] += T
    area = math.pi * radius * radius
    return area / (n * ((x1 - x0) / W) * ((y1 - y0) / H) * cos_in)    # ratio to the direct light on the table


def blur(a, sigma):
    import numpy as np
    r = int(sigma * 3)
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    k /= k.sum()
    for ax in (0, 1):
        a = np.apply_along_axis(lambda m: np.convolve(m, k, mode='same'), ax, a)
    return a


def make_caustics(photons=1500000):
    import numpy as np
    W, H = 2048, 1024
    build_slab_scene()
    key = bpy.data.objects['Key']
    bkey = key_only_radiance((512, 256), 96)
    bkey = np.kron(bkey, np.ones((4, 4), dtype=np.float32))
    bkey = blur(bkey, 6.0) / 0.8                       # E_direct / pi, per unit albedo
    bvh, tags, info = casters()
    light = tuple(key.location)
    hist = np.zeros((H, W, 3), dtype=np.float64)
    wo, co = bpy.data.objects['Water'], bpy.data.objects['Coffee']
    tx, ty = TUMBLER_AT
    scale = {}
    scale['water'] = trace_photons(bvh, tags, info, light, (tx, ty, 0.035), 0.040, photons, 1, hist)
    h2 = np.zeros_like(hist)
    scale['coffee'] = trace_photons(bvh, tags, info, light, (0.0, 0.0, 0.075), 0.072, photons, 2, h2)
    ratio = hist * scale['water'] + h2 * scale['coffee']
    ratio = np.stack([blur(ratio[:, :, c], 1.4) for c in range(3)], axis=2)
    emit = ratio * bkey[:, :, None]
    # float EXR for Cycles: image row 0 is the bottom (+y small) in Blender, matching the histogram's y axis
    img = bpy.data.images.new('caustic', W, H, alpha=False, float_buffer=True)
    img.colorspace_settings.name = 'Non-Color'
    rgba = np.concatenate([emit, np.ones((H, W, 1))], axis=2).astype(np.float32)
    img.pixels = rgba.flatten().tolist()
    img.filepath_raw = os.path.join(ASSETS, 'caustic-emission.exr')
    img.file_format = 'OPEN_EXR'
    img.save()
    lum = ratio @ np.array([0.2126, 0.7152, 0.0722])
    print('CAUSTICS peak ratio', float(lum.max()), 'p99.9', float(np.percentile(lum, 99.9)), 'water scale', scale['water'])
    # the page's version: caustic ratio as an RGB PNG at a quarter scale
    png = bpy.data.images.new('table-caustic.png', W, H, alpha=False)
    png.colorspace_settings.name = 'Non-Color'
    rg = np.clip(ratio / 6.0, 0, 1)
    png.pixels = np.concatenate([rg, np.ones((H, W, 1))], axis=2).astype(np.float32).flatten().tolist()
    png.filepath_raw = os.path.join(ASSETS, 'table-caustic.png')
    png.file_format = 'PNG'
    png.save()


def go():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    if argv[:1] == ['glb']:
        make_glb(os.path.abspath(argv[1]))
    elif argv[:1] == ['caustics']:
        make_caustics(int(argv[1]) if len(argv) > 1 else 1500000)
    elif argv[:1] == ['lightmap']:
        make_lightmaps(os.path.abspath(argv[1]), int(argv[2]) if len(argv) > 2 else 1536)


go()
