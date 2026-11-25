# Аудит module.build-next, другий прогін — engine-i18n

Джерело: read-only звіт агента-аудитора (Claude Code) по `~/module.build-next` main c58dea32, 2026-11-25, ~23:00. Дослівно, без правок.

---

**Review result: 6 findings (A: 3, C: 3, B: none), most important first.**

---

**1. `uuidParts` cache grows for the life of the tab** — (A, memory growth)
What: every uuid the driver ever touches is parsed once and kept.
Problem: no eviction. Every shape/page/file opened in the tab, every undo'd, deleted, pasted or agent-regenerated layer leaves a 36-char key + `Uint32Array` (~150–200 B) behind forever; a day of agent work (new ids on every regenerate) is tens of MB that nothing frees.
`packages/canvas/src/uuid.ts:8` `const cache = new Map<Uuid, Uint32Array>();` … `:19` `cache.set(id, parts);`
Fix: one line before `cache.set`: `if (cache.size > 65536) cache.clear();` (same pattern as `pathCache`, driver.ts:736). Note: `pathCache` (driver.ts:190, 736) is count-bounded at 4096 but keyed by the whole path string; on a page with >4096 paths every full send clears and refills it (pure overhead, no leak).
Skip: slow growth only; a reload clears it.

**2. Language sync can put the page in an infinite reload loop** — (C, bug)
What: the account's language is applied on every app load by reloading the page.
Problem: when `localStorage.setItem` throws (storage blocked: Safari "Block all cookies"/Firefox strict, or quota) the catch swallows it and the reload still runs; the reloaded page reads "en" again, `syncAccountPrefs` sees `uk ≠ en`, calls `setLang` → reload → … forever.
`packages/app/src/i18n/index.ts:62-67`
```
  try { localStorage.setItem(KEY, l); } catch { /* the choice holds for this page only */ }
  if (l !== lang) location.reload();
```
Callers: `accountPrefs.ts:29` `if (p.lang && p.lang !== currentLang()) setLang(p.lang);`, run from `main.tsx:66`, `Login.tsx:206`, `DesktopSignIn.tsx:131`.
Fix: `catch { return; }` (the comment is wrong anyway: `lang` isn't changed, the page just reloads in the old language).
Skip: only users with storage disabled/full and a non-English account language; for them the app is unusable.

**3. A Noto family first uploaded as a text's own face is never registered as a fallback** — (A, correctness)
What: fallbacks (emoji, scripts) are uploaded with `fallback: 1` once per family; the engine learns a family is a fallback only at that upload.
Problem: `loadFonts` skips the fallback when `isFontStored` is already true, and the own-face upload sends `fallback: 0`. So in a file where, say, Noto Sans JP is a chosen font and another text in Inter contains Japanese (or Noto Sans chosen + Devanagari elsewhere), the fallback flag is never sent (also a race inside one page load: both keys are in flight, whichever lands first wins) → tofu for CJK/Devanagari/Thai…; for Cyrillic only a face swap (the built-in covers it).
`packages/app/src/workspace/assets.ts:254-256`
```
          const fontId = fontFamilyId(f.ref);
          if (!wanted.has(key)) {
            if (r.isFontStored(fontId, 400, false, f.emoji)) continue;
```
and `:271` `if (r.isFontStored(fontId, weight, italic)) continue;` — same id, same weight/style; `driver.ts:499-504` only passes `opts.fallback ? 1 : 0` at upload.
Fix: give fallbacks their own family id in assets.ts:254: `fontFamilyId("fallback:" + f.ref)` (schema/fonts.ts:10 hashes any ref). Cost: a second copy of a Noto family when it is also a chosen font.
Skip: only mixed-script files that also use the Noto family directly. Caveat: engine side (fallback list filled only at `add`) is Penpot 2.18.3 upstream; the vendored patch doesn't touch it, and the JS side alone already never sends the flag in this order.

**4. Three dictionaries are spread with 7 overlapping keys; later wins silently, 3 with different wording** — (C, bug)
`packages/app/src/i18n/dictionary.ts:6` `export const UK = { ...CORE_UK, ...DRAFTS_UK, ...SITES_UK };`
- `sites-uk.ts:35 "Deploy": "Задеплоїти"` shadows `uk.ts:3069 "Deploy": "Деплой"` → the Make Deploy dialog title and aria-label (`MakeDeploy.tsx:165-167`) and the tool tooltip (`MakePage.tsx:487`) now read as an imperative verb.
- `drafts-uk.ts:9 "App": "Застосунок"` shadows `uk.ts:3150 "Додаток"` (`AdePane.tsx:195`, `agent/settings.ts:171`).
- `sites-uk.ts:5 "More tools": "Інші інструменти"` shadows `uk.ts:863 "Більше інструментів"` (`Workspace.tsx:2277`).
- Same wording, dead lines: Website, Site, Code, Typography.
Fix: delete the 7 duplicate lines (pick one wording per key) and one assertion in `uk.test.ts`: the three key counts must sum to `Object.keys(UK).length`.
Skip: inconsistent wording now; every future overlap goes unnoticed.

**5. Table-driven labels are invisible to the completeness test; 4 are untranslated** — (C, gap)
`uk.test.ts:18` only matches literals: `/(?<![\w$.])t\(("(?:[^"\\]|\\.)*")/g`. The app has 118 `t(x)`/`t(x.label)` calls; of the 50 table strings I could resolve statically, 8 are absent from the dictionary, 4 of them real UI: `SitemapPage.tsx:68-71` `label: "Start / end"`, `"Step"`, `"Decision"`, `"Backend"`, shown via `:1907` `label={t(f.label)}` (the rest: SceneProperties "Enter", "1K/2K/4K", arguably same in Ukrainian). Literal keys: 0 missing (test passes 3/3).
Fix: 4 lines in uk.ts. Optionally extend the test to `label: "…"` literals in files that call `t()` with an identifier.
Skip: English flow-shape names in the Ukrainian sitemap menu.

**6. `setStrokes` defeats the shared-buffer guard; one bad fill can kill the engine for the tab** — (A, risky logic without a test)
What: `guardBuffer` frees a leftover buffer only while no engine call happened since the alloc (`driver.ts:246` `taken = false;` on every `_` call).
Problem: here an engine call sits between alloc and consume, so a throw in `writeFill` (e.g. a stroke fill without `color`: `hexToArgb(undefined)` → `hex.slice` TypeError) leaves the engine's buffer taken with the guard disarmed; the next `_alloc_bytes` is the engine's "Bytes already allocated" panic → wasm trap. `engine()` (`workspace/engine.ts:7-12`) caches that single instance, so every later `Renderer.init` fails until reload.
`packages/canvas/src/driver.ts:1333-1340`
```
      const { offset, view } = this.alloc(FILL_SIZE);
      …
      this.writeFill(view, offset, s.fill);
      m._add_shape_stroke_fill();
```
Fix: `try { this.writeFill(view, offset, s.fill); } catch (e) { m._free_bytes(); throw e; }`.
Skip: only malformed documents reach it; the blast radius is the whole canvas.

---

**B — nothing to fix.** Checked: all 5 preloads; `mbDesktop` reaches only our own main frames (main.mjs:304-307 will-navigate + will-redirect + open handler; preload is main-frame only); the browser-tab preload is sandboxed, exposes nothing and gates on `isTrusted`; handlers resolve the sender (`tabFrom`/`toolsOf`/`chatOf`/`hitOf`), `export:folder` re-checks `senderFrame.url` and flattens names (:1347-1358), `browser-agent:act` compares `allowed` with the token main issued (browser-agent.mjs:127-135); SiteLayers checks `e.source` and origin of the `mb-site` frame (:162). Listeners: `onIncoming` returns `off` and Workspace.tsx:1084 returns it from the effect; `tabs-preload` never unsubscribes but each page registers once (tabs.html:127/236/294, notice.html:246). Account switch rebuilds and closes tools/chat/over views (main.mjs:378-384, 401-404, 422). desktop.ts guards every bridge member; nothing undefined is reached in the browser build. Minor only: `tabs:restart` (:886) has no sender check; `export:folder` holds the whole export in memory twice (export.ts:131 + structured clone) with no cap.

**Verified clean in A/C** (not findings): heap views are re-read after every alloc/call and the glue reassigns all `Module["HEAP*"]` on growth; double `dispose()` is safe (no `JSEvents` in this build, `GL.contexts[h]?.`); `renderUntilFull` can only wait while `viewPending`, and every `setView` path ends in `viewEnd` (Canvas.tsx:770/1143, `setShapes`, animatePlayer.ts:190) or `dispose`; `Renderer.init` does not re-wrap `bufferSubData` because Canvas.tsx:3835 keys the `<canvas>` by `contextGen`; images/fonts dedup by `isImageCached`/`isFontStored` + in-flight keys. i18n: 0 placeholder mismatches in either direction (script: `/private/tmp/claude-501/-Users-bogdanmatviiv-matviiv-llm-wiki/99f99e00-334f-4c0f-a28e-da1518b764be/scratchpad/pass2/tmp/placeholders.mjs`), no HTML in Ukrainian-only values and no `t()` output reaches an innerHTML sink, `|` context keys resolve full-key first (index.ts:43-44), language switch reloads the page so module-level `t()` tables cannot go stale.

**Not checked:** the Rust engine itself (only `vendor/render-wasm/source/penpot-2.18.3.patch` is vendored, no `src/`), so pool growth after `init_shapes_pool`, editor calls without focus and `mem::bytes` consumption in composition calls rest on Penpot 2.18.3 upstream; main.mjs outside the grepped handlers (tab persistence, update swap, captureKeys, panes); browser-agent.mjs beyond the `allowed` gate; `site-bridge.js`; `packages/e2e`; the wording of the 3646-line uk.ts beyond placeholders; `pipeline/`, `figma-plugin/`.

Skipped: no fixes applied (read-only); the fallback-font item (3) needs a two-font repro to confirm the engine side before anyone spends more than the one-line fix on it.
