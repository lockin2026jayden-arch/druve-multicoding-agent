"""Post-export fixes to the glb that Blender's exporter cannot express. Standard library only.

  python3 patch_glb.py ../assets/pourover.glb

- liquids get KHR_materials_volume, so three.js tints light by path length
- the thin glass walls become alpha-blended: three.js cannot show a transmissive liquid through a
  transmissive vessel, so the vessel is a clear, glossy film and the liquid does the refracting
"""
import json, struct, sys

VOLUMES = {'CoffeeLiquidGL': {'thicknessFactor': 0.06, 'attenuationDistance': 0.035, 'attenuationColor': [0.52, 0.2, 0.05]},
           'WaterLiquidGL': {'thicknessFactor': 0.06, 'attenuationDistance': 3.0, 'attenuationColor': [0.93, 0.985, 0.97]}}
FILMS = {'ServerGlass': 0.13, 'TumblerGlass': 0.12}


def patch(path):
    data = open(path, 'rb').read()
    jlen, _ = struct.unpack_from('<II', data, 12)
    js = json.loads(data[20:20 + jlen])
    rest = data[20 + jlen:]
    used = set(js.get('extensionsUsed', []))
    for m in js.get('materials', []):
        name = m.get('name')
        if name in VOLUMES:
            m.setdefault('extensions', {})['KHR_materials_volume'] = VOLUMES[name]
            used.add('KHR_materials_volume')
        if name in FILMS:
            m.get('extensions', {}).pop('KHR_materials_transmission', None)
            base = m['pbrMetallicRoughness']['baseColorFactor']
            m['pbrMetallicRoughness']['baseColorFactor'] = [base[0], base[1], base[2], FILMS[name]]
            m['alphaMode'] = 'BLEND'
            m['doubleSided'] = True
            m.setdefault('extras', {})['film'] = True
    js['extensionsUsed'] = sorted(used)
    blob = json.dumps(js, separators=(',', ':')).encode()
    blob += b' ' * ((4 - len(blob) % 4) % 4)
    out = bytearray(data[:12]) + struct.pack('<II', len(blob), 0x4E4F534A) + blob + rest
    struct.pack_into('<I', out, 8, len(out))
    open(path, 'wb').write(out)


if __name__ == '__main__':
    patch(sys.argv[1])
