# module.build canvas audit evidence 2026-11-05

Source: Bogdan's request and Codex local source inspection, isolated tests and Chromium probes.
Request verbatim: «досліди глибино архітекстуру та баши канвасу module build найди всі моливі баги і що можн фіксанути та покращити».

## Scope and ownership

Audited committed revision d51d3a220766d0b30f0b7ec3fdd1b32d12026c7e, from /Users/bogdanmatviiv/module.build-next-release,
branch fix/canvas-hover-layers-reveal. Local origin/main pointed to the same revision at inspection.
No fetch or live-production checks were performed. This is not a claim about the current deployed revision.
The older /Users/bogdanmatviiv/module.build-next was at 3fd64d7, 76 commits behind local origin/main,
with unrelated modifications. The old module.build/Penpot checkout was not edited.
The release checkout already contained an uncommitted Canvas.tsx hover/path/clipping patch and untracked e2e scripts.
Its initial diff was 57 insertions / 16 deletions, including pathHas and clipping ancestry in underPoint.
These WIP changes were excluded from the audited committed snapshot and not modified.

Isolated detached worktree: /tmp/module-build-canvas-audit-2026-11-05.
Tests and fixture files below were added only there; production implementation files were not edited.
Dependencies were reused via symlinks to release node_modules (root and app/server nested packages).
Workspace package symlinks resolve to release packages; relevant committed schema/model/canvas code was unchanged
there, while Canvas.tsx under test was explicitly imported from the isolated checkout.
Final verification used Node 22.22.3. Initial unit exploration used Node 25.7.0 and was repeated under Node 22.
Renderer restored with SHA-256 validation: Penpot 2.18.3, build 384c7430c3fe, patch 5c0a078ad4db,
Rust 1.91.0 / emsdk 4.0.6, built 2026-11-03T17:17:32Z. No Rust source rebuild was performed.

## Evidence classification

AUDIT-01..06,12,13: eight executable helper/adapter probes with controlled renderer/network doubles.
AUDIT-07..11: actual React Canvas + pinned WASM in isolated Chromium/SwiftShader, mocked API, synthetic document.
AUDIT-07 injects pointercancel into a real browser drag; it does not reproduce hardware interruption.
AUDIT-11 holds native Image.onload delivery, switches page, then releases measurement; it is a forced race.
AUDIT-02-native confirms a real owned WebGL texture remains cached with identical renderer after page switch.
384 MiB in AUDIT-02 and AUDIT-03 is modeled RGBA from six 4096-square requested copies, not measured GPU/RSS.
AUDIT-05 demonstrates stale callback invocation after scene replacement; a corrupted real thumbnail was not shown.
AUDIT-09 concerns editor layer locking, not server authorization or read-only file access.
AUDIT-14 was a REJECTED hypothesis: clearing pathData DID clear native geometry. Do not report it as a bug.

Results: existing focused suites 55 tests, new helper probes 8 tests, model/application/schema/editor suites 567 tests.
Total 630 tests in 73 files passed across two final invocations. No fullstack, real PostgreSQL, real-device GPU,
Safari/Firefox, multi-user drawing, long-running memory soak, full unit suite or production verification in this audit.
Architecture check: 379 modules / 1437 local edges / 0 exact exceptions / 45 features; PASS.
Architecture graph validity does not establish runtime lifecycle or resource-budget correctness.

## Architecture findings

Document/Yjs and History -> application EditSession -> Editor -> Canvas observer/rAF -> scene projection ->
Renderer TypeScript ABI adapter -> pinned Rust/Skia/WASM -> WebGL2.
Canvas owns SVG overlays and JS hit testing separately from native drawing. It also owns async image insertion,
font completion, layout feedback, clipboard, drag state and text editing (4298 lines at audited revision).
Editor is 1707 lines, driver is 1422 lines at this revision. The global renderers registry exposes current renderer,
shape lookup, flush waiters, asset waiters and media scope. Off-page rendering has a separate engine and queue.
Images flow through assets.ts (six resource slots, one native decode lane) and image-residency.ts;
interactive residency, shown previews and original exports have different completion and eviction semantics.
Current image-plan display budget is 128 MiB; refresh retains off-plan textures up to 256 MiB.
The executable architecture contract and its documentation still claim 64 MiB; the check passes nevertheless.
The local placement pipeline also allows four bitmap conversions and concurrent measurements outside assets.ts.
These are code findings, not a measured photo-import peak-memory claim.

## Browser specifications consulted

https://www.w3.org/TR/pointerevents3/ — pointer cancellation terminates a stream and implicitly releases capture.
https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices — estimate conservative VRAM
budgets and delete owned GPU objects explicitly. Neither source establishes this application's runtime bugs.

## Final browser output

