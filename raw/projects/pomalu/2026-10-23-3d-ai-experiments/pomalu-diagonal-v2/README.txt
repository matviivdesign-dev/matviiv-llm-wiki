pomalu — diagonal cobalt studio, version 2

Open pomalu-diagonal.blend in Blender 5.0.1 or newer.
F12 renders the saved camera; Numpad 0 enters camera view.
All image textures are packed into the .blend. No downloaded geometry, external HDRI, or AI image is used as a replacement for the model.

Editable scene: continuous thick glass shell, one liquid volume, full 360-degree paper wrap with displaced logo relief, concentric black cap with 80 individual evenly spaced knurls, studio floor, camera, linked lights and reflection card. Product parts share one rigid parent. Texture artwork is editable in make_label.py.

Reference: assets/composition-reference.png. A high-pass, mirrored tile from a clear floor region supplies small surface texture only; it is not a camera projection of the reference. The bottle silhouette reference and original HTML artwork are recorded in manifest.json. Physical dimensions are visualization estimates, not measured product CAD.

Final scene: pomalu-diagonal.blend is the canonical saved setup. build_scene.py and studio_v2.py describe the initial v2 construction; refine_03.py through refine_09.py plus finalize_lighting.py are chronological development scripts, not idempotent final rebuild commands. To reproduce the delivered image, render the saved .blend with render_scene.py:
POMALU_RES=3840 POMALU_SAMPLES=256 /Applications/Blender.app/Contents/MacOS/Blender -b pomalu-diagonal.blend --python render_scene.py

Blender Cycles / Metal, AgX. MNEE shadow caustics are disabled because this Blender/Metal environment crashed while compiling that kernel. Small editable warm accent lights approximate the transmitted-light pools. This is art-directed illumination, not a validated optical caustic simulation. CPU rendering remains available in Blender if Metal compilation fails.

The intact wordmark is rotated 9 degrees in the working print layout to follow the supplied composition; no individual glyph is distorted.

Scope: a close 3D reconstruction, not a pixel-identical recreation or an approved product master. Reference typography, highlights and liquid appearance cannot be uniquely recovered from a single raster. Label copy has been moved into the visible front area of a full wrap; the working artwork is 940 x 400 rather than the historical 940 x 480 HTML canvas. Original raw sources are unchanged. See manifest.json for the inspection and remaining differences.
