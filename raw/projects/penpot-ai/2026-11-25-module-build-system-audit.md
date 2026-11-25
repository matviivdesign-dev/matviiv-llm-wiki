# 2026-11-25 — module.build-next: глобальний аудит системи й архітектури

Сесія Claude Code 25.11. Богдан: «проведи аудит системи глобальний та архітектури». Взято як аудит усього
`~/module.build-next` (вебзастосунок, сервер, модель документа, Mac-застосунок з ADE, міст, доставка).
Попередні аудити: 2026-10-17 (40 знахідок, `wiki/projects/module-build/module-build-next-audit.md`), 2026-11-02 (баги,
архітектура), 2026-11-05 (полотно, Codex), 2026-11-18..22 (безпека, три раунди), 2026-11-22 (платформа, 20 знахідок),
2026-11-23 (Mac-застосунок). Їхні знахідки сюди не повторювали; агентам дали перелік уже закритого.

## Як робили

- Код читали на чистому відокремленому worktree `origin/main` `e251b45f` (2026-11-25) у scratchpad-каталозі сесії,
  `node_modules` — символьне посилання на `~/module.build-next-ship` (той самий lockfile). Робочі каталоги інших сесій не
  чіпали. Прод, `:9003`, `:24343` не чіпали. Нічого не змінювали.
- Метод ponytail-audit: карта → головні потоки → знахідки з конкретним випадком і `файл:рядки` → найменше виправлення.
- П'ять read-only агентів паралельно: сервер; клієнт і полотно; модель/application/schema; десктоп/міст/ADE/агент;
  доставка (CI, деплой, тести, lean). Кожен — до 10 знахідок, карта, тести, що не читав.
- Головні пункти кожного звіту я перечитав по коду сам (позначено «звірено»).

## Детерміновані перевірки (worktree `e251b45f`)

- `npm run lint` — exit 0, 0 попереджень.
- `npm run typecheck` — exit 0 (7 workspaces + spikes + architecture).
- `npm run arch:check` — **exit 1**: 134 рядки `cycle|…` (усі в `packages/app/src`: `agent/AgentTab.tsx`, `agent/tools.ts`,
  `workspace/editor.ts`, `api.ts`, `desktop.ts`…), 2 `unknown-component` (`landing/Changelog.tsx → desktop/release-notes.md`,
  `ui/ReleaseNotes.tsx → desktop/release-notes.uk.md`), 2 `unresolved` (`virtual:scene-web`), 13 помилок каталогу:
  `Missing file` ×7 (`packages/server/src/memory.ts` ×2, `packages/app/src/agent/memory.ts` ×3, `routes/MemoryPage.tsx`,
  `agent/memory.test.ts`), `Missing reference` ×6 (`compact`, `/projects/:projectId/memory`, `memoryFor`, `MemoryLine`,
  `runMemory`, `MEMORY-AC1`). Каталог `architecture/features/project-memory.ts` перейменовано wiki → memory, код лишив
  назви wiki (`wiki.ts`), файлів `memory.*` немає. `arch:check` не в гейті (`mac.yml`).

### Розмір (рядки коду без тестів/`node_modules`/`dist`)

| Частина | Рядки | Тестових файлів |
|---|---|---|
| `packages/app` | 97 578 | — |
| `packages/e2e` (сценарії `.mjs`) | 56 552 | 295 файлів |
| `packages/model` | 26 656 (код 17 705) | 56 |
| `packages/server` | 22 902 (код ~13 100) | 45 |
| `pipeline/` (ADE, окремий npm-проєкт) | 36 198 | 53 |
| `architecture/` | 4 202 | 24 |
| `packages/bridge` | 2 810 | 7 |
| `scripts/` | 2 713 | — |
| `spikes/` | 2 538 | — |
| `packages/canvas` | 2 166 | 8 |
| `desktop/` | 2 017 | 3 |
| `packages/schema` | 578 | 0 |
| `packages/application` | 443 (код 300) | 1 |

Усього у `packages/` + `desktop/` — 762 файли TS/TSX, 113 767 рядків. Юніт-тестів 254 файли. Коментарів
`shortcut:`/`ponytail:` — 80, `TODO` — 1.

Найбільші файли: `workspace/Canvas.tsx` 4 875, `i18n/uk.ts` 3 641, `workspace/Properties.tsx` 3 636,
`workspace/scene3dView.ts` 2 396, `routes/Workspace.tsx` 2 317, `routes/Dashboard.tsx` 2 258, `agent/tools.ts` 1 963,
`agent/AgentTab.tsx` 1 945, `server/src/api.ts` 1 923, `workspace/SitemapPage.tsx` 1 917, `workspace/editor.ts` 1 773,
`canvas/src/driver.ts` 1 506, `desktop/main.mjs` 1 427.

### Темп і гарячі місця (git, 2026-10-26 → 2026-11-25)

1 218 комітів за 30 днів, 73 злиття. Найчастіше змінювані файли (без тестів і e2e): `styles.css` 287, `i18n/uk.ts` 221,
`routes/Workspace.tsx` 133, `workspace/Canvas.tsx` 108, `desktop/release-notes.md` 106, `landing/design/Landing-Platform.ts` 83,
`app/src/api.ts` 74, `server/src/api.ts` 73, `routes/Dashboard.tsx` 73, `desktop/main.mjs` 73, `workspace/Properties.tsx` 70.
Розмір × частота: `Workspace.tsx` 140 комітів / 2 317 рядків, `Canvas.tsx` 112 / 4 875, `server/api.ts` 77 / 1 923,
`Properties.tsx` 70 / 3 636, `desktop/main.mjs` 76 / 1 427, `agent/tools.ts` 49 / 1 963.

### Залежності між пакетами (імпорти `@module-build/*`)

`app` → `model` 154, `canvas` 31, `application` 2; `server` → `model` 27; `model` → `schema` 25; `canvas` → `schema` 7;
`application` → `model` 3; `bridge`, `schema` — нічого. Намір (`architecture/system.ts`): app → application, model,
canvas; application → model; model → schema; canvas → schema; server → model; bridge — ізольований. Намір виконується між
пакетами; усі 134 цикли — всередині `packages/app`. `packages/application` (300 рядків: `EditSession`) імпортують лише
`workspace/editor.ts` і `agent/tools.ts`.