```json
{
  "results": [
    {
      "id": "AUDIT-07",
      "case": "pointercancel does not cancel drag",
      "originalX": 100,
      "actualX": 180
    },
    {
      "id": "AUDIT-08",
      "case": "clipped-out region selects invisible child",
      "selected": [
        "0b276c1e-af64-4cdd-bb71-b5255bcc2cb0"
      ],
      "child": "0b276c1e-af64-4cdd-bb71-b5255bcc2cb0"
    },
    {
      "id": "AUDIT-09",
      "case": "deep-select enters locked ancestor then arrow moves child",
      "selected": [
        "4abdcb1c-db82-4c95-bef7-4710a311f5cb"
      ],
      "child": "4abdcb1c-db82-4c95-bef7-4710a311f5cb",
      "x": 121
    },
    {
      "id": "AUDIT-10",
      "case": "empty region of triangular path bounding box selects triangle",
      "selected": [
        "25be7630-d133-48d2-9d51-1e29fe12cf85"
      ],
      "triangle": "25be7630-d133-48d2-9d51-1e29fe12cf85"
    },
    {
      "id": "AUDIT-14",
      "case": "cleared path retains old native geometry",
      "before": "M100,100L200,100L100,200Z",
      "model": null,
      "renderer": ""
    },
    {
      "id": "AUDIT-11",
      "case": "drop finishes on old page after navigation",
      "active": "aae67308-dc27-4851-90cc-50aa2c3dcd7b",
      "oldPage": "22072d5f-adf0-4af8-9194-9f959b65a893",
      "oldPageChildren": [
        "3ebe5a61-dc43-4b0e-81e0-3b81c9d94209"
      ],
      "activeChildren": [],
      "selected": [
        "3ebe5a61-dc43-4b0e-81e0-3b81c9d94209"
      ]
    },
    {
      "id": "AUDIT-02-native",
      "before": 266240,
      "after": 266240,
      "cached": true,
      "sameRenderer": true
    },
    {
      "id": "PERF-HIT",
      "count": 1000,
      "depth": 0,
      "samples": [
        0.20000000298023224,
        0,
        0.10000000149011612,
        0.10000000149011612,
        0,
        0.09999999403953552,
        0.10000000149011612,
        0,
        0.10000000149011612,
        0,
        0,
        0.10000000149011612,
        0,
        0.10000000149011612,
        0,
        0.19999999552965164,
        0,
        0,
        0.10000000149011612,
        0.10000000149011612
      ],
      "mean": 0.06500000022351742,
      "max": 0.20000000298023224
    },
    {
      "id": "PERF-HIT",
      "count": 5000,
      "depth": 0,
      "samples": [
        0.20000000298023224,
        0.20000000298023224,
        0.29999999701976776,
        0.20000000298023224,
        0.19999999552965164,
        0.30000000447034836,
        0.19999999552965164,
        0.20000000298023224,
        0.19999999552965164,
        0.10000000149011612,
        0.30000000447034836,
        0.09999999403953552,
        0.30000000447034836,
        0.10000000149011612,
        0.19999999552965164,
        0.20000000298023224,
        0.19999999552965164,
        0.20000000298023224,
        0.10000000149011612,
        0.19999999552965164
      ],
      "mean": 0.2,
      "max": 0.30000000447034836
    },
    {
      "id": "PERF-HIT",
      "count": 5000,
      "depth": 100,
      "samples": [
        6,
        6.100000001490116,
        5.600000001490116,
        6.299999997019768,
        6,
        5.800000004470348,
        5.799999997019768,
        5.700000002980232,
        5.600000001490116,
        5.5999999940395355,
        6.100000001490116,
        5.800000004470348,
        5.799999997019768,
        5.899999998509884,
        5.800000004470348,
        5.799999997019768,
        6.200000002980232,
        5.799999997019768,
        5.700000002980232,
        5.699999995529652
      ],
      "mean": 5.855000000074506,
      "max": 6.299999997019768
    }
  ],
  "errors": []
}
```

## Performance scope

PERF-HIT runs 20 timed synthetic pointermove dispatches after two warmups, over empty canvas area, with no
selection, using the actual Canvas handler. It includes synchronous JS event handling, not complete frame time,
GPU work, paints, layout thrash under real interaction, input latency, production FPS or p95/p99 guarantees.
1000 flat: mean 0.065 ms; 5000 flat: mean 0.200 ms; 5000 under 100 groups: mean 5.855 ms (max 6.300 ms).
The browser JSON has exact samples. Ancestor walking in hiddenDeep/underPoint explains depth sensitivity;
this supports caching effective visibility/locks and broad-phase geometry, not replacing the whole renderer.

## Verification commands and final summaries

```sh
NODE22='/Users/bogdanmatviiv/Library/Application Support/Herd/config/nvm/versions/node/v22.22.3/bin/node'
"$NODE22" node_modules/vitest/vitest.mjs run packages/canvas/src packages/app/src/workspace/canvas-audit-assets.test.ts packages/app/src/workspace/canvas-audit-residency.test.ts packages/app/src/workspace/canvas-audit-offpage.test.ts packages/app/src/workspace/image-residency.test.ts packages/app/src/workspace/image-plan.test.ts packages/app/src/workspace/assets.test.ts packages/app/src/workspace/settle-shown.test.ts packages/app/src/workspace/export.test.ts packages/app/src/workspace/document-versions.test.ts --reporter=verbose
"$NODE22" node_modules/vitest/vitest.mjs run packages/model packages/application packages/schema packages/app/src/workspace/full.test.ts packages/app/src/workspace/undo-limit.test.ts
"$NODE22" scripts/architecture.ts check
"$NODE22" packages/e2e/canvas-audit.mjs
```

### final-tests

