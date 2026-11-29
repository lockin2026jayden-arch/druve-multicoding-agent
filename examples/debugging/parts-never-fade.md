# Faded 3D parts stayed fully visible

## Symptom

On the watch page's movement shot, the case, crown and bracelet were meant to fade to ghosts
(opacity 0.05) so the movement stood alone. A bright knurled crown stayed fully visible beside
the heading. Expected: a faint ghost or nothing.

## Reproduce

A debug copy of the built page exposed `scene` and `camera` on `window`. Scrolling to progress
0.76 reproduced it every time. The debug copy was deleted afterwards and never shipped.

## Hypotheses

| Hypothesis | Would be killed by |
|---|---|
| The fade code never reaches those materials | reading each material's opacity at that frame |
| A different object (not the crown) is at that spot | projecting every mesh to the screen and listing those near the spot |
| The material is faded but still drawn opaque | opacity at 0 with the part still visible |

## Probes

1. Listing every material's opacity at progress 0.76 showed all faded materials at 0.05 with
   `transparent: true`, which killed the first hypothesis.
2. Projecting every mesh's bounding-sphere centre to the screen found three cylinders (the crown
   and its parts) at the bright spot, which killed the second.
3. Setting fade to opacity 0 left the crown still visible; hiding those meshes removed it. That
   confirmed the third.

## Mechanism (research, three.js r187 `build/three.module.js`)

| Line | What it shows |
|---|---|
| 7350 | `opaque: material.transparent === false && material.blending === NormalBlending && ...` is decided when the shader program is built. |
| 6715 | An opaque program gets `#define OPAQUE`. |
| 459 | `opaque_fragment`: `#ifdef OPAQUE diffuseColor.a = 1.0;`, so alpha is forced to 1 whatever the opacity. |
| 18277–18382 | Whether to rebuild the program checks lights, instancing, env map, fog, morphs and so on, but not `transparent`. Only a `material.version` bump (`needsUpdate = true`) forces a rebuild. |
| 7972 | The render list does read `transparent` every frame, so the part moved to the transparent list and blended, while its shader still wrote alpha 1. |

So flipping `transparent` on after the first render leaves a shader that ignores opacity. The
other parts only looked faded because they were dark. The crown reflected a softbox 8 times the
base brightness, so it stayed obvious.

## Fix

- **On the page:** create every fadeable material with `transparent: true` from the start.
  Setting `material.needsUpdate = true` after flipping it would also work, at the cost of a shader
  recompile mid-scroll.
- **In the agent:**
  - The 3D rule now states the trap.
  - The scene kit creates every material transparent and exposes `fade(materials, amount)`, so
    generated code cannot hit it.

## Guard

- The kit's `finish.*` materials are all transparent, and `fade()` restores each material's own
  base opacity. Both are covered by the scene-kit test in `test/build.test.mjs`.
- Lesson for the loop: "it looks faded" is not evidence. Read the value, then check what the
  shader does with it.