### Гілки (сусідні worktree `~/module.build-next-*`, 2026-11-25)

24 робочі каталоги. `git cherry origin/main` (патчі, яких нема в main): `feat/file-branches` 12 (947 позаду, з
2026-11-05, навмисно локальна), `feat/landing-swarm` 5 (+22 змінених файли, 392 позаду), `feat/site-on-canvas` 4 (902
позаду), `experiment/ui-11px` 3, `feat/site-menu` 3 (30 позаду), `feat/admin-overview-more` 2, по одному: `stack-name`,
`rename-make-to-build` (420 позаду), `remove-team-logo`, `ade-workspace-switch`, `preview/local-2026-11-02`.
`feat/code-frame` (48 «ahead») і `feat/spec-files` — усе вже в main. Головний каталог `~/module.build-next` — `main` на
`3fd64d70`, 947 комітів позаду, 1 змінений файл (`packages/model/src/penpot-import.ts`).

### Що з аудиту 2026-10-17 перевірено grep-ом зараз

Закрито: ліміт undo (`history.ts` `UNDO_LIMIT`), prompt cache (`run.ts:77-79` `cache_control`), `webglcontextlost`
(`Canvas.tsx:712`), ліміти документа в Hocuspocus (`collaboration.ts`), `readBoundedBody`, `zz-*` у `packages/e2e` (0
файлів у репо; ~20 лежать незакомічені в `~/module.build-next`), «лише сторінки від кореня» (`operation-plan.ts:34`).

## Звіт агента «сервер» (звірено пункти 1–4 по коду)

1. **Templates import skips the import queue, the cap and the size vet** (`api.ts:946-960` vs `api.ts:900-929`).
   `POST /projects/:id/import` runs one archive at a time (`importing` chain), at most 2 waiting (`importers`), vets the
   archive in a child process (`import/vet.ts archiveTooBig`). `POST /projects/:id/templates/:id` calls
   `importPenpotArchive` directly, in the live process, with none of that; the app calls it (`app/src/api.ts:252`). The
   comment at `api.ts:913-914`: one archive unpacked to 64 MB and took 256 MB. Ten new users picking a template in the
   same minute = ten concurrent in-process unpacks → OOM of the one process that holds every open document. Fix: wrap the
   template call in the same `importing.then(run, run)` chain. **Звірено.**
2. **Marking comments read can move "read" backwards** (`comments.ts:111-120`). `markRead` does per thread a `select`,
   skips if stored time is newer, then upserts: check-then-write race between two tabs (t=100 then older t=90 overwrites).
   Also 2 queries per thread per call. Fix: one `insert … onConflictDoUpdate` with `greatest(excluded.read_at, read_at)`,
   all rows in one `.values(rows)`. **Звірено.**
3. **Nightly asset purge streams the whole database through Node** (`assets.ts:195-221`). `purgeUnusedAssets` (03:00
   UTC) reads every uuid/text/jsonb/bytea column of every table (incl. `documents.state`, every `file_versions.state`),
   `toString("latin1")` + regex per row synchronously, twice; the loop never ends early when `left` empties inside a pass.
   A 64 MB state blocks the event loop hundreds of ms. Fix (smallest): `if (!left.size) return;` at the top of the table
   loop; real fix: run in a child process like `import/vet.ts`. **Звірено.**
4. **Invitation mail failures 500 after the rows are written** (`invitations.ts:54-60`, `:210`, `file-share.ts:189-195`,
   `:267`). Row upserted, then `await sendMail` inside the loop over addresses; `sendMail` with `SMTP_HOST` throws on any
   non-2xx or a 20 s timeout (`mail.ts:119-127`). SMTP hiccup on the third of five addresses: three rows written, two
   never invited, route 500, UI shows failure; the 50/hour `mailBudget` already charged. Fix: `.catch(console.error)` at
   the four sites as `askAccess`/`answerRequest` do. **Звірено.**
5. PLAUSIBLE: **Share image loads cost 5-6 DB round trips each, and every image is re-asked on every open**
   (`media-access.ts:14-22`, `asset-routes.ts:21-45`): `freshSession` + `canOpen` twice per image GET, `Cache-Control:
   private, no-cache`. A shared board with 60 pictures opened by 50 reviewers ≈ 3 000 requests × ~6 queries on a pool of
   10. Not confirmed: queries inside `canOpen` not counted.
6. **Dashboard project list is N+1** (`api.ts:746-752`): `t.filesOf(p.id, userId)` per project; the dashboard polls. Fix:
   one query over `inArray(files.projectId, ids)`.
7. **`library-summary` decodes the whole document per request** (`api.ts:1315-1325`): full `Y.Doc` from
   `vs.currentState` synchronously, no cache (unlike `preview.ts:72-100`).
8. **`duplicateProject` is O(n²) in files, outside one transaction** (`teams.ts:690-705` with `:365-391`).
9. **`shortCodeOf` hides real DB errors** (`file-share.ts:155-165`): `.catch(() => [])` swallows everything, not only
   unique violation `23505`.

