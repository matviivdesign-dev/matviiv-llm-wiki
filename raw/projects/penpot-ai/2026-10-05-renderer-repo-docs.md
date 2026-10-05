# penpot-ai — документація рендера з репозиторію (знімок 2026-10-05)

Дослівні копії з `matviivdesign-dev/penpot-ai` на коміті `9a4fddb` (2026-10-05), англійською як у репо:
1) `plugins/ai-chat-src/render-wasm/README.md`; 2) розділ «Penpot's WebGL renderer (the default)» з
`plugins/ai-chat-src/README.md`; 3) повідомлення комітів цієї сесії. Запис сесії —
`2026-10-05-webgl-default-own-renderer-session.md`.

---

## 1. plugins/ai-chat-src/render-wasm/README.md

# Our build of Penpot's WebGL renderer

Penpot draws the WebGL canvas with `render-wasm`: Rust + Skia compiled to
WebAssembly (`/js/render-wasm.js` + `.wasm`). The workspace here runs our own
build of it: Penpot's source at the tag in `build.sh`, with
`penpot-<tag>.patch` applied. `src/wasm-hook.js` loads it in place of Penpot's
file when it was built from the Penpot that's running, and Penpot's own file
otherwise (after a Penpot update until this is rebuilt, when ours fails to
load, on pages without the engine, or with
`localStorage["ai-chat-renderer"] = "penpot"`).

Penpot (and so the patch, and the built `plugins/ai-chat/render-wasm/`) is
under the MPL 2.0: the patch is the source of every file we changed, against
https://github.com/penpot/penpot at that tag.

## What the patch changes, and why

Measured on an M2 Max, 1728×1000 at 2× (Chromium on the GPU), stock → ours.

- **Tiles render while the view moves.** Penpot only drew what's cached
  during a pan (a low-res stand-in, or nothing, beyond the ring round the
  viewport) and rendered once the view had stood still for 100 ms. Now each
  cache draw of a pan also renders tiles for a few ms, the ones coming into
  view first. Scrolling a text page at 100% zoom, 2000 px/s: frames showing
  the final picture 33–83% → 99–100%, still 60 fps.
- **Shapes go straight onto their tile.** Penpot drew every shape inside a
  clipping board (nearly all of a design), every text and every board
  background on working surfaces the size of four tiles, then drew each such
  surface over the tile and cleared it: per shape, per tile, megapixels of
  blending and clearing and several GPU render passes, whatever the shape's
  size — and an empty drop-shadow surface was drawn over the tile for every
  shape as well. Now only shapes that need it (shadows, blur, text strokes)
  take that route. One zoom step on 1,500 small
  shapes: 10,600 GPU clears and 20,700 draws → 500 and 400; the GPU
  process's work for it 780 ms → 16 ms (with the index-buffer fix in
  `src/webgl.js`), and no more 200–300 ms frames after a zoom.
  A shape with an opacity or a blend mode is drawn into the layer Penpot
  opens for it anyway.
- **No layer for plain text and image fills** (each was an offscreen pass the
  size of the surface).
- **A text's layout is kept.** Penpot built a text's paragraphs and laid them
  out again (shaping, line breaking, decoration boxes) for every tile the
  text touches, every time the tile was rendered. A text with only its fill
  (no strokes, shadows or blur) is now painted from its cached layout, which
  stands until its content, its box or the fonts change (never for a text
  filled with an image). Scrolling a page of text: the renderer's time per
  frame 1.2 → 0.7 ms.
- **The working surfaces are cleared without the shape's clip.** They were
  cleared under it, and a clear rounds the clip's edge its own way: a column
  of pixels a shape drew at the edge of a clipping board stayed on the
  surface and was drawn over the tile with the next shape that used it (a
  text's last pixels over the board's own stroke, for one).
- **The time slice counts the GPU's work.** A progressive render stops after
  32 ms, but only the recording of the drawing was timed; the flush at the
  end of the frame then took several times that. Each tile is flushed as it
  completes.
- **A render after a pan yields too** (it rendered every new tile and the
  ring in one blocking call), and shows the frame as soon as the visible
  tiles are done instead of after the ring.