```text

 RUN  v5.0.3 /private/tmp/module-build-canvas-audit-2026-11-05

 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-EXPORT serializes original pins and restores display even after render throws 3ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-EXPORT rejects superseded pages and never runs a stale export callback 52ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-EXPORT previously failed original cannot silently export and disposed lifetime skips restoration 1ms
 ✓ packages/app/src/workspace/assets.test.ts > a picture the server failed on for a while (502) is fetched again the next time it is wanted 17ms
 ✓ packages/app/src/workspace/assets.test.ts > a picture refused (404) is asked again 2 s and 10 s later, then not for 10 s, then again (2026-11-05) 2ms
 ✓ packages/app/src/workspace/assets.test.ts > a picture refused once, then given (a file's picture before the server's document names it), comes in that load 1ms
 ✓ packages/app/src/workspace/assets.test.ts > a picture on its way is not fetched again by a second load (a flush meanwhile) 1ms
 ✓ packages/app/src/workspace/assets.test.ts > ASSET-LIFETIME batches share queued requests and six slots (overlap=true) 1ms
 ✓ packages/app/src/workspace/assets.test.ts > ASSET-LIFETIME batches share queued requests and six slots (overlap=false) 1ms
 ✓ packages/app/src/workspace/assets.test.ts > ASSET-LIFETIME a disposed renderer closes a late bitmap without uploading it 52ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-EXPORT pins originals through every async frame before a queued view update 52ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-SWAP a zoom swaps each image in place, never clears; zooming out loads nothing; off-plan stays 1ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-SWAP off-plan copies go, the biggest first, only past twice the budget 1ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-RETRY a picture not in is asked for again by itself, less often each time, until it is (2026-11-05) 4ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-RETRY a page closed meanwhile asks for nothing 1ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-PREVIEW a photo with nothing here yet comes first as its small copy, then sharper in its place (2026-11-05) 1ms
 ✓ packages/app/src/workspace/image-residency.test.ts > IMAGE-SHOWN a slide drawn at its scale takes its pictures as big as that needs, the small copy when no bigger, keeping the page's 1ms
 ✓ packages/app/src/workspace/assets.test.ts > ASSET-LIFETIME late font consumers await completion and disposed relays do nothing 53ms
 ✓ packages/app/src/workspace/assets.test.ts > ASSET-LIFETIME scope changes retry a denied resource and page reset cancels queued work 53ms
stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view
AUDIT-01: 512px remains; 0 retries after 10 minutes plus explicit same-view update

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-02 disposing page owners retains textures untracked by the next page budget
AUDIT-02: six page owners retain 384 MiB of modeled raster copies; no removal

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-03 sequential shown thumbnails exceed retained budget without eviction
AUDIT-03: shown() retains 384 MiB, above 256 MiB retention cap; no removal

stdout | packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-04 shown returns a successful picture callback despite all images failing
AUDIT-04: missing media accepted as successful thumbnail

 ✓ packages/app/src/workspace/assets.test.ts > PERF-RASTER native decode admission is serial across overlapping image loads 42ms
 ✓ packages/app/src/workspace/assets.test.ts > PERF-RASTER page replacement waits for an unabortable native decode before starting another 53ms
 ✓ packages/app/src/workspace/assets.test.ts > PERF-RASTER visible images get the first slot without dropping offscreen images 1ms
 ✓ packages/app/src/workspace/assets.test.ts > a copy wanted no bigger than 512 px comes from the server's small one; a bigger, the original; both may be asked at once 2ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view 6ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-02 disposing page owners retains textures untracked by the next page budget 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-03 sequential shown thumbnails exceed retained budget without eviction 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-04 shown returns a successful picture callback despite all images failing 1ms
 ✓ packages/app/src/workspace/canvas-audit-residency.test.ts > AUDIT-05 shown invokes old callback after page scene changes during load 52ms
 ✓ packages/app/src/workspace/document-versions.test.ts > PERF-REACT hidden edits skip active-page/pages subscribers; moves and deletes notify old/new owners 5ms
 ✓ packages/app/src/workspace/document-versions.test.ts > PERF-REACT unsubscribe cancels pending notification; resubscribe observes detached edits 1ms
 ✓ packages/app/src/workspace/settle-shown.test.ts > a change to a layout writes what is drawn first; an undo takes back the change alone 7ms
 ✓ packages/app/src/workspace/settle-shown.test.ts > a change outside any layout writes nothing it did not ask for 1ms
 ✓ packages/canvas/src/path.test.ts > path data > Penpot's own M/L/C/Z strings 2ms
 ✓ packages/canvas/src/path.test.ts > path data > relative commands, H/V, implicit linetos, S/Q/T become lines and cubics 1ms
 ✓ packages/canvas/src/path.test.ts > path data > a repeated S or T without its letter mirrors the curve just before it 1ms
 ✓ packages/canvas/src/path.test.ts > path data > an arc becomes cubics that end where the arc ends 1ms
 ✓ packages/canvas/src/path.test.ts > path data > an arc's flags are one digit each, even when nothing separates them (minified SVG) 0ms
 ✓ packages/canvas/src/path.test.ts > path data > bytes: 28 per segment, kind first, then the six floats 0ms
 ✓ packages/canvas/src/path.test.ts > path data > round trip through the string form 0ms
 ✓ packages/canvas/src/path.test.ts > mapPath > moves and scales every point, control points included 0ms
 ✓ packages/canvas/src/path.test.ts > the engine's bytes come back as the same segments, and a path's box takes a curve's extremes 1ms
 ✓ packages/app/src/workspace/export.test.ts > a Display P3 file's SVG has its colours as sRGB's (SVG's readers know sRGB only) 4ms
 ✓ packages/app/src/workspace/image-plan.test.ts > IMAGE-LOD plans screen pixels, excludes remote images and respects raster budget 2ms
 ✓ packages/app/src/workspace/image-plan.test.ts > IMAGE-LOD shared media uses largest visible demand and cover-fit preserves source pixel density 0ms
 ✓ packages/app/src/workspace/image-plan.test.ts > IMAGE-LOD rotated tall pictures intersecting the viewport retain sufficient detail 0ms
 ✓ packages/app/src/workspace/image-plan.test.ts > IMAGE-LOD a brand book on a Retina screen: the slide on screen gets its whole photo, the copies near it give way first 0ms
 ✓ packages/canvas/src/fallback-fonts.test.ts > fallback fonts (Penpot's table) > plain Latin needs none 1ms
 ✓ packages/canvas/src/fallback-fonts.test.ts > fallback fonts (Penpot's table) > emoji take the colour emoji font 1ms
 ✓ packages/canvas/src/fallback-fonts.test.ts > fallback fonts (Penpot's table) > scripts take their Noto families, each family once 0ms
 ✓ packages/canvas/src/fallback-fonts.test.ts > fallback fonts (Penpot's table) > symbols outside the BMP are found by their surrogates 0ms
stdout | packages/canvas/src/canvas-audit-loop.test.ts > AUDIT-06 a native render exception strands all present and future render waiters
AUDIT-06: promise pending, no queued frame, later redraw returns same stranded promise

 ✓ packages/canvas/src/canvas-audit-loop.test.ts > AUDIT-06 a native render exception strands all present and future render waiters 2ms
 ✓ packages/canvas/src/icc.test.ts > tagDisplayP3 > PNG: an iCCP chunk right after IHDR, an sRGB chunk gone 1ms
 ✓ packages/canvas/src/icc.test.ts > tagDisplayP3 > JPEG: one APP2 ICC_PROFILE after APP0, an old one gone, the rest kept 0ms
 ✓ packages/canvas/src/icc.test.ts > tagDisplayP3 > WebP: a lossless file becomes VP8X (ICC, alpha, its size) + ICCP + VP8L 0ms
 ✓ packages/canvas/src/render-during-view.test.ts > a render while the view moves waits for viewEnd, then goes with the tiles' sync 1ms
 ✓ packages/canvas/src/buffer-guard.test.ts > a buffer left taken by a throw before its call is freed by the next alloc, not an engine error 1ms
 ✓ packages/canvas/src/buffer-guard.test.ts > a buffer its call has read is not freed again 0ms
 ✓ packages/canvas/src/fresh-index-stores.test.ts > an index buffer updated from its start gets a fresh store of its size first; its size is asked once 1ms
 ✓ packages/canvas/src/fresh-index-stores.test.ts > other buffers and updates further in are left as they are 0ms
 ✓ packages/app/src/workspace/canvas-audit-offpage.test.ts > AUDIT-13 off-page export reports success even when its original images fail 6ms
 ✓ packages/app/src/workspace/canvas-audit-assets.test.ts > AUDIT-12 a limited quality map does not constrain other fills of the same shape 17ms
 ✓ packages/canvas/src/svg.test.ts > the shape's svg becomes an inner svg with the box, stretched, inside a page-sized wrapper 1ms
 ✓ packages/canvas/src/svg.test.ts > markup without an svg root is left alone 0ms

 Test Files  17 passed (17)
      Tests  63 passed (63)
   Start at  04:18:06
   Duration  1.85s (transform 46%, import 30%, tests 22%, worker 2%)

    Isolate  17 workers spawned · ~66ms startup each (spawn + environment, per file)
             at least ~497ms faster with isolate: false — reuses workers across files instead of one per file


```
### model-tests