Map: one Node process; Hono (`http.ts`, 127.0.0.1 behind Caddy) + Hocuspocus WS (`documents.ts`); drizzle over
`postgres`, pool max 10; better-auth 1.7.7 (`freshSession` hits the DB every call); document flow: Yjs updates →
`collaboration.ts` hooks (size limits, heap guard, admission, turns) → `persistence.ts` coalesced save →
`document-store.ts` transaction → `documents.state`; `versions.ts` autosaves every 30 min; `recovery-checkpoints.ts`.
Per-process state (lost on restart, wrong with 2 processes): presence, active-time, comment fingerprints, Anthropic
ledger, `fileMedia` cache, preview bypasses, import lane — all with `shortcut:` comments except the import lane and the
template path. `@huggingface/transformers` (`wiki-embed.ts:6`) loads onnxruntime at process start; model weights on first
embed, which `reindexStale()` at boot can trigger.
Tests: 45 vitest files. None for `comments.ts`, `file-share.ts`, `assets.ts` purge, `media-access.ts`, `teams.ts`
canOpen/trash/duplicate/move, `versions.ts` prune/autosave, `ade.ts` tool handlers, `wiki.ts`, `library.ts`, `api.ts`
routes, `import/archive.ts`, the templates route.
Not read: `organization-routes.ts` SSO tail, `mcp-oauth.ts`, `desktop-signin.ts`, `integrations.ts` after ~409,
`admin.ts`, `fonts/*` tails, `svg-clean.ts`, `comment-mail.ts`, `ade-specs.ts`, `wiki-keeper.ts`; migrations grepped only
(no DROP/TRUNCATE/DELETE).
Lean: `http.ts:150` duplicates `:142`; `http.ts:172,216` `method === "GET"` inside `app.get` always true;
`anthropic.ts:261` third `JSON.parse` of the same body; `library.ts:242-248` selects every icon's `svg` body unused;
`prefs.ts:57` compares `users.email` exactly while 12 other places use `lower()`.

## Звіт агента «доставка: CI, деплой, тести, lean» (звірено пункти 1, 2, 4, 5 по коду)

1. **A failed migration leaves the server on the new commit with no rollback** (`scripts/deploy.sh:40-49`). Only the
   `ready` branch rolls back. If L41 `npm ci` or L42 `migrate.ts apply` (exit 1 on any error) fails, `set -eu` exits with
   the checkout already at the new sha and the old process still running; `module-build.service` is `Restart=on-failure`,
   so the next crash boots new code against an unmigrated DB; `ship.sh:38` exits too, no smoke/rollback. Migrations
   themselves are one transaction under an advisory lock (`db/migrations.ts:52-70`), all 39 additive. Fix: `code_at "$sha"
   && … migrate.ts apply || { [ -n "$prev" ] && code_at "$prev"; exit 1; }`. **Звірено.**
2. **Served `dist/assets` grows without bound since ship.sh (2026-11-22)** (`scripts/build-app.ts:21-29`,
   `scripts/deploy.sh:29-32`). Under `MB_BUILD_ONLY=1` (every ship.sh build) `build-app.ts` exits at L21 before the
   30-day prune at L28-29; `deploy.sh serve` rsyncs into `dist/` without `--delete`; only `releases/` is trimmed. The
   comment at `deploy.sh:27-28` describes code that no longer runs. Fix: one `find … -mtime +30 -delete` after L31.
   Magnitude on prod not measured (no SSH). **Звірено.**
3. **The restore path is never exercised; the documented real restore breaks the next deploy** (`README.md:343-377`,
   `packages/server/test/backup.postgres.test.ts:126-179`, `scripts/restore.sh:38-41`). BACKUP-AC7 is the only automated
   backup+restore run, in `vitest.backup.config.ts`, reached only from hosted `ci.yml` (budget-blocked), not in
   `check:deploy` nor `mac.yml`. README's real restore (`pg_restore --clean --if-exists` into the live DB) after "undoing a
   migration by restore" leaves tables the undone migration created while `__drizzle_migrations` is rolled back; the next
   `migrate.ts apply` reruns a plain `CREATE TABLE` (25 migrations use it, 0 `IF NOT EXISTS`) and deploy stops at #1.
   Fix: `dropdb`/`createdb` before `pg_restore`; add `test:backup:postgres` + `test:migrations:postgres` to `mac.yml` check
   (`brew install age` once).
4. **Every deploy takes a full backup through the nightly unit and spends its rotation slots** (`deploy.sh:40`,
   `module-build-backup.service:12-15`, `backup.sh:56-79`). `deploy.sh release` starts the oneshot unit: `pg_dump`, `cp -R
   data/`, SHA-256, `age`, `sftp`, prune to 30/30. Several ships a day → the Storage Box keeps ~30/(deploys+1) days, not
   30; a Storage Box outage blocks deploys (`set -eu`). Fix: run `backup.sh` directly with `BACKUP_REMOTE=` and its own
   `BACKUP_DIR=…/deploys BACKUP_KEEP=5`. **Звірено.**
5. **`pipeline/` (the ADE shipped in every Mac release) is built but never tested or typechecked by any gate**
   (`scripts/release-mac.sh:30`, `mac.yml:15-24`). Own npm project (36 158 lines, 53 test files), outside root
   `workspaces`, ignored by root eslint; `release-mac.sh:30` runs `npm ci && npm run build` only. Fix: `npm run typecheck
   && npm test &&` before `build`. **Звірено.**
6. **`architecture/` is half dead** (`architecture/features/project-memory.ts:16-33`, `release-ci.test.ts`,
   `fullstack.test.ts`). 24 test files (107 tests) in the gate; `arch:check` excluded; catalog went stale one day after
   the memory rename (commit 005c8162, 2026-11-24), nothing noticed because `policy.test.ts:59-63` validates with fake
   readers; `release-ci.test.ts`/`fullstack.test.ts` assert the text of `ci.yml`, which hosted Actions never execute.
   Fix: delete `architecture/features/`, `catalog.ts`, `views.ts`, `docs/architecture/generated.md` (2 306 lines),
   `arch:docs`/`arch:context`, those two tests; keep `system.ts`/`policy.ts`/`extract.ts` only if the cycles get cleared.
7. **`spikes/` is dead code still inside the typecheck gate, with two root devDependencies of its own**
   (`tsconfig.spikes.json:13`, `package.json`). Nothing imports them; `loro-crdt` and `zod` at root are used only by
   spikes; README says spikes 02-04 "not started" though `docs/decisions.md` says all passed 2026-10-11. Fix: delete
   `spikes/`, the tsconfig, 6 `spike:*` scripts, both deps, README L12-21.
8. **README "Running" does not describe how to run the app; "Architecture checks" tells people to run a red check**
   (`README.md:23-36`). No `docker compose up`, `.env`, `migrate`, `dev:server`/`dev:app`. `docs/decisions.md` stops at
   2026-11-09 (742 commits since); `docs/architecture/README.md` says "require migration 0021" (there are 39).
