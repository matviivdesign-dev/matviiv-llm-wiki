# Perf gate — branch fix/perf-gate (2026-11-26)

Worktree `/private/tmp/claude-501/-Users-bogdanmatviiv-matviiv-llm-wiki/99f99e00-334f-4c0f-a28e-da1518b764be/scratchpad/wt-perf`,
branch `fix/perf-gate` from main `091eed40`, one commit, unpushed, no PR.

## Files and commits

- `packages/model/src/perf-pin.test.ts` (new, 48 lines) — commit `9b008b04` `test(model): a perf pin on the
  2026-11-25 speedups: 10 000 layers created, read as text and duplicated within budget`.
- No `ci:` commit: the gate already runs the file (see below).

## What the test does (one test, PERF-PIN1)

One document, fixed shape: a page and a five-layer board (frame + 4 rects, fixed id strings) made a component's main
with `createComponentOps`, then 2 000 copies of it from `instantiateOps`, applied in ONE step — 10 000 layers
(10 005 with the main). The copies' ids are the model's own `crypto.randomUUID` (as in the editor); the tree shape
is deterministic. Timed with `performance.now()`:

1. create — the whole build (three applies; the last one is the 10 000 creates: the plan's children index, 3e393476);
2. pageToText on that page — 2 000 copies go through `componentLabel → mainFor → mainOf` per copy (86be1ecb);
3. duplicate — `duplicateOps(d, childrenOf(PAGE))` (2 001 roots) + apply → 20 010 layers.

Shape asserts between the timings: `nodesOfPage` 10 005, text 10 006 lines, 20 010 after the duplicate. Then each
timing `< LIMIT`, with all three timings in the failure message. The Y.Doc is destroyed at the end.

## Measured medians and thresholds (this Mac, Node 22.22.3, vitest 5.0.3, 3 runs)

| op | runs (ms) | median | 4 × median | floor | LIMIT |
|---|---|---|---|---|---|
| create | 268 / 248 / 251 | 251 | 1 004 | 3 000 | **3 000** |
| pageToText | 66 / 57 / 77 | 66 | 264 | 300 | **300** |
| duplicate | 357 / 325 / 356 | 356 | 1 424 | 12 000 | **12 000** |

max(4 × median, floor) is the floor in all three cases. Before the speedups the same operations took 6 771 / 3 364 /
35 199 ms (audit note), all far over the limits. The numbers here are lighter than the audit's 732 / 3 123 ms because
the audit's create/duplicate shape was a flat 10 000-sibling page (duplicate's per-root `childrenOf().indexOf` is
quadratic in siblings and is not one of the fixed paths); 2 001 roots keep the gate at ~0.7 s per run while every
fixed path is still exercised. The medians and the date are in a comment above `LIMIT` in the file.

## Proof the pin fails on slow code (both edits reverted with git checkout; only the test file was left changed)

- duplicate path: `for (const end = performance.now() + 1.5; performance.now() < end;);` per cloned node in
  `cloneOps` (structure.ts) → `AssertionError: duplicate took 15483 ms (all: {"create":242,"pageToText":56,
  "duplicate":15483}): expected 15483 to be less than 12000`.
- pageToText path: `mainOf`'s memo switched off (`if (document.doc._transaction || true)`, i.e. the pre-86be1ecb walk
  of the whole file per copy) → `AssertionError: pageToText took 9919 ms (all: {"create":250,"pageToText":9919,
  "duplicate":323}): expected 9919 to be less than 300`.

## Gate wiring (item 2 — nothing to add)

`.github/workflows/mac.yml` job `check` → `npm run check:deploy` → `npm test` = `vitest run` with the root
`vitest.config.ts` include `packages/*/src/**/*.test.ts` (maxWorkers 2). The new file matches that glob and is
listed by `npx vitest run packages/model`. No workflow, job or script was changed.

## Checks (in the worktree, after the slow-code edits were reverted)

- `npm run typecheck` — exit 0, 0 `error TS`.
- `npm run lint` — exit 0 (eslint, max-warnings 0).
- `npx vitest run packages/model` — 58 files, 654 tests passed, 4.78 s; `perf-pin.test.ts` 693 ms (this ran while
  typecheck, lint and arch:check ran in parallel, so under load).
- `npm run arch:check` — exit 0: Architecture OK, 497 modules, 2 110 local edges, 0 exact exceptions, 52 features.

## Skipped and risks

- Only the duplicate and pageToText pins were proven to trip; the create pin was not slowed on purpose (it shares the
  plan's create path with the duplicate's 10 005 creates, so the known regression would show in both).
- Not run (per the rules): full `npm test`, Electron, browser e2e, prettier.
- pageToText has the least headroom (300 vs 66 ms, 4.5×). On failure the message prints all three timings: all three
  high together means a loaded runner; one high alone means a regression.
- The test adds ~0.7 s and a 20 010-node Y.Doc to every `npm test`.