```text

 RUN  v5.0.3 /private/tmp/module-build-canvas-audit-2026-11-05


 Test Files  56 passed (56)
      Tests  567 passed (567)
   Start at  04:20:08
   Duration  5.00s (tests 35%, import 34%, transform 28%, worker 2%)

    Isolate  56 workers spawned · ~70ms startup each (spawn + environment, per file)
             at least ~1.90s faster with isolate: false — reuses workers across files instead of one per file

```
### architecture

```text
Architecture OK: 379 modules, 1437 local edges, 0 exact exceptions, 45 feature(s).

```

## Source fingerprints

Audited committed source contents (SHA-256), to distinguish later WIP changes:

```text
406975d24eab808b6664a1e9186aee01d53b4848688d8bec27fba1898efb64e2  packages/app/src/workspace/Canvas.tsx
18091266b5c30134d413277f5c78bcd51d95b7997eb301b919f268cba702dea6  packages/app/src/workspace/editor.ts
47e4bfd454f90bc57b291efe80c9bb03d863cc8aa8c710adb8e163b98c963f64  packages/app/src/workspace/assets.ts
b5ddac6c8347229c8af5123aad8de0ffa5a534f7b7f437132a813c4c91b061d5  packages/app/src/workspace/image-residency.ts
4e80c48ab8d93262711d2d322588e9bbb1f5e77687829a73f508659ee118e5a8  packages/app/src/workspace/image-plan.ts
695430d17d42d468a9ed2522685eb09432a20de155610cc937743d015104a128  packages/app/src/workspace/offpage.ts
181377cb09fafcab0289f0640e6336350dad4764a90735d0414aeffd2969adb3  packages/canvas/src/driver.ts
4042a7fa21320b35c1719f4b8a95f1b24a953105c0ad5de7f221a6b6ee03daac  packages/app/src/workspace/SlidesTab.tsx
f6c5c920b728b30232f17911227b22ab9194ae487eca612448b8d7ae6e114820  architecture/features/single-server-resources.ts
```