9. **`ci.yml` still triggers on every push to main and is the only home of the secret scan, audit, and six test
   suites** (`ci.yml:5,12-39,58-64,86-92,119`): `security:secrets`, `test:security`, `security:dependencies`, `arch:docs
   --check`, `test:persistence:postgres`, `test:migrations:postgres`, `test:backup:postgres`, `test:production`,
   `test:persistence:browser`, `test:visual` run nowhere. Fix: `workflow_dispatch` only; move the three `*:postgres`
   suites and `security:dependencies` into `mac.yml`.
10. **`deploy.sh` with no argument still builds on the live box** (`deploy.sh:35,65-72`): default `build` case runs
    `npm run build:app` as `deploy` on the 3.8 GB server next to the running service (the OOM the unit's comment warns
    about); ship.sh never uses it. Fix: delete L65-72, default = usage.

Map: gate = `mac.yml` on the Mac runner (ghrunner): `check` = `npm ci`, `restore:render-wasm`, `check:deploy` (lint,
typecheck, root vitest, `test:access:postgres` in a disposable container); `browser` = `build:app` + `test:fullstack`
(`packages/e2e/fullstack.test.ts`). `cancel-in-progress: true`: a second push cancels the first commit's run, so
`checks-passed.sh:12` fails for the older sha. Ship: `ship.sh` → wait for mac.yml → build with the server's `VITE_*` →
rsync to `releases/<sha>` → `deploy.sh release` (backup, checkout, npm ci on lockfile change, migrate, files-then-html,
restart, `/ready` ×20 s, LOG, keep 5) → `smoke-prod.mjs` (login HTML, `/assets` HEAD, site 200, Chromium sign-in form, no
console/CSP errors; never `/api/*` or `/ws`) → `deploy.sh rollback` on failure (DB stays migrated by design).
Tests: manual only — 295 `packages/e2e/*.mjs` (55 156 lines; 26 referenced from README/docs/scripts; 248 edited in
November: a per-feature regression suite run by hand), `test:persistence:browser`, `test:production`, `test:visual`
(Linux arm64 container), three `*.postgres` suites, `security:*`, `arch:*`, `bench:*`, `pipeline/` 53 test files. Only 11
e2e scripts have no assertion (1 167 lines).
Not read: app/server bodies, e2e bodies, pipeline, `desktop/main.mjs`, `scripts/workload/*`, prod state (no SSH).
Lean: scripts with no caller — `register-github-app.ts` (one-time), `adopt-file-media.ts` + `file-media-adoption.ts`
(migration-0021 helper), `bench-image-residency.mjs`, `bench-save-queue.ts`. Root devDependencies: all imported except
`loro-crdt`, `zod` (spikes). `vendor/` 4 MB gz, SHA-verified — fine.

## Звіт агента «десктоп, міст, ADE, агент» (звірено пункти 1–5 по коду; 60/60 юніт-тестів desktop+bridge зелені)

1. **The ADE shows and acts as the wrong account after a switch** (`pipeline/app/src/main/embed.ts:39,222-228,279,287`;
   `pipeline/app/src/main/team.ts:28-37`). Every ADE tab is attached with a `site` bound to the tab's account session
   (`desktop/main.mjs:280`); embed.ts keeps one module-level `let site`; team.ts caches the ADE bearer token in a Map
   keyed by `site.url`, the same URL for every account. Account A opens the ADE (token A cached); Home switches to B, a
   second ADE tab: `site = B` but `tokenOf(siteB)` returns A's token → B's ADE lists A's repos, clones with A's git
   token, `shareDesign()` gives A's Design MCP token; back to A: `team:me` shows B's name. Handlers ignore `e.sender`.
   Fix: `views: Map<WebContents, {show, site}>`, `siteOf(e)` in `team:*` handlers; `tokens` → `WeakMap<Site, string>`.
   **Звірено** (`let site` L39, `tokens.get(site.url)` team.ts:30).
2. **Dashboard's ADE actions still talk to ThinkRail on :24343, which no longer exists**
   (`packages/app/src/routes/AdePane.tsx:17-19,31-46,253-270,336-347`; `Dashboard.tsx:636-641,671-673,1571-1583`;
   `server/src/api.ts:1670-1680`). "Start code…" first calls `api.startProjectCode` (server creates a private GitHub repo
   and a Vercel project, persists `project.code`), then POSTs to :24343 and fails: "ADE isn't running on this computer";
   the menu then shows "Open code in ADE", which fails forever. In a plain browser `AdePane` polls `:24342` then
   `:24343/health` every 2 s. The ADE bearer token is posted to a port any local process could bind. Fix: delete
   `adeCode`, `AdeLinkDialog`, `AdePane`, `AdeTab`, `VITE_ADE_*`; in the Mac app → `showAde()`; in a browser → the
   "Download for Mac" block. **Звірено** (`ADE_HOST` 24343 AdePane:19; `adeCode` Dashboard:639,1578).
3. **The connection card makes the bridge spawn four processes every 2 s** (`agent/ConnectCard.tsx:366-369`;
   `bridge/src/main.ts:676-681`; `bridge/src/setup.ts:61-66`). While `blocked` (Claude Code installed but signed out, or
   Codex not signed in) the card polls `/health` every 2 s; `agentStates()` is cached 1.5 s and spawns `claude --version`,
   `claude auth status --json`, `codex --version`, `codex login status`. 2 s > 1.5 s → ~7 200 Node processes an hour per
   Mac. Fix: `1500` → `10_000` in main.ts:681. **Звірено.**
4. **The site's Update kills ADE agents mid-turn without asking** (`desktop/main.mjs:173,879-886,1420-1423`;
   `pipeline/app/src/main/embed.ts:91,268-274`; `core-host.ts:41-45`; `ui/UpdateNotice.tsx:32,85`). Cmd+Q holds the quit
   while ADE agents work, but the Update plaque sets `restart = true` and main.mjs passes `holdQuit(force || restart)`:
   embed's `before-quit` → `stopHost()` → `killAll()`; every `claude -p`/`codex exec` dies. UpdateNotice guards only the
   file's own agent. Runs are re-attempted after restart (`engine.ts:36-66`); chat turns are cut. The comment at L173 names
   this as intended («Update has `restart`»). Fix: `holdQuit(force)` at L1421. **Звірено** (рішення Богдана: навмисно чи ні).
