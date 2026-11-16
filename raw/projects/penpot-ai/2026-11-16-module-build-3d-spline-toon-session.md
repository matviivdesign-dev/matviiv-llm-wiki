# 2026-11-16 — module.build 3D: Spline's toon look read from a Remix and ported

Context: Bogdan said «я купив spline», then «чи можеш ти пробувати». I remixed the community scene "Interactive
Workspace" into his account (file `46438381-2ce2-4b61-a961-f924a35282a2`, my scratch copy; I hid its `ui` group, the
"Sound up!" start screen, to see the scene) and read every material in its editor panels.

## What Spline's look is made of (read values)

- Scene: background 363636 under a lavender plane (A0A7FF, a Color layer under Lighting 60 %); ambient light D3D3D3
  0.75; one directional light E4CAB5 0.40 from (0.30, 0.53, 0.79), almost the camera's own direction; soft shadows;
  no effects, fog, sky or ambient shadows. Camera orthographic, zoom 0.35, rotation (−26.25, 19.67, 9.42).
- Each thing's material, top to bottom: Outline (Normal, black, width 0.8, threshold 1.12), Outline (Overlay, black,
  width 2, threshold 0.4), **Toon** (Position: Lights, a gradient ramp, noise 0.05, shadow 0 %), Lighting 60 % (Phong),
  Color #484848. So the colour comes from the toon ramp picked by the light; the black overlaid outline turns into a
  deep shade of each thing's own colour (blue on lavender, magenta on pink, dark green on mint).
- Ramps (stop colour at light %): keys 000000 41 / 6262FF 47.9 / AAAAFF 62.3 / F1C2E1 86.5; keyboard base 000000 41 /
  6262FF 47.9 / 5D5DFB 71.4 / DF8DBE 75.3; monitor back 000000 27.3 / AAAAFF 47.7 / 6262FF 47.9 / E5AEDA 83.6; mat
  000000 41 / 4A9DE5 47.9 / 6C74FA 71.4 / 7F85ED 75.3; vase 000000 41 / 6262FF 47.9 / 7BC29C 71.4 / A3CFB8 75.3; jug
  000000 41 / 4A4AFF 47.9 / A2A2FA 71.4 / D3D3FE 75.3; screen 000000 4.7 / 4A9DE5 37.7 / 6C74FA 66.7 / 222223 88.4;
  flowers 000000 41 / 6262FF 51.8 / 9EB2FB 81.9 / E2B2A1 100. The lamp's and the mug body's materials were not read
  (their rows were missed); their ramps in the rebuild are guesses.

## What was built (module.build-next, worktree ~/module.build-next-3d, branch feat/3d-spline-look, commit 533cb23f, local)

- Layer type `toon`: stops `[{ at, color }]`; over the light, the colour is picked by how bright a white surface would
  be at that point (ambient, sky, sun and shadows count). Without stops: two bands, color2 and color.
- An outline with a blend other than normal mixes its ink with the shape's colour (the lit end of its toon, else its
  material colour); every outline layer is drawn, the widest first (Spline's thin black inside a wide coloured line).
- Layer panel: Toon in the list, its stops editable (at %, colour, add, remove). The agent's scene language and the
  "illustrated ink" style describe toon, the overlay outline and light made for the ramps (ambient 1.9, sun 1.25).
- Checks: unit tests 182/182 in workspace, model tests, i18n test; e2e pen3d-material-layers 8/8 on my stand
  (all layer kinds compile and draw). Not pushed, not deployed.

## Side-by-side (raw/assets/2026-11-16-3d-spline-toon-pair.png)

Top: Spline's public page, bottom: my hand rebuild with Spline's values. The look matches in kind: pastel faces from
the same ramps, monitor front pink, top lighter, side violet; dark lines with coloured edges. Still different: my
shapes are primitives (Spline's are modelled: smoother monitor, real keys with letters, a cat), Spline's toon has a
fine grain (noise 0.05) and big soft shadows on the plane; its lines also run along inner creases (edge detection),
ours only round each shape; no camera roll in ours.