## Reproducible probe sources

Copy these added files into the same revision; do not treat assertions of bad behavior as acceptance tests for a fix.

### packages/app/src/workspace/canvas-audit-residency.test.ts

```typescript
import {afterEach, expect, test, vi} from 'vitest';
import type {Renderer, Shape} from '@module-build/canvas';
const f=vi.hoisted(()=>({loadImages:vi.fn(),loadFonts:vi.fn(),signal:{aborted:false}}));
vi.mock('./assets.ts',()=>({loadImages:f.loadImages,loadFonts:f.loadFonts,assetLifetime:()=>f.signal}));
import {createImageResidency} from './image-residency.ts';
const view={x:0,y:0,width:1024,height:1024,zoom:1,dpr:4};
const photo=(id:string,x=0)=>({id,type:'rect',x1:x,y1:0,x2:x+1024,y2:1024,fills:[{kind:'image',id:`img-${id}`,width:8192,height:8192}]}) as Shape;
function fixture(){
 const cached=new Map<string,number>();
 const r={disposed:false,maxImageSide:16384,renderUntilFull:async()=>{},setImageExport:vi.fn(),setImageDisplay:vi.fn(),clearImageCache:vi.fn(()=>cached.clear()),isImageCached:(id:string)=>cached.has(id),removeImage:vi.fn((id:string)=>cached.delete(id))} as unknown as Renderer;
 f.loadFonts.mockResolvedValue({failed:0});
 f.loadImages.mockImplementation(async(_r:Renderer,ss:Shape[],_draw:unknown,_scope:unknown,_view:unknown,quality?:Map<string,number>)=>{
  const ids=ss.flatMap(s=>(s.fills??[]).flatMap(f=>f.kind==='image'?[f.id]:[]));
  for(const id of ids)cached.set(id,quality?.get(id)??8192);
  return {wanted:ids.length,loaded:ids.length,failed:0,stored:ids};
 });
 return {r,cached,owner:createImageResidency(r,undefined,()=>{})};
}
afterEach(()=>{vi.resetAllMocks();vi.useRealTimers();f.signal.aborted=false;});
test('AUDIT-01 preview success plus high-resolution failure suppresses all future retries at same view',async()=>{
 vi.useFakeTimers();const {r,cached,owner}=fixture();
 f.loadImages.mockImplementationOnce(async()=>{cached.set('img-a',512);return {wanted:1,loaded:1,failed:0,stored:['img-a']};});
 f.loadImages.mockImplementationOnce(async()=>({wanted:1,loaded:0,failed:1,stored:[]}));
 await owner.update([photo('a')],view);
 expect(cached.get('img-a')).toBe(512);expect(f.loadImages).toHaveBeenCalledTimes(2);
 await vi.advanceTimersByTimeAsync(600_000);
 await owner.update([photo('a')],view);
 expect(f.loadImages).toHaveBeenCalledTimes(2);expect(r.isImageCached('img-a')).toBe(true);
 console.log('AUDIT-01: 512px remains; 0 retries after 10 minutes plus explicit same-view update');owner.dispose();
});
test('AUDIT-02 disposing page owners retains textures untracked by the next page budget',async()=>{
 const {r,cached,owner}=fixture();let current=owner;
 for(let i=0;i<6;i++){
  await current.update([photo(String(i))],view);current.dispose();
  current=createImageResidency(r,undefined,()=>{});
 }
 const bytes=[...cached.values()].reduce((n,e)=>n+e*e*4,0);
 expect(bytes).toBe(384*1024*1024);expect(r.removeImage).not.toHaveBeenCalled();
 console.log('AUDIT-02: six page owners retain 384 MiB of modeled raster copies; no removal');current.dispose();
});
test('AUDIT-03 sequential shown thumbnails exceed retained budget without eviction',async()=>{
 const {r,cached,owner}=fixture();const ss=Array.from({length:6},(_,i)=>photo(String(i),i*4000));
 await owner.update(ss,{...view,x:100_000});
 for(const s of ss)await owner.shown(s.id,4,()=>null);
 const bytes=[...cached.values()].reduce((n,e)=>n+e*e*4,0);
 expect(bytes).toBe(384*1024*1024);expect(r.removeImage).not.toHaveBeenCalled();
 console.log('AUDIT-03: shown() retains 384 MiB, above 256 MiB retention cap; no removal');owner.dispose();
});
test('AUDIT-04 shown returns a successful picture callback despite all images failing',async()=>{
 const {owner}=fixture();await owner.update([photo('a')],{...view,x:100_000});
 f.loadImages.mockResolvedValue({wanted:1,loaded:0,failed:1,stored:[]});
 const render=vi.fn(()=> 'incomplete-picture');
 expect(await owner.shown('a',1,render)).toBe('incomplete-picture');expect(render).toHaveBeenCalledOnce();
 console.log('AUDIT-04: missing media accepted as successful thumbnail');owner.dispose();
});
test('AUDIT-05 shown invokes old callback after page scene changes during load',async()=>{
 const {owner}=fixture();await owner.update([photo('a')],{...view,x:100_000});
 let release!:()=>void;
 f.loadImages.mockImplementationOnce(async()=>{await new Promise<void>(r=>release=r);return {wanted:1,loaded:0,failed:1,stored:[]};});
 const render=vi.fn(()=> 'old-id');const showing=owner.shown('a',1,render);
 await vi.waitFor(()=>expect(release).toBeTypeOf('function'));
 const update=owner.update([],view,true);release();
 expect(await showing).toBe('old-id');await update;expect(render).toHaveBeenCalledOnce();owner.dispose();
});

```

