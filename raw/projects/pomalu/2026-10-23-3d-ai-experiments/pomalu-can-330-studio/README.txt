POMALU — 330 ml can, native Blender model and Cycles renders

Open pomalu-can-330.blend. All label textures are packed in the file.
Move/rotate CAN ROOT to transform the complete rigid model.
Hide the ARTWORK collection to see the plain aluminum blank.
Or open pomalu-can-330-blank.blend, with the complete artwork already hidden.
Three cameras are included: hero, front, lid detail.

Working visual proportions: 66 mm diameter, 115 mm total height.
These are generic mockup dimensions, not a manufacturer-certified drawing
or a verified internal-volume specification.

Closed shell and lid meshes, formed neck, concave base, rolled seams,
separate pull tab with a real finger hole, bevels, reinforcing lip and rivet.
Label: full 360-degree cylindrical UV sleeve, 60 micron modeled thickness.
Artwork: 8192 x 3400, Geist 600/700, one intact kerned pomalu wordmark.
Copy: FREE SPIRIT APERITIVO / 330 ML / Still / Ready to mix / turn slowly →.
Logo-only relief is actual 0.09 mm displacement of the continuous label mesh;
small print stays flat. The full mask matches the master typography exactly.

hero-3840x2160.png: native 4K Cycles, up to 512 adaptive samples, denoised.
hero-1920x1080.png: downsampled from the native 4K render.
lid-detail and blank: native 1920x1080 Cycles, up to 256 samples.
No AI image generation or AI retouching is used in these deliverables.

Rebuild: run make_label.py using Pillow, then Blender build.py, finalize.py, relief_surface.py and publish.py.
See geometry-audit.json for manifold shell and cylindrical label checks.