5. **ADE agents run with `bypassPermissions` plus the person's whole `~/.claude` config by default**
   (`pipeline/core/src/agents/claude.ts:29-36`; `pipeline/app/src/main/settings.ts:53`). `--permission-mode
   bypassPermissions`; with `userConfig: true` (default) also the person's own MCP servers, plugins, skills (only hooks
   disabled). Codex is sandboxed but `network_access=true`. Text the executor reads (a README of a cloned repo) can steer
   it to any shell command and to his connectors (Gmail, Asana, Drive…). Fix: default `userConfig: false` (the
   `project,local` + `--strict-mcp-config` branch exists). **Звірено.**
6. **`helper.log` grows forever** (`desktop/main.mjs:1289`; `bridge/src/main.ts:84,389,393`): opened with `flags: "a"`,
   never rotated (unlike `tabs.log`, `update-error.log`). Fix: 3 lines like `trail()`.
7. PLAUSIBLE: **the browser agent's debugger counter sticks after a failed attach** (`desktop/browser-agent.mjs:77-86`):
   counter incremented before `wc.debugger.attach("1.3")` outside try/finally.
8. **Lean: PurpleFlow's account, proxy, update and diagnostics code is dead in the ADE** (`ACCOUNT_ENABLED = false`,
   eleven `account:*` invokes with no handler, `update:*` stubs): ≈2 100 lines (Account*.tsx, UpdateOffer.tsx,
   account.css 1 086, settings.ts safeStorage/proxy/diagnostics).
9. **Lean: the same rule written twice or more**: "element under a point" in `main.mjs` `ELEMENT` and `browser.ts`
   `elementAt`; address parsing `addressOf` (parse.mjs) vs `toUrl` (browser.ts) with different answers (`host:3000`:
   http in the bridge, a Google search in the app); "is local" in `main.mjs local`, `urls.ts isLocalUrl`, `browser.ts
   localName/privateIp`, `parse.mjs:48`. The bridge's side browser (`browser.ts` 534 lines, Playwright) is dead inside the
   Mac app by decision (`build-helper.mjs:19-22`), yet `Workspace.tsx:2131-2141` still offers it there.

Map: `desktop/main.mjs` — one `BaseWindow` per window with `WebContentsView`s: Home + file tabs (`persist:mb-<account>`
per account), browser tabs (`persist:browser`, sandboxed), the ADE tab (pipeline preload, `persist:tasks`). At start it
forks the bundled bridge as a utility process on 127.0.0.1:9003 (exits 0 if the port is taken: his hand-started bridge
serves). Bridge entries: `/ws` (Origin in `AI_CHAT_ORIGINS`), `/browser`, `/blender`, `/figma` (pairing key), `/health`
GET (any local process), `/setup` POST (runs `curl | bash` installers), `/mcp/<sessionToken>/<turn>`, `/mcp/<turn>` +
Bearer (Codex), `/mcp/ext/<key>`. Host header pinned, so a Chrome page can neither open the socket nor reach a secret
path. ADE = `helper/pipeline/main/embed.js` in the Electron main process; one `coreHost.js` utility process shared by
all ADE tabs; agents in worktrees under `~/module.build-code` with tree-kill and on-disk PIDs; node-pty shells in the main
process. Quit hides the app and polls `stillWorking()` every 5 s. Blender under `sandbox-exec`, no network, no home.
Tests: desktop 3 unit files; bridge 7; pipeline app 3, core 24; e2e `desktop-update` (14 checks), `desktop-accounts`,
`desktop-busy`, `desktop-browser*`, `desktop-tasks`, `ade-keeps-working`, `ade-new-project`, `agent-bridge` (17),
`agent-connect`, `mcp-signin`, `figma-link`. None for: ADE identity per account, the dashboard's ADE menu, `/health` poll
cost, Update vs ADE agents, bridge `main.ts` Host/Origin checks (end to end only), broken `tabs.json`, `lend()`.
Not read: pipeline/core beyond `proc.ts`, `engine.recover`, `claudeArgs`, codex flags (~11k lines) and the renderer
(~24k); `tools.ts` bodies; `AgentTab.tsx` body; `chatSave.ts`, `wiki.ts`, `workspaceAgent.ts`; server `ade.ts`/`mcp.ts`;
`figma-plugin/`.
Lean: (2) ≈300 lines + ThinkRail comments (`main.mjs:71,81`, `Dashboard.tsx:120,166,910`, `styles.css:953`,
`team.ts:1,14,128`); no `startAde` anywhere; `24343` only in AdePane. (8) ≈2 100 lines. (9) one `toUrl`, one local test.

## Звіт агента «клієнт і полотно» (звірено пункти 1, 2, 4, 5, 6 по коду)

1. **Any structural change by anyone resends the whole page into the engine** (`workspace/Canvas.tsx:1006-1009`,
   `1085-1095`, `814-846`). The document-observe flush: a node added/removed on this page, or a `parent`/`index`/`page`/
   `type` change, sets `structural = true`; the flush calls `sendPage(r, true)` → `toScene(document, pageId)` over every
   node → `r.setShapes` → `_init_shapes_pool` + `setShape` per shape. Property changes take the cheap path. An agent or a
   peer creating 50 layers one step at a time = 50 full serialisations of a 5–10k-layer page in this tab, each blocking the
   main thread while the local user drags. Fix: in the structural branch resend only the added node(s), the touched
   parent(s) with their new `childrenOf()` order, `removeChildren` for the lost ones (helper at L821-826 exists); keep the
   full send for page switch and `repairTree`. Confirm the engine accepts `setShape` of a new id after `_init_shapes_pool`.
   Measure with `testHooks().pageSends` (L815). **Звірено.**
