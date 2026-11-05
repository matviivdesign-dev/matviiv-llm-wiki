pomalu — native Blender diagonal product scene

Open pomalu-diagonal.blend in Blender 5.0.1 or newer.
Deliverables:
- pomalu-diagonal.blend: complete editable scene.
- pomalu-diagonal-1920x1080.png: native Full HD Cycles render.
- pomalu-diagonal-3840x2160.png: native 4K Cycles render (not upscaled).
- build_scene.py + final_settings.py: reproducible scene construction.
- scene-inspection.json + manifest.json: structural and visual QA notes.

All render textures are packed into the .blend. No add-ons are required.
The camera, lights, glass, liquid, label, and cap remain editable.
Press numpad 0 for the camera view; F12 renders the scene.

Design:
- Composition and lighting reconstructed from the supplied diagonal reference.
- Glass proportions modeled from the project's approved silhouette reference.
- Axisymmetric glass shell, modeled wall thickness and heavy base.
- One amber liquid volume with a world-horizontal air/liquid interface.
- Complete 360-degree paper wrap; seam on the underside.
- Geist 600 / 700 typography; only the pomalu word has 0.11 mm mesh relief.
- Cap has concentric rings and 80 evenly spaced physical knurls.
- Real scene lights, no photographic backdrop and no AI-generated pixels.

Limitations:
- This is a visual reconstruction from raster references, not a measured bottle CAD model.
- Assumed dimensions: glass body diameter 75 mm, overall height about 300.5 mm.
- The source HTML is retained unchanged in raw/. The working label moves small
  peripheral copy into the front-facing zone to keep it legible in this view.
  It also uses the approved Ready to mix wording. See assets/label-layout.json.
- The static liquid boundary respects gravity. No fluid dynamics simulation was run.
- Two studio lights use selective light linking for glass transmission and cap
  definition; this is art-directed CGI, not a calibrated optical experiment.
- This scene is a new candidate; it is not a user-approved geometry master.

Rebuild (macOS):
  python3 make_label.py
  /Applications/Blender.app/Contents/MacOS/Blender -b --python build_scene.py

Render an existing scene:
  POMALU_RES=3840 POMALU_SAMPLES=192 /Applications/Blender.app/Contents/MacOS/Blender -b pomalu-diagonal.blend --python render_scene.py

Geist is distributed under the included SIL Open Font License.
