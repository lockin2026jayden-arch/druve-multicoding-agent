# Pour Over: a Blender asset through the agent

A white porcelain V-cone dripper on a glass server, a tumbler of water and coffee beans, on a walnut
table. It tests three things: **subsurface scattering** (porcelain), **bump and normal mapping**
(walnut grain) and **liquid caustics**. Like the Oktav and Ronaldo references it is built **through
the agent**: `brief.txt` is the request, `replies/` holds the section code a model would write,
`index.html` is what the agent assembled, `agent-report.md` is its report.

The documented 3D workflow is the one in the root README: a supplied `.glb` and a studio `.hdr` go in
the brief's Media list, the agent loads them with `model()` and `studio({ hdri })`, and a real-time
page results. Blender is the asset pipeline in front of it.

## What each test looks like

| Test | In the Blender stills (Cycles) | In the real-time model (glb) |
|---|---|---|
| Subsurface scattering | Random-walk SSS, 3.5 mm scale, radius 1.0 / 0.55 / 0.32 under a clear glaze at IOR 1.5, so light bleeds warm through the thin lip | **Not carried.** glTF has no subsurface scattering, so the glaze is a clearcoat with a faint sheen |
| Bump / normal mapping | Procedural walnut: growth rings (wave texture, sawtooth, warped axis), fibres and pores, three chained Bump nodes (0.4, 0.6, 0.4 mm), nine boards cut differently | The same material baked to 2048 px albedo, roughness and **normal** maps |
| Caustics | Photon-traced light map (below) added to the table as emission, with a 1.5x artistic gain | The same map as an additive plane over the table, with a baked shadow map multiplied under it |

## Files

```text
blender/scene.py       the scene: lathe-built ribbed dripper, glass, liquids, beans, walnut, lights, camera
blender/export.py      glb export, walnut bakes, shadow light map, photon-traced caustic map
blender/patch_glb.py   post-export fixes (stdlib only): liquid volume, alpha-film glass
tools/serve-replay.mjs replay provider that answers the agent's section prompts from replies/
assets/                pourover.glb (4.9 MB), studio.hdr, the two light maps, hero/rim/wood stills
```

`assets/caustic-emission.exr` (25 MB) and `assets/walnut-*.png` are intermediates and git-ignored.

## Rebuild

```bash
B=/Applications/Blender.app/Contents/MacOS/Blender
cd examples/pour-over/blender
$B -b -P export.py -- caustics 3000000          # photon trace -> assets/caustic-emission.exr + table-caustic.png
$B -b -P scene.py -- render hero ../assets/hero.png --samples 512 --res 1920x1080
$B -b -P scene.py -- render rim  ../assets/rim.png  --samples 256 --res 1600x900
$B -b -P scene.py -- render wood ../assets/wood.png --samples 512 --res 1600x900
$B -b -P export.py -- glb ../assets/pourover.glb   # also bakes the walnut maps
$B -b -P export.py -- lightmap ../assets 768       # table-shadow.png
```

The orbit in `video/` (72 frames, 24 fps) renders one PNG per frame, so rerunning the first command
resumes after a crash. Its closing frames clip the top of the dripper.

```bash
$B -b -P scene.py -- video /path/to/frames --samples 48 --res 1280x720
$B -b -P scene.py -- encode /path/to/frames ../video/pour-over-0001-0072.mp4
```

Then replay the replies through the agent, as in the other examples:
`REPLAY_DIR=$PWD/replies node tools/serve-replay.mjs` and
`npx @druve/cli dev test index.mjs "$(cat brief.txt)"` with that provider. Serve the folder.
Render GPU jobs one at a time: running the bake and a render together ran Metal out of memory.

## Decisions worth knowing

- **Cycles' own caustics (MNEE) were dropped.** Even in a bare scene (one glass cylinder, one point
  light) the manifold walk found only sparse speckle that a denoiser removes, and 768 samples did not
  converge. `export.py caustics` traces photons instead: Snell's law and Schlick Fresnel through the
  actual water and coffee meshes (Blender's BVH), the coffee's absorption tinting them, the dripper as an
  opaque occluder, 3 million photons per liquid. The map is the ratio to the direct light, so it also works
  in the browser. `MNEE=1` still turns Cycles' version on.
- **Liquids are the lenses.** The thin glass walls are invisible to light rays and the water and coffee
  bodies bend the light; this is what keeps the trace to one refraction in, one out.
- **The glass is a film in the glb.** three.js cannot show a transmissive liquid through a transmissive
  vessel, so `patch_glb.py` turns the server and tumbler into alpha-blended, glossy films and leaves the
  refracting to the liquids.
- **The page lifts the table.** The baked walnut is multiplied by 2.6 in the scene because the baked
  shadow map darkens it and the studio light alone is dim.

## Agent findings from this build

- The replay provider did not answer the intro prompt in earlier examples either (`no reply for
  undefined`); `tools/serve-replay.mjs` here recognises it.
- The quality pass flags "no textures or maps: surfaces will look flat" on scenes whose textures come
  from a supplied glb. That is a false positive.
- A brief that names the site with a colon (`called Pour Over:`) gets the title "Title". A comma works.
- Two scenes each load the 4.9 MB glb (the second reuses the browser cache); the intro waits for both,
  which makes the loading screen about 15 s on this machine.

## Known issues

- The porcelain in the real-time model has no subsurface scattering; only the stills show it.
- The baked shadow and caustic belong to the key light, so they turn with the model when dragged.
- The caustic gain (1.5x in Cycles, a tint in the page) is a visual choice, not a measurement.
- Not tested on a phone, and the 3D scenes are skipped under reduced motion (the stills stay).
