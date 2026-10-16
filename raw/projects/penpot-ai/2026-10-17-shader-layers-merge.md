# 2026-10-17 — шейдерні шари злито в main module.build-next; wiki main наздогнав гілки

Продовження `2026-10-17-shader-layers-drag-fixes.md`. Богдан спитав «це на гілці було зроблено?» (так:
`feat/shader-layer` в окремому worktree `~/module.build-next-shader`), потім: «можеш це все злити?».

## Код (`~/module.build-next`)

- `main` не рухався з основи гілки (`bc367d5`), тож злиття — fast-forward: `main` = `c520fb5` (9 комітів шейдерних шарів).
- У checkout лежала незакомічена робота архітектурного треку (Codex): 44 змінені відстежувані файли й непідстежені
  (`eslint.config.mjs`, `vendor/render-wasm/…`, `packages/e2e/zz-*`…), 82 рядки `git status`. Останні правки — 2026-10-15
  21:44, понад добу без руху.
- Як злито, не втративши її: резервна копія `git stash create` → `refs/backup/arch-wip-2026-10-17` (`b4e7bec`); пробне
  накладання в тимчасовому worktree на `feat/shader-layer` — конфлікт лише в `docs/architecture/generated.md`; далі
  `stash push` → `merge --ff-only` → `stash pop`; `npm install` (додав `shaders` і 4 залежності, lockfile не змінився);
  `npm run arch:docs` перегенерував `generated.md`; `git reset` повернув усе в незастейджений стан, як було; запис у stash
  прибрано, щоб трек не застосував його вдруге.
- Звірка: у 42 з 44 файлів набір змінених рядків збігся до рядка; `generated.md` перегенеровано; у `package-lock.json`
  усі пакети WIP на місці без змін, додано лише `shaders`, `typegpu`, `tinyest`, `tsover-runtime`, `typed-binary` і
  залежність `packages/app`. До злиття typecheck і arch:check з WIP були чисті; після: typecheck чистий, «Architecture
  OK: 283 modules … 18 feature(s)», vitest 65, e2e `shader-layers.mjs` на :5173 (злитий main + WIP) 68/68.
- Не push, без PR. Worktree `~/module.build-next-shader` і Vite на :5175 лишились; шейдери тепер є і на звичайному :5173.

## Wiki

Локальний `main` wiki востаннє зливався 2026-10-04 (`e4c3b3d`); уся робота відтоді — ланцюжок гілок `ingest/*`.
Злиття `ingest/shaders-com` у `main` чисте й приносить 290 комітів (2026-10-05 → 2026-10-17), не лише шейдери. Зроблено
локальним merge-комітом, як попередні («Merge ingest/… into main»), без push.
