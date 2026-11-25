# Аудит module.build-next, другий прогін — server

Джерело: read-only звіт агента-аудитора (Claude Code) по `~/module.build-next` main c58dea32, 2026-11-25, ~23:00. Дослівно, без правок.

---

# module.build-next server — second bug pass (main c58dea32, 2026-11-25)

Read: all of `packages/server/src` except the files named under "Not checked" (http/api/auth/teams/file-share/invitations/collaboration/persistence/documents/shutdown/assets*/media*/versions/comments/comment-mail/chats/share/preview/mail/prefs/presence/active-time/activity/claude-keys/signup-requests/consent/usage/library/fonts/videos/video-store/video-shares/transcripts/wiki/wiki-embed/anthropic*/flow/import/*/templates/links/svg-clean/user-shaders/ade/integrations/organizations*/admin/db/*), `scripts/backup.sh`, `restore.sh`, `backup-manifest.ts`, `migrate.ts`, the app's callers where a claim depended on them (`packages/app/src/api.ts`, `routes/Dashboard.tsx`, `agent/AgentTab.tsx`, `packages/e2e/*`).
Not repeated: the 20 first-pass findings and its "19 smaller" list; one of those (`shortCodeOf`) reappears below only because its fix checks the wrong field.

## Must fix

### 1. Uploads outside a file have no quota at all (disk fill)
**What this is.** `POST /api/assets` without `?file=` — the app sends no file id when the page is not `/file/…` (`packages/app/src/api.ts:649-654`: avatars, team photos, pastes on the dashboard).
**Problem.** `packages/server/src/api.ts:1383-1412`: `teamStorageFull` runs only inside `if (fileId !== undefined)` (1400-1404); the unscoped branch saves with `uploadedBy` and nothing else (1409). `assets.ts:117-124` counts bytes per team only, so one signed-in account can POST 20 MB images (50 MB `.glb`) in a loop until the disk is full; `purgeUnusedAssets` (assets.ts:195-205) removes them 30 days later. Postgres sits on the same disk (`scripts/backup.sh:42`): a full disk stops every save for everyone.
**Fix.** In the `fileId === undefined` branch refuse past a per-user cap — `select coalesce(sum(size),0) from assets where uploaded_by = $1` above, say, 1 GB → 413 — and reuse `hourly()` from mail.ts (as http.ts:52 does) for, say, 60 unscoped uploads an hour. e2e `image-edit.mjs:92` and `color-more.mjs:260` keep working.
**If we skip it.** Any account, or a leaked session cookie, takes the server down with a shell loop; the first alarm is a disk alert.

### 2. `export.penpot` builds an unbounded archive in memory and deflates it on the main thread
**What this is.** `GET /api/teams/:teamId/export.penpot?ids=…` (api.ts:811-856) → `exportPenpotArchive` (`import/export.ts:24-78`).
**Problem.** `teamFiles` (api.ts:757-765) checks access per id but caps nothing; every file's whole state is loaded and kept in `sources` (api.ts:828-829), every image is read whole into `entries` (export.ts:63-72), and `writeZip(written, deflate)` with `deflateRawSync` (export.ts:22, 77; `model/penpot-export.ts:577` returns one `Uint8Array`) compresses all of it synchronously. A member who selects 40 files holding 300 MB of photos costs ~1 GB of heap on the 4 GB box plus seconds of blocked event loop — every WebSocket save and every 2 s guard check stalls; two such downloads at once can OOM the process that holds all open files. Only a one-file export is tested (`e2e/penpot-page-pictures.mjs`).
**Fix.** Cap `ids` (say 20) at api.ts:818, and account the bytes with the existing `holdBytes/freeBytes` (`bounded-body.ts`, as videos do at api.ts:1127) around `exportPenpotArchive`, answering 413 when the budget is gone; count `mode === "all"` libraries too.
**If we skip it.** One "Download" click can restart the server for everyone.

### 3. The WebSocket guard re-runs two queries per connection every 2 s and is the only revocation path
**What this is.** `guardConnection` (`active-access.ts:16-17`, `intervalMs: 2000`) re-runs `authorize` (`documents.ts:31-40`): a `sessions` lookup plus `canOpen`, the six-table join of teams.ts:261-298 (teams.ts:253 states the cost).
**Problem.** Nothing closes a connection when access is taken away — no `closeConnections` call anywhere in `api.ts`/`teams.ts`/`collaboration.ts` — so the poll cannot simply be slowed. At 100 connections it is ~100 queries/s (fine). At the 1000 target it is 1000 queries/s through the 10-connection pool (`db/index.ts:7`) on the same 2 vCPU as Node — a quarter or more of the box re-checking access that has not changed — and any Postgres pause over 3 s disconnects everyone at once (`verification-unavailable`, active-access.ts:41).
**Fix.** Raise `intervalMs` to 15–30 s and make revocation explicit: where membership, file/project shares or passwords change (teams.ts `removeMember`, file-share.ts members/password, invitations) call `hocuspocus.closeConnections(fileId)` (present in `@hocuspocus/server` 4.7.0, `dist/hocuspocus-server.esm.js:1357`); the people kept out are gone at once, everyone else reconnects and re-authorizes.
**If we skip it.** Fine at 100; a few hundred users turn the box into a polling machine and the first slow query shows up as a mass disconnect.

## Should fix

### 4. The short-link collision retry checks the wrong error field
**What this is.** `shortCodeOf` (`file-share.ts:155-165`) retries with a new 7-letter code when Postgres answers `23505` (unique `files.short_code`, migration 0016).
**Problem.** Line 161 reads `e.code`, but drizzle 0.45.4 wraps every driver error in `DrizzleQueryError` with the Postgres error at `e.cause.code` (`node_modules/drizzle-orm/pg-core/session.js:41-66`, `postgres-js/session.js:33-69`, `errors.js:10-18`); `document-store.ts:32` in this same tree already reads `cause?.code`. So a collision rethrows and the Share dialog gets a 500 instead of a second try. Rare (one chance in ~3.5e12 per existing code), but the first pass's fix for this very line does not do what it says, and the pattern will be copied to a race that matters.
**Fix.** `const code = (e as { cause?: { code?: string } }).cause?.code; if (code !== "23505") throw e;` — or a three-line `pgCode(e)` helper used here and in document-store.ts.
**If we skip it.** Practically never fires; the cost is the next copy of this `.catch` guarding a real race (invitations, claims) that silently does nothing.

### 5. The public-read budget is skipped by a fake cookie
**What this is.** `http.ts:52-57` limits unauthenticated reads of `/api/share/*`, `/api/public/*` and scoped `/api/assets|fonts` to 10 000/h per IP — but exempts any request whose `Cookie` header matches `/session_token=/`.
**Problem.** The cookie is never verified: `curl -H 'Cookie: session_token=x'` is exempt. Behind it are the dear public routes: `/api/share/:id/preview` projects a file (preview.ts:6-8: 215 ms for 10k layers, cached only until the file changes) and `/api/public/videos/:token` rebuilds the whole Y.Doc per request (`video-shares.ts:44-45`, no cache).
**Fix.** Delete the exemption (signed-in users fit in 10 000/h), or exempt only after `freshSession`.
**If we skip it.** The budget protects nothing from anyone who read the code; one share link and a loop drain the single box's CPU.

### 6. The unread bell scans every workspace's threads once a minute per dashboard
**What this is.** `unreadThreads` (`comments.ts:141-173`), behind `GET /teams/:teamId/comments` (api.ts:1047-1051), called by every open dashboard every 60 s and on focus (`Dashboard.tsx:362-367`, `1674-1678`), and again by `markAllRead` (comments.ts:176-177).
**Problem.** Besides the team's threads it runs `elsewhere` (151-156): all `comment_threads` of all other teams where `userId = any(participants)` or `any(mentions)`. `comment_threads` has only its primary key (`db/schema.ts:544`; no index in `migrations/`), so this is a sequential scan of the whole table per call, then one `canOpen` per guest file (159). Small today; at 1000 users with a few dozen threads each it is a full-table scan tens of ms long, tens of times a second across open dashboards, plus `ensureIndexed` (142) decoding every stale document first.
**Fix.** One migration: GIN indexes on `participants` and `mentions`; and the bell can ride the presence stream (`presence.ts:72-76` already pushes `filesChanged`) instead of a timer.
**If we skip it.** Grows with users × threads; the bell becomes the slowest query on the box.

### 7. A chat save parses up to 64 MB of JSON on the main thread, every turn
**What this is.** `PATCH /api/chats/:chatId` (api.ts:1478-1491) takes `history`/`transcript` whole, up to `BODY_LIMITS.chat` = 64 MB (`request-budgets.ts:4`; chats.ts:19 says a save can be that big); `roomForChats` (chats.ts:20-23) caps only 2000 chats / 1 GiB per person per file. The panel resends the whole conversation after each answer (`agent/AgentTab.tsx:448-450`).
**Problem.** Measured on this Mac with Node 22: `JSON.parse` of an 8 MB chat body holds the loop 32 ms, of 64 MB 252 ms (+100 MB heap), followed by a jsonb UPDATE that rewrites the whole row and its WAL. A long agent session pays this on every answer; a hundred of them running at once means constant stalls of everyone's WebSocket traffic and gigabytes of jsonb churn an hour.
**Fix.** Lower the cap to what the panel needs (8 MB holds ~5 700 messages of 1.5 KB), or let the panel send the appended messages only (`history: { append: [...] }` → `history || $1::jsonb`).
**If we skip it.** Fine while chats are short; the first power users with hours-long sessions make everyone's cursors stutter.

## Nice to have

### 8. Open icon sets are parsed synchronously on the request path
**What this is.** `openSet` (`library.ts:103-121`): `readFileSync` + `JSON.parse` of a whole `icons.json`, kept for the 4 most recent prefixes (`KEEP = 4`, line 59); `/open/names` (406-411), `/open/:prefix/list`, `/open/svg*` all go through it.
**Problem.** Large sets (Material Symbols, MDI — I did not measure, their `icons.json` on npm is tens of MB) block the loop for hundreds of ms per parse, and with five or more sets in use across workspaces each request past the 4-entry cache parses again (the comments at 424 and 436 know). `/open/names` also returns every name of every installed set per call.
**Fix.** Split on install (`install`, 170-195) into `names.json` plus per-icon files read lazily; at least raise `KEEP` to the number of sets ever installed and parse in a worker.
**If we skip it.** One team browsing icons freezes everyone else's canvas for a moment.

### 9. Wiki search loads every chunk of the workspace into Node per query
**What this is.** `search` (`wiki.ts:215-247`) selects all `wiki_chunks` of the team (900-char text + 384 doubles each) and scores them in JS; `similarTo` (111-124) reads all heads on every write.
**Problem.** The allowed 3000 pages × up to 34 chunks (30 000 chars) is ~100k rows ≈ 400 MB per search on a 4 GB box; agents search while they work and the row fetch is not serialized (only the embedding is, `wiki-embed.ts:21-26`). The schema comment (`db/schema.ts:200`) already plans pgvector.
**Fix.** Until pgvector: filter by `projectId` when given, or keep each team's vectors in one `Float64Array` cache refreshed by `reindex`.
**If we skip it.** Fine for small wikis; a busy workspace turns each search into a 100 MB+ allocation.

### 10. `saveAsset` holds a pool connection and an advisory lock across the disk write
**What this is.** `assets.ts:91-105`: `db.transaction` → `pg_advisory_xact_lock` → `for update` → `writeFile` of up to 20–50 MB → insert.
**Problem.** The pool is 10 (`db/index.ts:7`). Ten uploads at once — an archive import loops `saveAsset` per picture (`import/archive.ts:93, 109`), or ten people pasting — hold every connection for the length of the writes; all other queries wait, including the guards (3 s → `verification-unavailable`, active-access.ts:41).
**Fix.** Write the `.part` file before the transaction; inside it only `rename` (a metadata call) and the insert, so the lock still orders save against `dropBlobIfUnused` but the connection is held for milliseconds.
**If we skip it.** Upload bursts become whole-server pauses and, past 3 s, mass WebSocket drops.

## Not checked
`ade-specs.ts`, `anthropic-fake.ts`, `import/cli.ts`, `transcript-lines.ts` beyond a glance, `queue-metrics.ts`; test bodies (only names and the first-pass results), `packages/e2e` beyond grep; `scripts/` other than backup/restore/manifest/migrate; Caddy and systemd files; migration SQL bodies other than 0000 and 0016; Hocuspocus and better-auth internals beyond the two greps above; the app's callers beyond the files named. No tests were run; the 8/64 MB `JSON.parse` numbers come from a standalone Node 22 script on this Mac, not the server.
