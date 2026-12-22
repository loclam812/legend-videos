---
name: canh-3d
description: Use when a scene of a paper-cut story needs real depth - a building, tower or cave in section, who stood where, a mechanism coming apart, a size comparison with the camera pulling back - or when the user asks for a 3D scene ("cảnh 3D", "cắt lớp", "mặt cắt"), or when editing a story's Three.js module such as hai-dang-giay-en/thap.js.
---

# A 3D scene inside a paper-cut story

The worked example is `hai-dang-giay-en/thap.js` (shot `r3`). Read it before writing a new one and copy its helpers.
Three.js 0.188.0 and its fat lines are vendored in `giay/three/`; do not install it or load it from a CDN.

## When

- Use it when the viewer must understand space or a mechanism. One or two scenes per video.
- Stay flat for dialogue, emotion, close-ups of a face, and the game world of Vô Đối.
- Ask first whether the video still has a use: YouTube cannot replace the file of a published video. Check `kenh/dang/`.

## Wiring

1. The module sits in the story folder, imports `../giay/three/three.module.js`, and exports one draw function.
2. It builds the scene on the first call, not at import: `L` holds the story's layers only once the engine has loaded them.
3. `canh.js` imports it and calls `start` afterwards, with a `catch` that sets `window.failed`, or the recorder waits until it
   times out. Copy the last lines of `hai-dang-giay-en/canh.js`.
4. The scene renders to its own transparent canvas, then `out.drawImage(renderer.domElement, 0, 0)`. Sky and rain go on `out`
   before it, `tag`, `ring` and `stamp` after it. Captions, grain and scene changes stay the engine's.
5. The renderer and `LineMaterial.resolution` take the frame size: 1920x1080 wide, 1080x1920 tall.
6. Every position is a function of the time passed in. No `Date`, `Math.random`, `THREE.Clock` or value kept from the last
   frame. An object released from a hand computes the hand's position at the release time again on every frame.

## Keeping the paper look

- Cut wood, stone and props from the story's own `pl-*` plates (`boards`, `stone`, the lamp). Surfaces painted by code looked
  flat beside the generated plates.
- People are the story's `pg-*` puppets on cards that turn to the camera, with some `emissiveMap` so they do not go dark.
- Ink edges: `EdgesGeometry` drawn as fat lines (`inked`). Plain WebGL lines are one pixel wide.
- `MeshLambertMaterial`, one shadow-casting light, weak lanterns. Strong orange lanterns turned the wood bright orange.
- To move an arm, cut it from the puppet along the drawn seam, erase it from the body and hang it at the shoulder. The cut is in
  pixels of that png, so it must be checked again if the layer is regenerated.

## What went wrong before

- A floor hid the head of a puppet standing on the stairs below it: look at every puppet from every camera position.
- A label placed with `onScreen` ran off the right edge: keep it short and leave room for its whole width.
- Two objects landed on the same spot of the floor.
- Red text on a dark scene could not be read: put a paper card behind a stamp.
- The clue must agree with the flat scenes: the bare screw holes shown earlier had to be bare here too.

## Checking

1. Copy the current `<story>.mp4` and `xuat/kiem.jpg` aside. Mp4 files are not in git, and `quay.js` overwrites both.
2. `node giay/quay.js <story> sheet`, then look at `xuat/kiem.jpg`. It has only three frames per shot, so for a moving scene also
   step `window.renderAt(seconds)` through about 15 moments of the shot; `window.STARTS` gives its start and length.
3. Compare the rows of the other scenes with the old sheet (`ffmpeg ... -lavfi ssim`): they must not change.
4. Record in the background: 5198 frames took 14 minutes. Do not edit the story or `giay/` meanwhile.
5. Compare the stream lengths with `ffprobe`. Claude sees only stills: the user judges the camera's smoothness and the sound.
6. Add the scene to the story's row in `CLAUDE.md`.

There is no shared 3D engine yet. When a second story needs a scene, move the helpers both use into `giay/`, and only those.