### packages/canvas/src/canvas-audit-loop.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
import {Renderer,type WasmModule} from './driver.ts';
afterEach(()=>vi.unstubAllGlobals());
test('AUDIT-06 a native render exception strands all present and future render waiters',async()=>{
 const frames:FrameRequestCallback[]=[];
 vi.stubGlobal('requestAnimationFrame',(f:FrameRequestCallback)=>frames.push(f));
 const r=new Renderer({_render:()=>{throw new Error('native failure');}} as unknown as WasmModule,{} as HTMLCanvasElement,{} as WebGL2RenderingContext,0);
 const first=r.renderUntilFull();let settled=false;void first.then(()=>settled=true,()=>settled=true);
 expect(()=>frames.shift()!(0)).toThrow('native failure');await Promise.resolve();
 expect(settled).toBe(false);expect(r.renderUntilFull()).toBe(first);expect(frames).toHaveLength(0);
 console.log('AUDIT-06: promise pending, no queued frame, later redraw returns same stranded promise');
});

```

### packages/app/src/workspace/canvas-audit-assets.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
import type {Renderer,Shape} from '@module-build/canvas';
import {loadImages} from './assets.ts';
afterEach(()=>vi.unstubAllGlobals());
test('AUDIT-12 a limited quality map does not constrain other fills of the same shape',async()=>{
 const requested:string[]=[],uploads:{id:string,w:number}[]=[];const cached=new Set<string>();
 vi.stubGlobal('fetch',async(url:string)=>{requested.push(url);return new Response('bitmap',{headers:{'content-type':'image/png'}});});
 vi.stubGlobal('createImageBitmap',async(_blob:unknown,opts?:ImageBitmapOptions)=>({width:opts?.resizeWidth??4096,height:opts?.resizeHeight??4096,close(){}}));
 const r={disposed:false,profile:'srgb',isImageCached:(id:string)=>cached.has(id),storeImage:(_shape:string,id:string,b:{width:number})=>{cached.add(id);uploads.push({id,w:b.width});}} as unknown as Renderer;
 const shape={id:'a',type:'rect',x1:0,y1:0,x2:100,y2:100,fills:[{kind:'image',id:'preview',width:4096,height:4096},{kind:'image',id:'other',width:4096,height:4096}]} as Shape;
 await loadImages(r,[shape],()=>{},undefined,undefined,new Map([['preview',512]]));
 expect(uploads).toEqual([{id:'preview',w:512},{id:'other',w:4096}]);
 expect(requested.some(u=>u.endsWith('/other'))).toBe(true);
});

```

### packages/app/src/workspace/canvas-audit-offpage.test.ts

```typescript
import {afterEach,expect,test,vi} from 'vitest';
const f=vi.hoisted(()=>({loadImages:vi.fn(),loadFonts:vi.fn(),r:{clearDrawingCache:vi.fn(),setShapes:vi.fn(),renderShapePixels:vi.fn(()=>({bytes:new Uint8Array([1]),width:1,height:1})),dispose:vi.fn()}}));
vi.mock('@module-build/canvas',()=>({Renderer:{init:()=>f.r}}));
vi.mock('./assets.ts',()=>({loadImages:f.loadImages,loadFonts:f.loadFonts}));
vi.mock('./engine.ts',()=>({freshEngine:async()=>({})}));
vi.mock('./renderers.ts',()=>({getRenderer:()=>null,pictureScope:()=>({fileId:'file-a'}),shapeOf:()=>null,whenFlushed:async()=>{}}));
import {Document,ROOT} from '@module-build/model';
import {shapePixels} from './offpage.ts';
afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals();});
test('AUDIT-13 off-page export reports success even when its original images fail',async()=>{
 vi.useFakeTimers();vi.stubGlobal('window',{document:{createElement:()=>({})},setTimeout,clearTimeout});
 const d=new Document();d.apply([{op:'create',id:'p',parent:ROOT,node:{type:'page'}},{op:'create',id:'r',parent:'p',node:{type:'rect',width:100,height:100,fills:[{kind:'image',id:'missing'}]}}]);
 f.loadImages.mockResolvedValue({wanted:1,loaded:0,failed:1});f.loadFonts.mockResolvedValue({wanted:0,loaded:0,failed:0});
 const output=await shapePixels(d,'r',1);
 expect(output?.bytes).toHaveLength(1);expect(f.r.renderShapePixels).toHaveBeenCalledOnce();
 await vi.runAllTimersAsync();d.doc.destroy();
});

```