2. **The Layers panel holds every row of the page in the DOM and rebuilds on every change anywhere in the file**
   (`workspace/Layers.tsx:84-85`, `181-212`, `652-760`; `routes/Workspace.tsx:201`, `1877-1880`). `Layers` is memo'd but
   gets `version` from `useDocumentVersion(live.document)` with the default scope `'all'`: every coalesced frame with any
   change (a peer on another page, the agent writing) → `pageTree(document.nodesOfPage(pageId))` → `rows` walk → render of
   every row; nothing is windowed; a 10k-layer page = 10k rows × ~6 DOM nodes. The same `'all'` version drives
   `selectedNodes` (Workspace L736) → `Properties` → `mergeLayers` `JSON.stringify` of every key of every selected node
   (`Properties.tsx:58-80`, `1447`) per frame. Fix: `useDocumentVersion(live.document, \`page:${page.id}\`)` for `Layers`,
   `ComponentsTab`, `PrototypeTab`, `selectedNodes` (`document-versions.ts:31-32` already marks `page:<id>`); plus
   `content-visibility: auto; contain-intrinsic-size: auto 28px` on `.lp .layers .row`. **Звірено** (L201 default scope;
   `page:` marks at document-versions.ts:31).
3. **Hit-testing, drop targeting and drag maths are closures inside one 4 500-line component, so they have no unit
   tests** (`Canvas.tsx:360-4848`; `underPoint` 1602, `selectableAt` 1641, `selectedAt` 1667, `marqueeHits` 1682,
   `snapTargetsFor` 1726, `dropParentAt` 1783, `dragBox` 2117, `finishDraw` 2317, `placeImages` 3374). Jobs inside
   `Canvas()`: (a) engine lifecycle and the flush L700-1130, (b) hit-testing and snap targets L1602-1800, (c) pointer
   gestures and the drop L1820-2740, (d) clipboard and placing L2750-2925, 3374-3560, (e) text editing through the engine
   editor L3001-3372, (f) JSX, context menu, GridOverlays L3760-4875. (b) and (c) read only `shapesRef`/`document`/
   `viewRef` and a point, yet are exercised only by Playwright (`e2e/canvas-picking.mjs`, `hover-hits.mjs`, `select.mjs`).
   Fix: move the eight functions into `workspace/hits.ts` as pure functions of `(shapes, document, view, point)`; one
   vitest with four cases each. First cut of the split by job: `flush.ts` (a), `hits.ts` (b), `gestures.ts` (c),
   `place.ts` (d), `textEdit.ts` (e), JSX stays.
4. **Caches that only grow for the life of the tab** (`canvas/src/uuid.ts:8-20`; `workspace/SlidesTab.tsx:51-59`;
   `workspace/ComponentsTab.tsx:62-66`): `uuidParts` caches a `Uint32Array` per uuid ever sent to the engine (every shape
   of every page of every file opened in the tab); `SlidesTab.thumbs` and `ComponentsTab.thumbs`/`drawn` keep data URLs
   per board/component main; none has `delete`/`clear`. House pattern exists: `driver.ts` `pathCache` (cap 4096 +
   `clear()`). Fix: `if (cache.size > 50_000) cache.clear()`; `thumbs` capped at 400. **Звірено** (uuid.ts).
5. **A step that fails half-way stays half-applied, and no UI caller notices** (`application/src/edit-session.ts:80-110`,
   `120-170`; `workspace/editor.ts:126-140`; `model/src/document.ts:93`). One user step = several Yjs transactions:
   `history.apply(ops)`, then `settle` → `refit`/`fixGridCells`, `syncComponents` (one `history.apply` per copy),
   `applyVariables`, `applyStyles`, each its own `doc.transact`. A throw in a later phase throws `EditStepError` with
   `committed: true` (kept half-applied and undoable by design: `edit-session.test.ts:101-113` BATCH-AC5). Nothing in the
   UI catches it (`Editor.step` has no try; only `agent/tools.ts:1175` handles it): the user sees a group that did not
   refit or a copy not synced, the half step is synced to peers and saved. PLAUSIBLE: peers render the intermediate
   transactions too. Fix: in `Editor.step` catch `EditStepError` with `committed`, `this.undo()`, rethrow; optionally wrap
   the phases in one `document.transact`. **Звірено** (step without try; EditStepError only in tools.ts).
6. **The operation plan treats a vanished node three ways** (`model/src/operation-plan.ts:53-70` update → no-op, `74`
   move → `this.nodes.get(id)!` TypeError, `90-92` delete → no-op). Today every client path filters ids first
   (`editor.dropInto` L448, `structure.ts:47-51`, `remove` L814) and `History.undo`/`cancel` catch it
   (`history.ts:186-212`); the next caller that builds move ops from a stale selection will hit "Cannot read properties
   of undefined". Fix: one line at L74. **Звірено.**
7. **Workspace.tsx, Properties.tsx and editor.ts each mix several jobs** — split by job: `Workspace.tsx`
   (`WorkspaceContents` L187→): (1) route data L438-448, (2) document lifecycle and `editors` WeakMap L472-479, (3)
   page/selection/view/tool state (viewStore pending), (4) keyboard shortcuts incl. G-sequences, (5) panels/tabs layout +
   `Rail`, (6) comments mode, video comments, follow/presence, (7) libraries and thumbnails → pull (4) into
   `workspace/shortcuts.ts`, (6) into `workspace/Collab.tsx`. `Properties.tsx`: (1) field widgets L132-600, (2) layout
   sections L607-1416, (3) the body with variables/styles binding L1418-2677 (1 250 lines), (4) `TextSection` L2678-2889,
   (5) export L2890-3066, (6) style buttons/forms L3071-3399, (7) guides/grids L3400-3583, (8) 3D/picture sources
   L3584-3636 → (1), (5), (6) are self-contained, move first. `editor.ts`: (1) step gate and gestures L126-180, (2)
   geometry L437-~800, (3) structure L813-~1300, (4) text and measures, (5) components/libraries/variants, (6) pages via
   raw `doc.transact` L712-753 (bypasses `step()` and history by design), (7) undo weaving with Variables/Styles stores.
   Canvas grew +4 500 lines in two months.

