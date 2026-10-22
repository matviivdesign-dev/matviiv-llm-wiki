pomalu — five native Blender views

Open index.html for the gallery. fullhd/ contains native 1920 x 1080 PNGs; 4k/ contains native 3840 x 2160 PNGs. No image is upscaled. The JPG contact sheet is an overview only.

The five scenes use the same bottle, cap, full-wrap label, logo-relief geometry, and artwork from ../pomalu-diagonal-v2/pomalu-diagonal.blend. Packaging meshes and their local transforms are identical across all five scenes; geometry-audit.json records the checks. No new can model is included.

01 upright hero: standing bottle, slightly elevated frontal camera, dark cobalt curved studio sweep.
02 overhead: true overhead view of the lying bottle, long diagonal composition.
03 from heel: strongly shortened perspective toward the neck, heel nearest the camera.
04 from cap: opposite axial viewpoint, cap nearest the camera, reversed diagonal.
05 label macro: close view from a slightly elevated axial angle; the cap is deliberately outside the frame, with the wordmark fully visible.

For the standing pose only, the liquid was rebuilt within the same cavity with a horizontal free surface. Glass/cap/label meshes were not changed. Liquid is static geometry, not a fluid simulation; dimensions and fill are visualization estimates. The source scene's warm floor accents remain art-directed and do not represent validated optical caustics. MNEE is disabled because of the Blender/Metal compiler issue already recorded with the source scene.

All scenes are in scenes/, with packed image textures. Open any .blend and press F12 to render its saved camera. Render output paths are relative. Blender 5.0.1 / Cycles / Metal was used. Full HD: maximum 128 samples. 4K: maximum 192 samples. Adaptive threshold 0.010 with denoising; AgX color management. Source artwork remains a scene adaptation of the historical label HTML, as documented in the v2 source manifest.

Scripts: create_views.py constructs the five camera/pose variants from v2; polish_views.py and upright_studio.py/fix_sweep.py are development steps. The saved .blend files are canonical. render_final.py reproduces final exports and skips existing PNGs unless POMALU_RERENDER=1 is set. qa_images.py produces native-pixel detail crops; audit_scenes.py verifies geometry; gallery.py assembles the gallery; package.py creates archives and the manifest.

The user has not yet approved this series as a product master. Maintaining a shared 3D model prevents per-image shape drift, but does not establish that the underlying reconstruction is dimensionally identical to a manufactured bottle.