### packages/app/audit-canvas.html

```html
<!doctype html><html><body style="margin:0"><div id="root"></div><script type="module" src="/audit-canvas.tsx"></script></body></html>

```

### packages/app/audit-canvas.tsx

```typescript
import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import {Document,History,ROOT} from '@module-build/model';
import {Canvas} from './src/workspace/Canvas';
import {Editor} from './src/workspace/editor';
import './src/styles.css';
const d=new Document(), page=crypto.randomUUID(),page2=crypto.randomUUID();
d.apply([page,page2].map((id,i)=>({op:'create',id,parent:ROOT,node:{type:'page',name:`Page ${i}`}})));
const editor=new Editor(d,new History(d,'audit'));
function App(){
 const [pid,setPage]=useState(page),[selection,setSelection]=useState<string[]>([]),[view,setView]=useState({x:0,y:0,zoom:1});
 Object.assign(window,{audit:{d,editor,page,page2,pid,selection,setSelection,setPage,setView}});
 return <div className="workspace" style={{position:'relative',width:1000,height:700}}><Canvas document={d} pageId={pid} selection={selection} onSelect={setSelection} view={view} onView={setView} editor={editor} tool="move" boardNames={false} guides={false} pixelGrid={false} insets={{top:0,bottom:0,left:0,right:0}} /></div>;
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>);

```

### packages/e2e/canvas-audit.mjs

