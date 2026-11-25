# Виправлення другого прогону — client (звіт агента)

Джерело: звіт агента Claude Code, який правив гілку `fix/pass2-client` у власному worktree від main c58dea32, 2026-11-25, ~23:30–23:50. Дослівно. Хеші комітів — до перебазування на `fix/audit-pass-2` (після нього інші, див. wiki-сторінку).

---

# Audit pass 2 — client + engine/i18n fixes (branch fix/pass2-client, base c58dea32, 2026-11-25)

Worktree: /private/tmp/claude-501/-Users-bogdanmatviiv-matviiv-llm-wiki/99f99e00-334f-4c0f-a28e-da1518b764be/scratchpad/wt-client — 16 commits, one per finding, tree clean, nothing pushed.

| Finding | Done | Commit | Test added (file: test name) | Tests run / result |
|---|---|---|---|---|
| A1 Escape in a Design field / layer name commits | done | b1030357 | none (two-line revert flag; blur path) | typecheck app, eslint |
| A2 `step` hides refusal: (a) `outside()` marks agent writes, `step` throws for them; (b) create / insertLayers / duplicate / group / frameAround / createComponent / instantiate / placeAt return null / [] / false when the node is not in the document; placeImages skips uploads; Alt-drag keeps moving originals; slide/site/path/variants callers select nothing phantom | done | 4714ecf6 | full.test.ts: "a step let go says so: the person's create gives null and duplicate nothing, the agent's is refused whichever method it used (audit pass 2 #2)" | full, gesture, editor-step-error, derived-steps, text-resize: 15 passed; typecheck app clean (it found the callers: SlidesTab, layers3d, shaderLayers, Canvas ×3, AgentTab variants) |
| A3 page ops bypass locks | done | d1e4b340 | none (guards); page-data.test.ts updated for `Uuid \| null` | page-data 2 passed; typecheck, eslint |
| A4 Apply all runs a guest's comment as the designer's message | done | 601d71bb | none (prompt assembly; no Comments unit harness) | typecheck, eslint |
| A5 reload mid-turn leaves history ending in tool_use | done | 3cc11ffc | run.test.ts: "a chat saved mid-step, ending in tool_use, gets the results it never got before the next message (audit pass 2 #5)" | run.test.ts 6 passed |
| A6 previous account's dashboard shown to the next | done | 130b7f66 | none (two `kept = null`) | typecheck, eslint |
| A7 chat saves overwrite each other (client side) | done | b26f6548 | chatSave.test.ts: "CHAT-SAVE a row changed in another window (409) is not written over by itself; Retry sends the latest (audit pass 2 #7)" | chatSave.test.ts 14 passed |
| A8 live gesture steals the merge key | done | a2ec96dd | derived-steps.test.ts: "a size measured after a scrubbed style or width joins the gesture's step, not a key no step has (audit pass 2 #8)" | derived-steps, gesture, text-resize, figmaBuild: 14 passed |
| A9 whole-page / whole-chat work per pointer event (marquee order, draft pin useMemo, interval save sends history only when it grew) | done | 6deff822 | none (reorder, memo, closure flag) | remoteComments + chatSave 26 passed; typecheck, eslint |
| A10 typed comment follows to another page | done | f3cbebf9 | none (one line in goPage) | typecheck, eslint |
| B1 uuid parts cache unbounded | done | c7ec8d68 | none (one line) | canvas tests, typecheck canvas |
| B2 setLang reload loop with blocked storage | done | 097d0eb3 | none (`catch { return; }`) | i18n tests |
| B3 fallback font never registered as fallback | done | 2eb952e5 | none; engine side unverified (Penpot 2.18.3 upstream, not vendored) | assets tests, typecheck |
| B4 7 overlapping dictionary keys | done | 23d0982d | uk.test.ts: "each key is in one dictionary: a later spread would win over an earlier one unseen" | uk.test.ts 4 passed |
| B5 4 untranslated flow-shape labels | done | a2a3bb09 | none | uk.test.ts 4 passed |
| B6 setStrokes defeats the buffer guard | done | db4e3bb8 | none (try/catch + `_free_bytes`) | canvas tests |

Final runs from the worktree: `npx vitest run packages/app packages/canvas` → 103 files, 397 tests passed. `npm run typecheck` in packages/app and packages/canvas → clean. `npx eslint` on every changed file → clean. `npm run arch:check` → "Architecture OK: 497 modules, 2108 local edges, 0 exact exceptions, 52 feature(s)". No Playwright, dev server or build was run; nothing in architecture/, docs/ or packages/server was touched.

## Skipped / not verified
- No browser verification of any finding (rules); A1, A4, A6, A9b/c, A10 are React render paths with no unit harness here, so they have no new test.
- A7 client assumes the server contract (`seen` on every PATCH, 409 `{ error: "changed", updatedAt }`). Until the server lands, its body validation must tolerate the extra `seen` field. The 409 body's `updatedAt` is not parsed (ApiError carries only text); the client takes it from the refetch GET.
- B3: the fallback family id changed on the JS side only; whether the engine then falls back correctly needs the two-font repro the audit named.
- A2: only packages/app was typechecked (per the rules); other packages calling `Editor.create` through test hooks (e2e scripts) would now see `null` where they saw a phantom id.

## Risks for the owner
- A7: after a 409 the queue stays failed; an explicit Retry — and the final save made when leaving the file mid-turn (closeAfterFinalSave flushes a failed queue) — writes with the refreshed `seen`, i.e. this window's copy then wins over the other window's turn. Blind periodic overwrites are gone; this one explicit/edge path remains.
- A2a: every agent write that is refused (read-only, full file) now throws inside the tool instead of returning quietly; runTool's outer try turns it into a tool error, and runVariants catches it and ends the turn with the message in the chat — tools that chained several editor calls stop at the first refusal.
- A4: for someone else's comment the chat's user message now reads "Apply comment #N"; the words are in the escaped block.