Map: routes in `main.tsx` (`createBrowserRouter`, 16 lazy chunks); `/file/:fileId` → `Workspace` → `useDocument(fileId)`
builds `Y.Doc` + `Document` + Hocuspocus provider + `SaveState` + `LocalDraft` (IndexedDB journal) → `WorkspaceContents
key={fileId}`. State: Yjs `nodes` map; `History`/`EditSession` per `Document`; React state in `WorkspaceContents` (page,
selection, view, tool, tabs); refs inside `Canvas` (shapes by id, slots, drag, preview, modifiers); module-level
singletons (`uploading`, thumbnail maps, `document-versions` per Document). Pointer flow: `Canvas` handler →
`beginDrag`/`dragBox` → engine `setModifiers` preview → `onPointerUp` → `settleInteractive` → `editor.moveBy/dropInto` →
`EditSession.apply` → `History.apply` → `OperationPlan` (validate on overlay, one `doc.transact`) → Yjs update →
provider; `Document.observe` → Canvas flush (rAF, structural vs property path) + `document-versions` → React re-render.
Reconnect: close reasons in `useDocument.ts` (DOCUMENT_FULL/SERVER_BUSY/TOO_MANY_FILES/MESSAGE_TOO_LARGE retry;
OFFLINE_KEPT = server kept the offline edits as a version); `beforeunload` guards an unsaved draft or `uploading.size`.
Undo on a peer-deleted node: `update`/`delete` no-op, `move`/`create` throw and `History.undo` skips — sound.
Tests: 63 unit in `app/src/workspace`, 8 in `canvas/src`, ~60 in `model/src`, `edit-session.test.ts`; ~330 e2e scripts
(picking/hover/select, gaps, paste, text, export, undo, reconnect, presence). No unit test for: Canvas hit-testing/drop/
drag closures, the flush's structural path (only the `pageSends` hook), the text capture surface and IME, Layers drag.
Not read: `Dashboard.tsx` body (60 s refresh interval L371 has a cleanup), `Comments.tsx`, Board/Sitemap/Flow/Spec/Scene
pages internals, `scene3dView.ts` beyond listeners and `dispose()` (balanced), `agent/` beyond `tools.ts` error paths,
`i18n/`, `ui/`, `Properties.tsx` L1560-3636. Listener balance checked by name diff in Canvas, Workspace, BoardPage,
SitemapPage, Timeline, AgentTab: all matched.
Lean: no dead files under `routes/ workspace/ ui/ agent/ landing/`; all 44 deps imported; `@types/three` belongs in
devDependencies; `fmt` helper in both `Canvas.tsx:315` and `Properties.tsx:45` (bodies not compared). ~30 lines go with
#1, ~350 move with #3.

## Звіт агента «модель, application, schema» (звірено пункти 1–4 по коду; агент запускав проби `node --experimental-strip-types` проти моделі; 9 базових тестових файлів, 71 тест — зелені)