```typescript
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../app/package.json',import.meta.url));
const {default:react}=await import(require.resolve('@vitejs/plugin-react'));
const {createServer}=await import(require.resolve('vite'));
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const vite=await createServer({configFile:false,envFile:false,root:new URL('../app',import.meta.url).pathname,plugins:[react()],cacheDir:'/tmp/module-canvas-vite-cache',server:{host:'127.0.0.1',port:0}});
let browser;
const results=[],errors=[];
try{
 await vite.listen();browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await browser.newPage({viewport:{width:1000,height:700}});
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/api/**',r=>r.fulfill({json:[]}));
 await p.goto(`http://127.0.0.1:${vite.httpServer.address().port}/audit-canvas.html`);
 await p.waitForFunction(()=>window.__mb?.renderer && window.__mb?.pending===0,null,{timeout:60000});
 const flush=()=>p.evaluate(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await window.__mb.render();});
 const reset=async()=>{await p.evaluate(()=>{const a=window.audit;a.setSelection([]);for(const id of a.d.childrenOf(a.page))a.editor.remove([id]);});await flush();};
 const rect=async(props={},parent)=>p.evaluate(({props,parent})=>{const a=window.audit,id=crypto.randomUUID();a.editor.apply([{op:'create',id,parent:parent??a.page,node:{type:'rect',name:'Audit',x:100,y:100,width:100,height:100,fills:[{kind:'solid',color:'#ff0000',opacity:1}],...props}}]);return id;},{props,parent});
 // A cancelled pointer is followed by movement without buttons and then an unrelated click.
 const id=await rect();await flush();
 console.log('fixture',await p.locator('canvas.engine').boundingBox(),await p.evaluate(()=>({view:window.__mb.view,shapes:window.__mb.sceneShapes.map(s=>({id:s.id,x:s.x1,y:s.y1})),at:document.elementFromPoint(150,150)?.outerHTML.slice(0,200)})));
 await p.mouse.move(150,150);await p.mouse.down();await p.mouse.move(180,150);
 await p.locator('canvas.engine').dispatchEvent('pointercancel',{pointerId:1,clientX:180,clientY:150,pointerType:'mouse',bubbles:true});
 await p.mouse.move(230,150);await p.mouse.up();await flush();
 const after=await p.evaluate(id=>window.audit.d.get(id).x,id);
 results.push({id:'AUDIT-07',case:'pointercancel does not cancel drag',originalX:100,actualX:after});console.log(results.at(-1));
 await reset();
 const board=await rect({type:'frame',x:100,y:100,width:100,height:100,clipContent:true});
 const outside=await rect({x:180,y:120,width:150,height:50},board);await flush();
 await p.keyboard.down('Meta');await p.mouse.click(260,140);await p.keyboard.up('Meta');await flush();
 const selected=await p.evaluate(()=>window.audit.selection);
 results.push({id:'AUDIT-08',case:'clipped-out region selects invisible child',selected,child:outside});assert.ok(selected.includes(outside));
 await reset();
 const locked=await rect({type:'frame',x:100,y:100,width:200,height:200,locked:true});
 const child=await rect({x:120,y:120,width:50,height:50},locked);await flush();
 await p.keyboard.down('Meta');await p.mouse.click(140,140);await p.keyboard.up('Meta');await flush();
 const lockedSelection=await p.evaluate(()=>window.audit.selection);
 await p.keyboard.press('ArrowRight');await flush();
 results.push({id:'AUDIT-09',case:'deep-select enters locked ancestor then arrow moves child',selected:lockedSelection,child,x:await p.evaluate(id=>window.audit.d.get(id).x,child)});
 // Inspect actual outcome rather than assuming parent lock contract.
 await reset();
 const triangle=await rect({type:'path',x:100,y:100,width:100,height:100,pathData:'M100 100 L200 100 L100 200 Z'});await flush();
 await p.mouse.click(190,190);await flush();
 const triangleSelection=await p.evaluate(()=>window.audit.selection);
 results.push({id:'AUDIT-10',case:'empty region of triangular path bounding box selects triangle',selected:triangleSelection,triangle});assert.ok(triangleSelection.includes(triangle));
 const oldPath=await p.evaluate(id=>window.__mb.renderer.shapeToPath(id),triangle);
 await p.evaluate(id=>window.audit.editor.apply([{op:'update',id,node:{pathData:null}}]),triangle);await flush();
 const cleared=await p.evaluate(id=>({model:window.audit.d.get(id).pathData??null,renderer:window.__mb.renderer.shapeToPath(id)}),triangle);
 results.push({id:'AUDIT-14',case:'cleared path retains old native geometry',before:oldPath,...cleared});
 // Gate actual Image.onload measurement, then switch pages before continuing the dropped image.
 await reset();
 await p.evaluate(()=>{
  const NativeImage=window.Image;window.auditNativeImage=NativeImage;window.auditReleaseMeasures=[];
  window.Image=class extends NativeImage{
   set onload(fn){super.onload=()=>window.auditReleaseMeasures.push(()=>fn.call(this));}
  };
  const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
  canvas.toBlob(blob=>{const dt=new DataTransfer();dt.items.add(new File([blob],'audit.png',{type:'image/png'}));document.querySelector('canvas.engine').dispatchEvent(new DragEvent('drop',{dataTransfer:dt,clientX:400,clientY:400,bubbles:true}));});
 });
 await p.waitForFunction(()=>window.auditReleaseMeasures.length>0);
 await p.evaluate(()=>window.audit.setPage(window.audit.page2));await flush();
 await p.evaluate(()=>window.auditReleaseMeasures.splice(0).forEach(f=>f()));
 await p.waitForFunction(()=>window.audit.d.childrenOf(window.audit.page).length>0);
 await flush();
 results.push(await p.evaluate(()=>({id:'AUDIT-11',case:'drop finishes on old page after navigation',active:window.audit.pid,oldPage:window.audit.page,oldPageChildren:window.audit.d.childrenOf(window.audit.page),activeChildren:window.audit.d.childrenOf(window.audit.page2),selected:window.audit.selection})));
 await p.evaluate(()=>{window.Image=window.auditNativeImage;});
 // Native WebGL textures survive a page switch, independent of the mocked budget probe.
 const residency=await p.evaluate(async()=>{
  const a=window.audit,r=window.__mb.renderer;
  const c=new OffscreenCanvas(256,256);c.getContext('2d').fillRect(0,0,256,256);
  const bitmap=await createImageBitmap(c),img=crypto.randomUUID();
  const id=crypto.randomUUID();a.editor.apply([{op:'create',id,parent:a.page2,node:{type:'rect',x:10,y:10,width:256,height:256}}]);
  await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
  r.storeImage(id,img,bitmap);bitmap.close();
  const before=r.imageTextureBytes;a.setPage(a.page);
  await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
  return {id:'AUDIT-02-native',before,after:r.imageTextureBytes,cached:r.isImageCached(img),sameRenderer:r===window.__mb.renderer};
 });results.push(residency);
 for(const [count,depth] of [[1000,0],[5000,0],[5000,100]]){
  await p.evaluate(({count,depth})=>{
   const a=window.audit;a.setSelection([]);a.setPage(a.page2);
   for(const id of a.d.childrenOf(a.page2))a.editor.remove([id]);
   const ops=[];let parent=a.page2;
   for(let i=0;i<depth;i++){const id=crypto.randomUUID();ops.push({op:'create',id,parent,node:{type:'group',x:10,y:10,width:5,height:5}});parent=id;}
   for(let i=0;i<count;i++)ops.push({op:'create',id:crypto.randomUUID(),parent,node:{type:'rect',x:10,y:10,width:5,height:5}});
   a.d.apply(ops,'audit');
  },{count,depth});await flush();
  const times=await p.evaluate(()=>{
   const c=document.querySelector('canvas.engine'),samples=[];
   for(let i=0;i<22;i++){const start=performance.now();c.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,clientX:900,clientY:650,pointerId:1,buttons:0}));if(i>1)samples.push(performance.now()-start);}
   return samples;
  });
  results.push({id:'PERF-HIT',count,depth,samples:times,mean:times.reduce((a,b)=>a+b,0)/times.length,max:Math.max(...times)});
 }
 await p.screenshot({path:'/tmp/module-canvas-audit.png'});
 console.log(JSON.stringify({results,errors},null,2));
 await writeFile('/tmp/module-canvas-browser.json',JSON.stringify({results,errors},null,2));
}finally{await browser?.close();await vite.close();}

```