- **The tile cache holds a viewport.** 64 tiles (a 4096² atlas) are fewer
  than a hi-dpi viewport and its ring, and a full cache dropped every tile
  out of view at once, the ring just rendered included. Now 256 tiles
  (8192², the old size if that can't be had), the ring only as deep as fits,
  eviction farthest-first in small batches, and a cache with no free slot
  evicts instead of stopping the renderer (it was a panic).
- **Tiles kept after a pan are full quality.** "Fast mode" (no antialiasing,
  shadows or blur) applied to any view change; it now applies where the
  pixels are thrown away (while the zoom changes, a shape is dragged, the
  file loads).
- **No ghosts of shapes at the wrong size.** The crops of top-level shapes
  kept for drags are pixels at one zoom; they're dropped when the zoom
  changes, and one from another zoom is never drawn.
- Tiles already cached or empty are skipped before the working surfaces are
  set up for them (~600 clears per render), and Skia's GPU resource budget
  covers the renderer's own surfaces.

Switches for comparing, on the module (`aiWasm.module()` in the console):
`_set_direct_shapes(0|1)`, `_set_text_layout_cache(0|1)` and
`_set_pan_time_slice_ms(0…32)` (0: nothing rendered while the view moves, as
in Penpot's build). Tiles already rendered stay as they are: `_render_sync()`
renders the view again from scratch.

## Building

    render-wasm/build.sh        # → render-wasm/dist/ (not in git)
    node build.mjs              # ships it: plugins/ai-chat/render-wasm/

The first run fetches Rust, Emscripten and Penpot's source into
`~/.cache/penpot-render-wasm` (~3 GB); a build then takes about a minute.
Penpot's patched source stays there (`src/penpot/render-wasm`): edit, build,
try, and `render-wasm/build.sh diff` writes the changes back to the patch.
`build.sh profiling` builds with function names kept, for CPU profiles.

After a Penpot update: set the new tag in `build.sh`, re-apply the patch to
that tag's source (fix what no longer applies), build, and run
`test/renderer.mjs`. Until then the engine uses Penpot's own renderer.

---

## 2. plugins/ai-chat-src/README.md — розділ про WebGL-рендерер

## Penpot's WebGL renderer (the default)

Penpot 2.18 has two renderers for the canvas: an SVG per shape (the browser
draws it) and render-wasm ("WebGL rendering", beta): Rust + Skia compiled to
WebAssembly, drawing one WebGL `<canvas>` on the GPU, the way Figma does.
With its render switch (a default flag) each person picks one in the main
menu (Preferences → "Disable / Enable WebGL rendering (beta)"), kept in
their profile (`renderer`);
without a pick Penpot uses SVG. Here **WebGL is the default**:
`src/renderer-default.js` picks it for whoever never picked, before Penpot
first reads the profile (a pick is never overridden; the menu switches back).

The renderer that runs is **our own build of it** (`render-wasm/`: Penpot's
source with our patch; what it changes and how to rebuild it is in
`render-wasm/README.md`): tiles render while the view moves (a scroll,
zoomed in, shows the finished page instead of a blurry stand-in), shapes are
drawn straight onto their tile (one zoom step on 1,500 small shapes kept the
GPU busy for 780 ms; now 16 ms), the tile cache holds a hi-dpi viewport.
Penpot's own file is the fallback (another Penpot version, ours failing to
load, `localStorage["ai-chat-renderer"] = "penpot"`). `test/renderer.mjs`
checks all of it.

`src/webgl.js` sits between Penpot and the renderer: nginx serves
`src/wasm-hook.js` at `/js/render-wasm.js` (Penpot's import of it), which
loads the module (ours from `/plugins/ai-chat/render-wasm/`, or Penpot's
with `&real=1`, `nginx/ai-chat-*.conf`) and hands the engine the instance
before Penpot gets it. Penpot looks each of the module's functions up at
every call, so wrapping them there is enough:

- **The canvas on the whole page**, under the floating panels, as the SVG
  canvas runs under them (the design shows in the cards' gaps and corners,
  between the left panel's two cards…): the canvas covers the window (CSS)
  while Penpot's viewport stays the space between the panels; the view
  Penpot sets (`_set_view`) is shifted by where that space sits. Penpot's
  colour picker reads the canvas relative to its viewport, so those reads
  are shifted back (`drawImage` from the canvas), and its frozen frame on
  page switches covers the window too.
- **Smooth zoom** (`src/smooth-zoom.js`): the in-between views are drawn from
  the renderer's tile cache (`_render_from_cache`, as on every step of
  Penpot's own pinch); its end of the view change and full-quality render
  (`_set_view_end`, `_render`) wait until the glide lands. The controls SVG
  on top (selection, board names) gets the same CSS transform as on the SVG
  canvas.
- **Rulers** (`src/webgl-rulers.js`): Penpot's own are drawn into the canvas
  with an opaque band and a rounded frame round the canvas; they're off, and
  ours (a 2D canvas over the viewport) look like the SVG canvas's restyled
  ones: numbers straight on the canvas, ink against the page colour, a halo,
  the selection in the accent colour. They're drawn from the view the canvas
  shows, so they move with a glide.
- **Board previews** (`renderShape`, `_render_shape_pixels`): Slides
  previews, the presenter and the chat's look at a board are drawn by the
  renderer on the GPU from the page as it is (~20ms for a preview, a
  full-screen JPEG ~40ms) instead of Penpot's exporter (~2.5s each, from
  the saved file); the exporter stays the fallback. (Penpot makes no board
  thumbnails on the WebGL canvas: Slides' "quick thumbnails" are an SVG
  canvas thing.)
- **Index buffers get a fresh store before an update.** Skia updates the
  index buffers of rounded rectangles, ellipses and paths in place; Chrome
  on a Mac then waits for the GPU to finish everything queued before it can
  read them back (5–15 ms of the GPU process per update, no frame presented
  meanwhile). `bufferData(size)` first, and nothing waits.
- The "WebGL rendering" label the renderer draws in the corner is a flag:
  `disable-render-wasm-info` (docker-compose).

Tests run on both canvases: `WASM=1 GPU=1` (Penpot's `&wasm=true`) or not.
`GPU=1` runs Chromium's new headless on the Mac's GPU (Metal): the default
headless draws WebGL in software (SwiftShader) and makes it look 10–20×
slower than it is. The test account keeps `renderer: svg` (other sessions'
tests use it), so WebGL runs go through the URL switch. A second frontend
for trying a build next to the live one: `../../scripts/frontend-wasm.sh`
(http://127.0.0.1:9021; a second bridge for it:
`AI_CHAT_BRIDGE_PORT=9022 AI_CHAT_ORIGINS=http://127.0.0.1:9021 …`).

Measured (1,153 shapes, the Mac's GPU, our UI on both, main-thread task
time per interaction, SVG → WebGL): idle 5s 389 → 160 ms, pan 564 → 349,
pinch 1214 → 564, drag 937 → 763, 12 clicks 704 → 584, 4 key zooms
356 → 278. Our parts on top of bare WebGL Penpot: idle +70 ms, pan ≈ 0,
pinch ≈ 0, drag +60. The renderer's full-quality render after a zoom to a
new scale can take one ~200ms frame on a file like this (its text drawn
anew at that size), with or without the glide: `globalThis.aiWasmTrace = []`
logs every call to the renderer's view and render functions with its time.


---

## 3. Повідомлення комітів

### 0e7bf74

```
Smooth zoom: no grey frame round the canvas when zooming in

Bogdan: "zooming in, the background jumps as if the canvas shrinks;
zooming out is fine". A zoom-in glide starts from Penpot's new view shown
smaller than its box, and right behind the canvas was Penpot's light
--color-canvas (workspace-content): a grey frame that shrank away over
~0.2s (up to ~390k grey px a frame). Zooming out scales the canvas up, so
nothing showed. Behind the canvas is now the canvas colour as well.

test/smooth-zoom.mjs: painted frames (CDP screencast) of a + press and a
wheel notch are searched for that colour inside the canvas; fails before,
passes after (15 checks).


```

### 94301d9

```
WebGL renderer as the default: margins, rulers, smooth zoom, GPU previews

Bogdan: "then implement the fast renderer fully, and improve it".

- Penpot imports /js/render-wasm.js?version=…: nginx serves src/wasm-hook.js
  there, which loads the real module (&real=1) and hands its instance to
  src/webgl.js before Penpot gets it. Penpot looks each of the module's
  functions up at every call, so they're wrapped on the instance.
- The design under the cards' gaps and corners, as on the SVG canvas: the
  WebGL canvas is 24px wider than Penpot's viewport on each side and the
  view Penpot sets is shifted to match; the colour picker's reads (relative
  to the viewport) are shifted back, as is Penpot's frozen frame on page
  switches.
- Rulers: Penpot's own (drawn into the canvas with an opaque band and a
  rounded frame round the canvas) are off; src/webgl-rulers.js draws ours,
  Figma-like as on the SVG canvas, from the view the canvas shows (they
  move with a glide). The engine's ruler default and tool bar offsets read
  them.
- Smooth zoom on the WebGL canvas: in-between views drawn from the
  renderer's tile cache (as during Penpot's own pinch); its end of the view
  change and full render wait for the glide to land, then its own render
  loop does the full render (a second loop of ours made frames of 200ms+).
  The controls SVG gets the same CSS transform as on the SVG canvas.
- Board previews (Slides, presenter, the chat's look at a board) rendered by
  the renderer on the GPU (_render_shape_pixels): 8 Slides previews in
  ~0.35s instead of ~2.5s each through the exporter; presenter as JPEG.
- src/renderer-default.js: whoever never picked a renderer gets WebGL,
  before Penpot first reads the profile; a pick (Preferences menu) is kept.
- docker-compose: disable-render-wasm-info on the frontend (no "WebGL
  rendering" label); scripts/frontend-wasm.sh the same.

Tests: lib RULERS on both canvases (rulersShown); rulers.mjs, smooth-zoom.mjs
(painted frames, 11 checks), canvas-under.mjs (gaps + colour picker),
slides-quick.mjs and slides-speed.mjs check the WebGL paths; new
renderer-default.mjs (5 checks, profile requests answered by the test).
WebGL run on 127.0.0.1:9021 (GPU=1): 42/43, SVG run: 42/43 (both:
sidebar-long-names, fixed on main by 5a). Measured (1,153 shapes, GPU,
our UI): SVG -> WebGL idle 389 -> 160 ms, pan 564 -> 349, pinch 1214 -> 564,
drag 937 -> 763, clicks 704 -> 584.


```

### 6f50401

```
WebGL: drop a buffer Penpot's renderer code leaves taken; minimap by our rulers

- Penpot 2.18.1's WebGL path can throw between allocating the renderer's
  shared byte buffer and the call that takes it (seen: dragging a board
  right after shapes were removed — render-wasm's set-object, then its
  guides effect allocates): the next allocation is a critical error and the
  workspace stops ("Bytes already allocated"), bare Penpot too. None of its
  uses of the buffer spans two tasks, so the first call into the renderer
  in each task drops whatever is still taken (_free_bytes only empties it).
  Repro (8 rounds of remove/create/drag): bare Penpot panics in round 2,
  with this none; 5a's test/drag-through.mjs on WebGL: 16/16 (crashed).
- minimap.js: the ruler offset also counts our rulers on the WebGL canvas.


```

### 9f9c861

```
WebGL: drop the buffer Penpot leaves taken only when it would fail

The first guard (drop at each task's first call) broke drawing, and so did
a name clash: a Set called `ours` inside wrap() shadowed the render-loop
flag, so _render always answered "more to come" and drew nothing. The
leftover in Penpot's drag case is allocated and followed by the next
allocation in the same task, so a task boundary can't tell. What can: an
_alloc_bytes with no call from Penpot into the renderer since the last one
finds that one still taken (nothing else takes it), and would fail
("Bytes already allocated", the workspace stops): it's dropped first. Our
own calls (view, renders, previews) don't count; a preview drops a leftover
before it (its image comes back through the same buffer).

Repro (remove/create/drag x8): bare Penpot panics in round 2, now none.
drag-through 16/16, smooth-zoom 11/11, canvas-under 10/10 on WebGL.


```

### c2f7fe0

```
WebGL canvas on the whole page, under the floating panels

Bogdan: "the canvas should be full width, not in the centre" — on Penpot's
WebGL renderer the canvas was a rounded, framed box between the panels
(Penpot's frame, off since 94301d9) and the design stopped at the cards.
Now, as the SVG canvas runs under the panels, the WebGL canvas covers the
window (position: fixed) while Penpot's viewport stays the space between
them; the view is shifted by where that space sits (measured whenever
Penpot sizes the canvas: a panel resized or hidden, the window resized),
and so are the colour picker's reads and Penpot's frozen frame on page
switches. Replaces the 24px margin.

canvas-under.mjs: the design shows between the left panel's two cards
(full page) and stays where Penpot has it with the left panel hidden and
shown again; 13/13 on WebGL. Broad WebGL set on 127.0.0.1:9021: all pass.


```

### c51b8a2

```
WebGL: get the renderer even where the browser cached Penpot's own file

Bogdan still saw Penpot's frame and a clipped canvas on WebGL after the
deploy: his browser had loaded render-wasm.js before wasm-hook.js stood in
for it, and Penpot sends /js/*.js with Cache-Control max-age=604800, so it
never asked for that URL again and none of webgl.js ran (only the flag-
driven label went, config.js isn't cached). Tests start with an empty
cache, so they couldn't see it.

The engine now asks for that URL once past the cache (fetch cache:
"reload"), which puts our wrapper in the cache for Penpot's import; Penpot
imports the renderer after reading the profile, so the same load usually
gets it; if not (WebGL canvas up, renderer not ours), the page reloads once
per session. (A setter on Object.prototype to catch the module as
Emscripten fills it was tried: Penpot's SES lockdown strips it.)

Simulated on 127.0.0.1:9021 (old file served with the week-long cache,
then the wrapper): before, not hooked; after one reload, hooked in 0.7s
with no extra reload; the next load too.


```

### 101ed96

```
WebGL: our own build of Penpot's renderer

Zoomed in, a scroll showed blurry or missing tiles that filled in afterwards,
a zoom left 200-300 ms frames behind, and now and then a board showed as a
ghost at the wrong size or not at all. All of it was in Penpot's renderer
(render-wasm: Rust + Skia in WebAssembly), so the workspace now runs our
build of it: Penpot 2.18.1's source with render-wasm/penpot-2.18.1.patch.

- Tiles render while the view moves (Penpot only rendered once the view had
  stood still for 100 ms): scrolling text at 100%, the frames showing the
  final picture went from 33-83% to 99-100%.
- Shapes are drawn straight onto their tile. Every shape in a clipping
  board, every text and board background went through working surfaces the
  size of four tiles, each drawn over the tile and cleared again, and an
  empty drop-shadow surface was drawn for every shape too. One zoom step on
  1,500 small shapes: 20,000 GPU render passes -> 550, the GPU process busy
  for 780 ms -> 16 ms.
- The tile cache holds a hi-dpi viewport and its ring (256 tiles, was 64),
  evicts farthest-first and never stops the renderer when full.
- The render time slice counts the GPU's work (flush per tile); a render
  after a pan yields; the frame shows once the visible tiles are done.
- Tiles kept after a pan are full quality; crops of shapes kept for drags
  are dropped when the zoom changes (the ghost).

src/wasm-hook.js loads it when it was built from the Penpot that runs, and
Penpot's own file otherwise (another version, ours failing to load, or
localStorage "ai-chat-renderer" = "penpot"). render-wasm/build.sh rebuilds
it (toolchain and source in ~/.cache/penpot-render-wasm).

src/webgl.js: the renderer's index buffers get a fresh store before each
update. Skia updates them in place; Chrome on a Mac then waited for the GPU
to finish everything queued (5-15 ms of the GPU process per update, no
frame presented meanwhile) whenever rounded rectangles, ellipses or paths
were drawn.

Renders compared with Penpot's build on a page of every shape x effect x
container, 61 views: the same (channel differences of 1-4). test/renderer.mjs
checks the build runs, the render passes, a scroll zoomed in and both
fallbacks.


```

### 9a4fddb

```
Renderer: a text's layout kept, layered shapes drawn straight, no stray column at a clip's edge

Three more changes to our build of Penpot's renderer
(render-wasm/penpot-2.18.1.patch):

- A text's layout is kept. Penpot built a text's paragraphs and laid them
  out again (shaping, line breaking, decoration boxes) for every tile the
  text touches, every time that tile was rendered. A text with only its
  fill is painted from its cached layout until its content, its box or the
  fonts change (never when it's filled with an image). Scrolling a page of
  text, the renderer's time per frame: 1.2 -> 0.7 ms.
- A shape with an opacity or a blend mode is drawn straight into the layer
  Penpot opens for it, like the plain ones (it still went through the
  working surfaces).
- The working surfaces are cleared without the shape's clip. Cleared under
  it, a column of pixels at the edge of a clipping board survived (a clear
  rounds the clip's edge its own way) and was drawn over the tile with the
  next shape that used the surface: a text's last pixels over the board's
  own stroke, in Penpot's build too.

Compared with every shape going through the working surfaces and every text
laid out anew, on a page of each shape x effect x container (71 views): no
visible difference. 250 random text edits (words, size, box, font, colour,
alignment, place, undo): what Penpot shows equals a render from scratch
each time; test/renderer.mjs checks five such edits.


```