1. **Every create/move in a batch walks the whole document for its sibling key** (`model/src/operation-plan.ts:41,80`,
   `model/src/node-tree.ts:61-67,119-124`). `keyAt` lists the parent's children via `childrenOf`, which `forEach`s every
   node (the comment: «an index comes when it isn't» fine), on the copy-on-write overlay with no cache. Measured on a
   10 000-node file: paste of 2 000 layers as one batch 3.4 s; `Editor.duplicatePage` of that page (10 001 creates,
   `editor.ts:741-755`) 21.8 s; undo of a 12 000-node delete (creates carry `indexKey`) 85 ms, so the key lookup is the
   whole cost. Hit by `reorderOps`, `layoutReorderOps`, `pasteOps`, `cloneOps`, `instantiateOps`, the agent's `html`/`svg`.
   Fix: a children index in `DraftNodes` (parent → ids) built on first `childrenOf`, updated in `create`/`delete`/
   `set("parent")`, as `Document.kids` does for the live doc; ~15 lines. Test: `PERF-PLAN1` in
   `traversal-performance.test.ts`. **Звірено** (node-tree.ts:61-67, 119-124; operation-plan.ts:41).
2. **The server wraps the live Y.Doc in a new `Document` on every save and never unhooks it** (`model/src/document.ts:
   29-38`; `server/src/documents.ts:85`, `comments.ts:27,64`, `comment-mail.ts:23`, `api.ts:1074,1205`). The constructor
   registers `doc.on("beforeObserverCalls")` for its children cache; no dispose. Hocuspocus `store()` calls
   `indexComments(name, document)` with the long-lived doc on every debounced save; `changeLive` wraps it per viewer
   comment. Measured: after 3 000 wraps a file's transactions run 6× slower (500 updates: 6 ms → 38 ms), after 6 000
   wraps 15× slower and +110 MB retained. A file open all day reaches that. Fix: one listener and one `kids` cache per
   Y.Doc via a module `WeakMap<Y.Doc, …>` (~6 lines). Test: wrapping twice leaves one `beforeObserverCalls` observer.
   **Звірено** (document.ts:29; comments.ts:27,64; comment-mail.ts:23).
3. **A parent loop from concurrent moves can't be deleted in the app, and four walkers crash on it**
   (`model/src/structure.ts:55-65,139-147`, `guides.ts:133-139`, `object-bounds.ts:83-100`). Two people moving group A
   into B and B into A make a cycle; the model expects this and repairs on read (`operation-plan.ts:99`,
   `node-tree.ts:159-206`), showing both under the page. Probe: `outermost([A])` returns `[]` (walking up from A reaches
   A), so `Editor.remove` (`editor.ts:813-817`) deletes nothing; `cloneOps`, `guidesAfterDeleteOps`, `objectBounds`,
   `fitFrameBox` throw `RangeError`. Fix: in `outermost` `if (p === id) break`; a `seen` set in the three recursive walks.
   **Звірено** (structure.ts:55-65).
4. **Undo/redo after a peer restored the same node makes a duplicate, and splits a restored subtree**
   (`model/src/operation-plan.ts:31`): a create whose id already exists silently gets a fresh id. Probe: A creates board
   F, B deletes it, both undo, A redoes → two boards "F". Undoing a delete of a frame whose id is back gives the frame a
   new id but its children go under the existing one: the subtree is split. Fix: treat a create with a taken id like
   update/delete treat a gone node (no-op; only history hits this since app/import/agent ids are fresh `randomUUID()`).
   **Звірено** (operation-plan.ts:31).
5. **The agent's page read scans the whole document per component instance and per variable binding**
   (`model/src/components.ts:141-150,830-837`, `text.ts:21,26`, `variables.ts:353-359,935-939`; `Canvas.tsx:4577`).
   `describe()` → `componentLabel` → `mainOf` → `document.all()` (full toJSON) per copy head; `bindingsText` →
   `Variables.find` → `read()` per bound property. Measured: `pageToText` on 10 000 nodes with 400 instances 1.4 s
   (`mainOf` 1.37 s; `findText` 12 ms, `toScene` 15 ms); 2 000 bound properties with 300 variables 2.3 s. The server's
   `design_read` pays the same. Fix: one `Map<componentId, main>` per `outline()`; `Variables.read()` once (~8 lines).
6. **Which layer types may hold children is decided in three places, differently** (`operation-plan.ts:28-37,70-76`
   lets any node be a parent vs `structure.ts:605-607` and `Layers.tsx:336` frame/group/bool only vs `agent/tools.ts:
   1044-1054,1085-1086` resolves any id; `penpot-export.ts:323`). Probe: an agent `create` with `parent: <rect id>`
   succeeds, `toScene` hands the engine a rect with children, export writes the child with `parentId` = rect while the
   rect has no `shapes` → orphan in the .penpot. PLAUSIBLE: Penpot `svg-raw` with nested shapes round-trips lossy. Fix:
   refuse in the planner (parent = page/frame/group/bool), delete the duplicate check in `relocateOps:607`.
7. **Six recursive walkers overflow on deep chains that the iterative readers survive** (`structure.ts:139-147,293-299,
   382-399`, `guides.ts:135`, `object-bounds.ts:89`, `operation-plan.ts:119-124`, `penpot-import.ts:633-651`).
   `pageTree` is iterative (`MAX_DEPTH` 256) for draw/text/search/export/preview/code-gen; the structure helpers and the
   planner's cross-page move recurse. Probe at 9 000 nesting: `subtreeNodes`, `copyPayload`, `cloneOps`,
   `guidesAfterDeleteOps`, `objectBounds`, cross-page `move` throw `RangeError`; 3 000 passes. `setPageOfSubtree` is
   O(subtree × N): a 2 000-child board to another page on 12 000 nodes 3.1 s (agent's `move`; the UI has no cross-page
   move). Nothing limits depth on create. The 2026-11-02 fix covered export only.
8. **Editing a comment is delete+insert of the whole entry, so concurrent edits duplicate it** (`model/src/comments.ts:
   275-288,317-328`): two peers editing the same comment both delete (merges) and both insert → two entries with one id;
   an edit racing `removeComment` brings the comment back. Fix: per-comment `Y.Map` fields (as `records.ts`), or dedupe
   by id in `read()`.
9. **`pageToText`/`findText` accept a layer id as a page and answer "0 nodes"** (`text.ts:145-151,166-173`;
   `server/src/ade.ts:301-308`): `design_read { page }` resolves any node id; the ADE agent is told a page is empty.
   Fix: `if (!page || page.type !== "page") throw` (two lines).

Map: one Yjs doc; `nodes` `Y.Map` id → `Y.Map` of props; tree = `parent`, `page`, `index` (fractional key); pages hang
from `ROOT`. Side maps: `styles`, `variables` (field-level records, `records.ts`), `comments`, per-page
`boards`/`flows`/`sitemaps`/`scenes`/`makes`/`specs`, `settings`, `restore-meta`. `Document` = `NodeTree` over the live
map + children cache invalidated from `beforeObserverCalls`; `applyWithInverse` builds an `OperationPlan` on a
copy-on-write `DraftNodes` overlay, validates every op, commits in one transaction, hands forward/inverse ops to
`History` (ops-based undo, 100 steps). Readers go through `pageTree` (iterative, depth 256, cycle repair).
`packages/application` is one class, `EditSession` (step orchestrator: override marks, group refit, grid cells, component
sync, variables, styles under one merge key), used only by the app's `Editor`. `packages/schema` is the shared vocabulary
(enums, `Shape`, path parser), not a pass-through layer.
Tests: 57 model files (~700 tests), 8 in application, 0 in schema (path code exercised through model tests). No test
for: planner cost per create, one listener per Y.Doc, cycles/deep chains inside structure walkers, redo after a peer
restore, read cost with many instances, children of non-containers in export, concurrent comment edit.
Not read: `scene3d.ts`, most of `animate.ts`, `sitemap.ts`, `flow.ts`, `make.ts`, `svg-import.ts`, `grid.ts` internals,
`code-gen` CSS, snap/distances/geometry math, `penpot-import.ts` field mapping, `old-module-import.ts`, `boards.ts`.
Lean: 108 names re-exported from `index.ts` used nowhere outside their own file; no caller at all: `generateMarkup`
(`code-gen.ts:608`), `variantSets` (`variants.ts`), `isInstanceHead` (`components.ts`). **Undo has seven
implementations**: `History` (ops) plus `Y.UndoManager` in `styles.ts:192`, `variables.ts:293`, `flow.ts:355`,
`sitemap.ts:597`, `scene3d.ts:1246`, `make.ts:289`, woven by the Editor's `varsLog`/`varsRedo` (`editor.ts:1672-1704`),
against `docs/decisions.md:161` («not Yjs's UndoManager»). The 2026-11-22 «one undo» is not done; «one canEdit helper»
neither (`Editor.readOnly` + `canEdit` props per component, no model helper). `records.ts` has two encodings of «merge
by field». `packages/application` = one class for one consumer (could live in `app/src/workspace`). `edit-session.ts:
196-199` dead branch.

## Підсумок сесії

Підсумковий звіт (20 пронумерованих знахідок, вердикт, lean, що не перевірено) —
`wiki/answers/2026-11-25-module-build-system-audit.md`. Нічого не виправляли: Богдан обирає, що робити.
