# module.build: 2026-10-09 — аудит архітектури всієї апки

Сесія Claude Code `matviiv-llm-wiki-68` (транскрипт `4c9a2808`), 2026-10-08 ніч → 2026-10-09. Репозиторій
`~/module.build`, `main` на `74ce9cd` → `d933b44` (під час аудиту інші сесії комітили).

Богдан: «Проведи загалом весь аудит всієї апки та всіх файлів. Всієї архітектури».

Як робилось: сім перевіряльників паралельно, лише читання (без правок, збірок, тестів і змін стану git/docker).
Ділянки: інфраструктура й розгортання; AI-чат і міст; тести, документація, робочий процес; архітектура даних фіч;
структура й якість коду; інтеграція з Penpot; наші форки Penpot (патч інтерфейсу й рендерера). Нічого не відтворювали
вживу — усі висновки з читання коду (форки — ще й `patch --dry-run` проти новіших тегів Penpot у тимчасовій теці).
Виняток — два неавтентифіковані запити `get-profile` (лише читання) від перевіряльника інтеграції.

Одну знахідку виправлено одразу (вона з'явилась через перейменування): у `docker-compose.yaml` додано `name: penpot`,
бо з теки `~/module.build` без `-p` compose брав назву проєкту `modulebuild` і підняв би порожній Penpot з новими
томами. Коміт `d933b44`, без push.

Після звіту Богдан: «Можеш все фіксанути. І підготовити продукт до проду і спільного використання», потім
«Зафіксуй все перед тим у wiki».

Нижче — звіти перевіряльників дослівно (англійською), заголовки зсунуто на рівень нижче.

## 1. Інфраструктура й розгортання

### module.build infrastructure audit (read-only, 2026-10-08)

Nothing was changed. The secret key value was never printed.

#### Map
- **Host:** a Mac running Colima (aarch64, 4 CPU, 6 GiB RAM, no swap, 40 GiB disk). All data sits in one sparse disk image, `~/.colima/_lima/_disks/colima` (21 GB used). The same VM also runs Onlook's Supabase stack (8 containers) and 3 staging frontends.
- **Compose project `penpot`:** frontend (nginx, `127.0.0.1:9001`), backend, admin-console, mcp, exporter, postgres:15, valkey:8.1, mailcatcher (`127.0.0.1:1080`), module-build-store (node:22-alpine, internal port 9010 only). All on one network, `penpot_penpot`. All `restart: always`. No resource limits. Healthchecks only on postgres and valkey. Logs capped at 10 MB × 3.
- **Data volumes:** `penpot_penpot_postgres_v15` 830 MB, `penpot_penpot_assets` 295 MB, `penpot_penpot_ai_store` 225 MB, `penpot_ai_store_flow` 37 MB (staging).
- **On the host:** the bridge (launchd, `127.0.0.1:9002`, Node from Herd, Playwright Chromium) and ComfyUI (`127.0.0.1:8188`).
- **Code:** on GitHub, `main` pushed (0 commits ahead). The build output, including a 45 MB patched Penpot 2.18.1 frontend, is committed to git.

#### Findings

**1. No backups of any data** — Critical
- Evidence:
  - No crontab, and no `pg_dump` or backup script anywhere in the repo.
  - `tmutil destinationinfo` says "No destinations configured".
  - The docs mention backups only as a cost line for a future server.
- Impact: `colima delete`, a corrupt VM disk, or losing the Mac wipes every account, design file, asset, Ref/Icon library and Flow image. Postgres already hit "No space left on device" once.
- Recommendation:
  - Every night, run `pg_dump -Fc` and tar the assets and ai-store volumes into a host folder outside the VM. Keep several copies and send one offsite.
  - Test a restore once and write the steps down.
  - On a server, use `pg_dump` plus provider snapshots. A snapshot alone is not a safe Postgres backup.

**2. The compose project name decides which data loads** — High
- Evidence: there is no top-level `name:` in the compose file. Run `docker compose config` in `~/module.build` without `-p` and you get `name: modulebuild`, with volumes like `modulebuild_penpot_postgres_v15`. Run it from `~/penpot` (the symlink) and you get `penpot`.
- Impact: one `docker compose up -d` without `-p penpot` starts a fresh, empty Penpot with new volumes. The real data looks lost and the two instances fight over port 9001.
- Recommendation: add `name: penpot` at the top of the file, or give each volume an explicit `name:`.

**3. Image tags float, but the patched build is pinned to 2.18.1** — High
- Evidence:
  - Images are `penpotapp/*:${PENPOT_VERSION:-2.18}`; mailcatcher is `:latest`; admin-console:2.18 is a develop RC4 build (already in open-issues).
  - `penpot-frontend/build.sh` and `render-wasm/build.sh` use `TAG=2.18.1` and bake the version tag read from the running container into the JS. `build.json` says `ours-2.18.1-1790845164`.
  - nginx serves our `/js/` and `main.css` over whatever image is running.
- Impact: a `pull` that brings 2.18.x:
  - gives `index.html` a different tag from the one built into our JS (the app compares the two);
  - runs our 2.18.1 frontend against a newer backend;
  - applies database migrations automatically.

  There is no backup to roll back to.
- Recommendation:
  - Pin images by version and digest (frontend is `sha256:e1eb4756…`).
  - Write an upgrade runbook: backup → bump version → rebase both patches → rebuild → test on staging → deploy.

**4. The Penpot flags are only safe while bound to 127.0.0.1** — High once exposed
- Evidence:
  - Flags: `disable-email-verification` and `disable-secure-session-cookies`; registration is on by default (not tested, to avoid creating an account).
  - All mail goes to mailcatcher, sent from `no-reply@example.com`.
  - `PENPOT_PUBLIC_URI` is `http://localhost:9001`, hard-coded in the compose file and the 4 staging scripts. The bridge also allows only that origin by default.
  - Telemetry is on (already TBD in open-issues).
  - Headers are only nosniff, Referrer-Policy, Permissions-Policy and `X-Frame-Options: SAMEORIGIN`. No HSTS, no CSP.
  - `/admin-console` sends you to the Penpot login (307). I couldn't check which accounts count as admin (the image has no shell).
  - `/mcp/sse` opened a session with no token; the mcp log shows `userTokenFp=<none>`. Whether such a session can drive someone's connected plugin is unverified.
- Impact: on a public domain, anyone can sign up straight away. The session cookie goes without `Secure`. Invites and password resets never reach anyone. The MCP and admin endpoints are open to the internet.
- Recommendation: a separate server env/override file that:
  - uses an `https` public URI;
  - drops both `disable-*` flags;
  - turns registration off (invites or OIDC only);
  - uses real SMTP and removes mailcatcher;
  - puts a TLS proxy (Caddy or Traefik) with HSTS in front;
  - limits `/admin-console` and `/mcp/*` by IP or extra auth, or blocks them;
  - settles telemetry.

**5. The bridge doesn't carry over to a team server** — High for deployability
- Evidence:
  - The launchd plist is outside the repo and hard-codes `…/Herd/config/nvm/versions/node/v22.22.3/bin/node`.
  - It listens on `127.0.0.1:9002` and keeps chats in `~/.module.build`.
  - Chromium sits in `~/Library/Caches/ms-playwright` (1.3 GB), and it uses each designer's own `claude` login.
- Impact:
  - Every designer would need a checkout, Node, a logged-in `claude`, Chromium, and `AI_CHAT_ORIGINS` set to the server origin.
  - An https page talking to `ws://127.0.0.1` may hit browser local-network prompts (untested).
  - The bridge's limits are good: `--tools ""`, `--strict-mcp-config`, only `mcp__penpot__*` tools allowed. But the remote browser deliberately opens localhost and LAN addresses (`bridge/browser.mjs:45`). On a shared domain, an XSS on that origin could steer each designer's Chromium into their home or office network.
- Recommendation: make API-key mode the server default, or ship the bridge as a one-step installer that writes the plist using `which node`. Restrict LAN addresses when the origin isn't localhost.

**6. ComfyUI only works on this Mac** — Medium
- Evidence: `COMFY_URL` defaults to `host.docker.internal:8188`. The compose file sets neither `COMFY_URL` nor `extra_hosts: host-gateway`. `/flow/run` has no per-user limit.
- Impact: on Linux, Flow reports ComfyUI as down. On a team server, one person can fill the GPU queue.
- Recommendation: set `COMFY_URL` explicitly. Decide between a GPU host and the BFL API. Add a per-person job limit.

**7. Staging frontends share production and have drifted** — Medium
- Evidence:
  - The scripts attach to the production backend and database and mount `penpot_penpot_assets` read-write.
  - "Use the test account only" is a convention, not enforced.
  - Running now: `penpot-frontend-flow` and `penpot-ai-store-flow` from `~/penpot-minimap` with pre-rename paths (`plugins/ai-chat`, `ai-chat-inject.conf`). Today's script would create `module-build-store-flow` and never remove `penpot-ai-store-flow`.
  - `penpot-frontend-figma` runs from `~/penpot-figma-paste`. `-variables` is exited and `-stage` is created but never started.
  - All of them are `unless-stopped`, so they come back on every Colima start, and their logs are not capped.
  - Each script copy-pastes the flag string, `enable-prepl-server` included.
  - Tests also run against the live instance; test data is part of the 0.75 GB database.
- Recommendation: one shared env file for the flags, `--log-opt max-size` on the containers, a list/prune script, and a separate test database on any server.

**8. The prepl server is turned on for no reason** — Medium on its own, worse if exposed
- Evidence: `enable-prepl-server`. The backend listens on 6063 at `::ffff:127.0.0.1` only (`/proc/net/tcp`). The port is not published and other containers can't reach it.
- Impact: today it's open only to someone with a shell in the backend container. But it's an unauthenticated Clojure REPL with full control of the backend and database. One `PENPOT_PREPL_HOST` mistake on a server would expose it.
- Recommendation: remove the flag from compose and the 4 staging scripts.

**9. ai-store operational gaps** — Medium/Low (beyond the recent hardening)
- Evidence:
  - Node runs as PID 1 with no init and no SIGTERM handler, so `docker stop` waits 10 s and then kills it. Writes still inside the 300 ms save delay are lost.
  - It runs as root, has no healthcheck (though `/health` exists), and keeps all state in memory, so it can run only one copy.
  - Nothing is ever cleaned up: `flow/` is 118 MB (139 images), 153 thumbnails, and `file-types.json` keeps entries for deleted Penpot files. Refs can be up to 60 MB each with no per-person quota.
- Recommendation: `init: true` plus flushing pending writes on SIGTERM, `user: node`, a healthcheck, a periodic cleanup checked against Penpot, and this volume in the backup.

**10. No monitoring, health checks or capacity planning** — Medium
- Evidence:
  - The frontend's `depends_on` has no health conditions, and the backend's `/readyz` is unused.
  - There are no memory limits. The backend uses 1.3 GB, and the VM has 3.7 of 5.9 GB in use with no swap.
  - The Supabase stack in the same VM publishes 54321–54323 on `0.0.0.0`, so it's reachable from the LAN (another project, but the same VM).
  - Colima doesn't start on its own after a reboot (no launchd job); the bridge does.
- Recommendation: healthchecks, a memory limit for the backend JVM, a separate Colima profile for module.build, and an uptime check plus disk alert on a server.

**11. Docs and disk upkeep** — Low
- Docs:
  - Both the repo and wiki setup pages still say the secret key is "in the compose file". It's in `.env` (mode 600, git-ignored, required by `:?`). I confirmed it was never committed.
  - The repo setup page doesn't mention module-build-store.
  - The wiki still says `penpot-ai-bridge.log` and `~/penpot/plugins/ai-chat-src`.
  - There is no backup, restore, upgrade or recovery runbook anywhere.
- Disk:
  - The bridge log isn't rotated: the old `penpot-ai-bridge.log` is 587 KB, the new log is 31 KB after 5 h.
  - Caches: `~/.cache/penpot-frontend` 4.0 GB, `penpot-render-wasm` 3.5 GB, Playwright 1.3 GB.
  - The VM's Docker disk is 21/40 GB (55%); images take 20 GB, 2.5 GB of it reclaimable.

**Single points of failure:**
- the Mac and its single VM disk;
- ComfyUI on the Mac;
- one bridge per Mac;
- one ai-store process;
- one backend.

None has a written recovery procedure.

#### What is solid and should be kept
- Everything published is bound to `127.0.0.1`: 9001, 1080 and all staging ports.
- Log caps on the compose services, added after the full-disk incident.
- Secret handling: `.env` with mode 600, git-ignored, never in git history, and a `:?` guard so compose won't start without it.
- prepl listens on loopback inside its container.
- The bridge's limits: no built-in tools, strict MCP config, only Penpot tools allowed, origin allowlist.
- Atomic tmp+rename writes everywhere, and the build swaps folders only after a successful build.
- The build output is committed, so a server needs no Clojure, Rust or Emscripten toolchain.
- nginx falls back to stock Penpot when our build is missing, and looks up ai-store per request, so Penpot starts even with the store down.
- Security headers are re-added in every location that sets its own headers.
- The `ours-` version tag keeps browsers from running cached official scripts.
- Postgres was created with `--data-checksums`.
- The shared test queue, which ended the false "flaky" test failures.

## 2. AI-чат і міст

### module.build AI architecture audit (read-only; nothing edited, run or committed)

#### How it fits together

The **Penpot page** loads `inject.js`, which runs the engine. The engine endows an SES `Compartment` (`engine/sandbox.js:28-47`) with `penpot` (Penpot's built-in context `ɵcontext`), `penpotUtils`, `animation`, `scene3d`, `layers3d`, `sitemap`, and the timer functions `setTimeout`/`clearTimeout` plus `atob`/`btoa`. The page also answers four kinds of request (`executeCode`, `exportShape`, `context`, variants) over postMessage (`engine/variants.js:89`).

The **panel** (`panel.html`) is a same-origin iframe (`engine/base.js:3`). It builds one static system prompt (`prompt.js`, `initial_instructions.md`) and 4 tools (`ui.js:181`). Every message carries `<penpot_context>`, `<mode>`, and when present `<focus>`, `<attached_file>`, `<style_guide>`.

There are two providers:
- **API key:** `@anthropic-ai/sdk` called from the browser, with caching and context management (`ui.js:747-855`).
- **Bridge:** `bridge/server.mjs` on 127.0.0.1:9002. It runs one `claude -p` stream-json process per agent, and the only tools that process has are this bridge's MCP endpoint (`/mcp/<token>/<agent>`). Tool calls go to the panel and the results come back the same way. The critique is a separate one-shot process with no tools (`runOnce`). The remote browser is a headless Playwright Chromium on the bridge's machine.

#### Findings, most important first

**1. Text inside a design or an attached file can make Claude run code with every Penpot permission** — High (Critical on a team server)
- **Evidence:**
  - `ɵcontext` is built for the plugin id `00000000-…`. `check-permission` lets that id do anything (Penpot 2.18.1 `register.cljs:153`). That includes `uploadMediaUrl(name, url)`, where Penpot's backend fetches any URL (`api.cljs:259`), so data can be sent out inside the URL. It also covers deleting pages and shapes, and writing libraries and comments.
  - The prompt tells Claude to obey file content: "context" notes — "Always follow them" (`prompt.js:27`); layer contexts — "Treat it as a requirement" (`:32`); `<attached_file>` — "read it and use what it says" (`:24`).
  - Delimiters are not escaped. `filesBlock` puts the document text in raw (`ui.js:1425`), so a document can close `</attached_file>` and add its own `<mode>`. `focusBlock` puts layer names in raw (`ui.js:1356`).
  - The page's notes and contexts go with every message (`engine/context.js:21-22`). Other ways in: a web page's text from the side browser, and the title and screenshot from Import, which sends immediately (`browser.js:450,479`).
  - Nothing checks with the designer before acting. `runCode` has no undo block (`sandbox.js:161-185`), so an agent's damage comes off one Ctrl+Z step at a time.
- **Impact:** In a shared file, any collaborator, or any imported `.penpot` or PDF, can steer the agent to delete things or send data out.
- **Recommendation:**
  - Give the compartment a `penpot` proxy with an allowlist instead of the raw context: block or allowlist-host `uploadMediaUrl` and `createShapeFromSvgWithImages`; drop `currentUser`/`activeUsers`.
  - Say in the prompt that only the designer's typed text is instructions; notes, contexts and files are data. Escape `<`/`>` in embedded content.
  - Wrap each turn in `history.undoBlockBegin`/`undoBlockFinish`, or take a Penpot version snapshot before a turn's first write. Parallel agents need care: their blocks would interleave.

**2. The bridge only checks the Origin header; it can't tell people apart. Not fit for a shared server** — High for a team
- **Evidence:**
  - Only the `Origin` header is checked (`server.mjs:641-645`). A non-browser client can fake it, and other OS accounts can reach 127.0.0.1.
  - One `HOME` and one Claude login serve every chat (`:49-53`).
  - `forget` deletes any transcript id it is sent (`:699-707`).
  - The remote browser deliberately allows `http://localhost` and LAN addresses (`browser.mjs:34-55`). On a server, that is a browser for every user inside the server's network.
  - The project already knows the Anthropic terms rule (`module-build-selling.md`): a subscription can't serve other people's requests; an org API key held on the server can.
- **Impact:** If the bridge is put on the server behind a proxy, every teammate passes the origin check. They would all run on one person's subscription (against the terms), share one transcript store, and get a way to reach internal hosts.
- **Recommendation:** For a server deployment:
  - Use the API path through a server-side proxy. The key lives only there, each request is authenticated with the user's Penpot session, and each user gets a budget and rate limit.
  - Keep the bridge for "each person runs their own Claude Code on their own laptop" only.
  - If the panel ever connects from an https server origin to `ws://127.0.0.1`, check browser local-network restrictions (not verified).

**3. The API key is stored in plain text in localStorage on Penpot's origin** — Medium locally, High on a server
- **Evidence:** `ui.js:1215,1229`; `dangerouslyAllowBrowser` (`:794`). `browser.js:57` already reads the same `ai-chat-settings` key, which shows any same-origin script can.
- **Status:** Already listed in open issues as "TBD".
- **Recommendation:** Covered by finding 2 — move the key to the server proxy.

**4. The stop/file guard has holes** — Medium
- **Evidence:**
  - `setTimeout` is endowed with no guard (`sandbox.js:30`).
  - A call's guard state is cleared when it returns (`:183`).
  - `animation`, `scene3d`, `layers3d` and `sitemap` reach `globalThis.ɵcontext` directly (`site/api.js:16`, `pen3d/api.js:9`, `pen3d/layer-api.js:9`, `animate.js:42`), so they skip `guardedPenpot` entirely.
  - `ɵcontext` is shared by the whole page (`sandbox.js:155`).
- **Impact:** A timer callback, or a sitemap/3D call made by "stopped" code, can still change the file — or a different file opened later. This contradicts the open-issues claim that hung code no longer changes the file after the timeout.
- **Recommendation:**
  - Give each agent a tracked `setTimeout` and clear its timers on stop or file switch.
  - Build the four extra APIs on the agent's guarded `penpot`.

**5. The Claude CLI version isn't pinned and nothing checks its output format** — Medium
- **Evidence:**
  - `CLAUDE_BIN="claude"` comes from PATH (`server.mjs:27`). `~/.local/bin/claude` is a symlink to `versions/2.1.295` and was re-pointed on 2026-10-08 at 23:12 (auto-update).
  - The bridge depends on many flags (`:160-171`, `:472-481`), the `control_request` interrupt (`:305`), and the event types `system/init`, `stream_event` and `result` (`:243-275`).
  - Lines that don't parse, and unknown events, are dropped silently (`:90-95`).
  - There is no watchdog on a whole turn. The tests use a fake `claude` (README:1205).
- **Impact:**
  - A renamed flag shows the designer only "exited with code 1. Check the bridge log".
  - If the format drifts, the panel shows "Thinking…" forever.
- **Recommendation:**
  - Spawn a pinned, versioned binary path and turn auto-update off for it.
  - At bridge start, run `--version` plus a one-turn handshake check and show the result in the panel's status.
  - Add an inactivity timeout per turn.

**6. Nothing limits how much one turn can spend** — Medium
- **Evidence:**
  - The API loop is `while (!run.aborted)` (`ui.js:797`). The bridge passes neither `--max-turns` nor a budget flag.
  - Max mode means effort `xhigh`, at least two screenshot reviews, and a critique on the *chat model* — Opus by default (`ui.js:1200`, `:862`).
  - Running 3 variants triples all of that, and each variant may start its own critique process.
- **Impact:** On an API key this is real money; on a subscription it eats the usage limit.
- **Recommendation:**
  - Cap the iterations per turn.
  - Run the critique on Sonnet.
  - Show tokens and cost per turn (the API path has `usage`).

**7. Every request carries a lot of prompt and context** — Medium/Low
- **Evidence:**
  - The system prompt is about 54 KB, roughly 13–14k tokens: 26.8 KB from `prompt.js` plus 27.6 KB from `initial_instructions.md`.
  - About 21 KB of that is feature docs sent on every request whatever the file is: Animation, 3D, Sitemap, Nodes, 3D layers and the 3D quality bar (`prompt.js:34-62,75-84`).
  - `<penpot_context>` is sent again in full with every message. Worst case is about 180 KB: 30 notes × 2 KB, 30 layer contexts × 2 KB, and 40 sitemap notes × 1.5 KB (`notes.js:237-241`, `layer-context.js:15`, `site/model.js:252`).
- **What softens it:** Caching works on both paths — `cache_control` on the system prompt and at the top level, plus clearing old tool results past 80k tokens (`ui.js:751-766`).
- **Recommendation:**
  - Build a system prompt per `fileType`/`pageType`. It stays the same within a file, so it still caches. Or move the feature docs behind a lookup tool like `penpot_api_info`.
  - Send notes and contexts only when they changed, the way `styleBlock` already does.

**8. Stored chats and privacy** — Medium/Low
- **Evidence:**
  - Transcripts take 100 MB in 43 entries under `~/.claude/projects/-Users-bogdanmatviiv--module-build-chats/`, with screenshots stored as base64.
  - IndexedDB keeps the rendered HTML (images as data URLs) and the API history. Chats are keyed by `fileId` only (`chats.js:73`), not per Penpot user.
  - Deleting a Penpot file leaves its chats and transcripts behind. Nothing cleans up automatically except Claude Code's own transcript expiry, which then shows the "session_lost" notice.
  - The user's name goes to Anthropic with every message (`context.js:20`).
  - Screenshots of designs leave the machine on both paths.
- **Impact:** For client work under NDA, the subscription path follows the consumer plan's data settings, while the API is under commercial terms.
- **Recommendation:**
  - Add a retention setting.
  - Clean up chats when a file is deleted.
  - Separate chats per Penpot user.
  - Write down the data path for clients.

**9. The API docs have drifted from Penpot 2.18.1** — Low
- **Evidence:**
  - `api_types.yml` was copied on 2026-10-03 and is missing `waitForLayoutUpdate`, which Penpot 2.18.1's `index.d.ts:1364` has.
  - The extra APIs are described only in prompt prose, and no test checks that prose against the code. Today every exported member is named, except `scene3d.selection`, which never appears as a call.
- **Recommendation:**
  - Generate `api_types` from the pinned `index.d.ts`.
  - Add a build check, like `check-names.mjs`, that every key of each `export const api` appears in `prompt.js`.

**10. Small bridge hardening items** — Low
- `/mcp` doesn't check the `Host` header. A DNS-rebinding attack would still need the token.
- Nothing caps how many agents or processes one session can start.
- There is no `uncaughtException` handler, so one bug restarts the whole bridge and loses every session.

#### On the tool design
One `execute_code` tool plus typed facades (`animation`, `scene3d`, `sitemap`) is the right balance — it is the same design as Penpot's MCP. Errors reach Claude cleanly: `throwValidationErrors=true` (`sandbox.js:98`), `formatError`, and results truncated at 40 KB with a hint to return less. What's missing is safety, not expressiveness: the capability allowlist and per-turn undo/snapshot from finding 1.

#### What's solid and should be kept
- **Bridge isolation:** `--tools ""`, `--strict-mcp-config`, `--setting-sources local`, `--allowedTools` limited to the MCP tools, a custom system prompt, and a fixed working folder. The MCP token sits in a 0600 file, not on the command line, and the scratch folder is 0700.
- **The turn protocol:** turn ids, `seq` and replay, tool timeouts whose message says "check the file before retrying", and pending tool calls failed when the process exits.
- **Guards:** `checkFile`, plus the guarded `penpot` that refuses stopped code (fix the holes, keep the idea).
- **Caching-friendly prompt layout:** a static system prompt with the changing blocks in the user message; the style guide sent once; caps on the context; the 500 KB API docs loaded lazily through `penpot_api_info`.
- **API-path care:** `context_management`, images scaled to 2000 px, handling of `max_tokens` cut-offs and refusals, and `block_binding` so an updated prompt doesn't break saved chats.
- **Rendering:** chat text is escaped before markdown is applied (`renderMarkdown`), so model output can't inject HTML into the Penpot origin.

## 3. Тести, документація, робочий процес

I audited QA, docs and workflow without changing anything: no edits, no state-changing git, no tests run. Findings below, most important first.

### Findings

**1. run-all silently skips tests, including the newest resume test** — High
- Evidence: `run-all.mjs:19` decides a test is "old-style" with the regex `/from "\.\/lib\.mjs"/`. `chat-resume.mjs:21` loads lib.mjs with `await import("./lib.mjs")`, so it is wrongly skipped. That test (14 checks) covers the feature merged on 2026-10-08.
- The other 11 old-style tests:
  - all hardcode the live `http://localhost:9001` and never take the lock (`dividers.mjs:9`);
  - 10 of 11 always exit 0, even when a check fails (`dividers.mjs:33` prints "FAILED" and stops there);
  - 6 never delete the file they create (dividers, main-menu, no-flash, page-switch, resize-canvas, zoom-pill);
  - all save screenshots to `.` by default.
- Impact: 12 of 100 candidate tests can never fail a run, and running one by hand touches the live Penpot outside the queue.
- Recommendation: detect lib.mjs use with `/["']\.\/lib\.mjs["']/`. Move the 11 onto lib.mjs (most are 34–99 lines), or delete them.

**2. The suite is never green, so new failures hide among the known ones** — High
- Evidence: summaries in session transcripts read 62/63, 55/56, 49/50, 51/55. The three known failures are not marked anywhere in code.
- `animate-scale.mjs:7` needs `WASM=1 GPU=1`, but it doesn't import `_webgl.mjs` and run-all doesn't set them. So "Nothing to export" is a misconfigured run, not a product bug (the wiki gotcha at line 557 says the same).
- `animate-curves.mjs:81` asserts `bar.gap === 8` while the UI is now 4px. The expectation was left stale instead of updated or the UI reverted.
- run-all also depends on things outside the repo:
  - `browser.mjs` and `browser-start.mjs` load example.com and iana.org;
  - `smoke`, `focus` and `layout` send a fake key to the real api.anthropic.com and expect a 401;
  - `flow.mjs` runs without `--no-run`, so it needs ComfyUI with FLUX on :8188 and waits up to 240 s (`flow.mjs:267`). That queues jobs in your own ComfyUI.
- Recommendation:
  - Fix the stale expectations the same day the UI changes.
  - Move absolute-ms benchmarks (`animate-scale`'s 7 budgets) into an opt-in perf lane that is skipped without `GPU=1`.
  - Add a `KNOWN_FAILING` list or `expectFail()` in lib.mjs that names the owner, so run-all reports "new failure" separately from "still failing".
  - Mock example.com and Anthropic with `context.route`, and run flow with `--no-run` by default.

**3. No CI, and no `npm test`** — High
- Evidence: no `.github/` folder. `package.json` has only a `build` script. origin/main equals main, so pushes go unchecked.
- Recommendation, from cheapest up:
  - `node check-names.mjs && node build.mjs`, then `git diff --exit-code plugins/module.build`. This also proves the committed build matches the source.
  - Node-only tests: `bridge-resume` (21 checks, fake claude), `bridge-capture` (3 checks).
  - New unit tests (see 4).
  - Nightly: the official compose in Docker plus 5–10 SVG-canvas smoke tests (smoke, boot, layout, tabs, popups, figma-paste, sitemap) with a seeded test account.
  - One blocker: `lib.mjs:20-22` reads `.test-account` at import time, so even Node-only tests crash without it. Read it lazily, or allow `PENPOT_TEST_EMAIL` / `PENPOT_TEST_PASSWORD` env vars.

**4. No unit-test layer for pure logic** — Medium-High
- Evidence: every test is Playwright end-to-end except 2 bridge tests. The model files are pure, with few or no DOM references:

| File | Lines | Exports | DOM references |
|---|---|---|---|
| `site/model.js` | 273 | 31 | 0 |
| `animate/model.js` | 795 | 71 | 0 |
| `flow/model.js` | 177 | 15 | 0 (only `crypto` for ids) |
| `pen3d/model.js` | 243 | 11 | 0 |
| `figma-paste/build.js` | 622 | 1 | 0 |
| `image-edit/adjust.js` | 137 | 6 | one canvas at line 121 |

- The only direct import is `animate.mjs:22`. Its 14 Node-side model checks (lines 57–120) only run inside a 93-check WebGL run that needs a live Penpot.
- Where unit tests pay off most:
  - `animate/model.js`: keys, easings, `stateAt`, CSS output;
  - `flow/model.js`: `canWire` (blocking loops), `planRun`, `keyOf` caching;
  - `figma-paste/build.js`: snapshot tests against a recording stub of `P`, using the 7 existing clipboard fixtures plus `plugin-card.json`;
  - `pen3d/model.js`: `normalize`, `insideItself`;
  - `adjust.js`: `adjustPixels` on small arrays;
  - `ai-store` routes: 1,491 lines with no direct test.
- Use `node --test` (no new dependency). Each file should run in under a second.

**5. Coverage gaps** — Medium
- **API-key provider:** only the 401 from a fake key is tested. The real path (streaming, tool calls, the history it keeps) is never run; the docs still say "Через API-ключ справжня розмова не перевірялась". A mocked SSE route for api.anthropic.com would cover it.
- **Renderer:** WebGL is the product default (README:1086), but the default run-all uses SVG (the test account keeps `renderer: svg`, README:1154). Only 5 files force WebGL through `_webgl.mjs`, and only 10 read `GPU`. WebGL behaviour is therefore checked only when someone remembers `WASM=1 GPU=1`.
- **Viewer / View mode:** only `pen3d-view.mjs:78` opens `#/view`.
- **Browsers:** Chromium only; there are 0 Firefox or WebKit launches.
- **No test at all:** `figma-plugin/code.js` (Copy to Penpot). In `ai-store`, `library.mjs`, `links.mjs` and `opensets.mjs` are reached only through e2e tests (`icon-sets` touches one).
- About 72 of 125 src/bridge files are never named by any test. That proxy is weak because e2e tests are named by feature, but it includes `sources.js` (736 lines), `engine/sandbox.js` (sandbox escape), `chats.js` and `prompt.js`.

**6. Shared state and isolation** — Medium
- One account (`ai-chat-test@example.test`) is shared by every session.
- The staging frontends share the live backend, database and assets volume (`frontend-flow.sh:3-5`, `frontend-wasm.sh:4`), so "staging" is a different frontend, not a different database.
- `sticky.mjs:85` writes the profile's theme and restores it in `finally`, but run-all's SIGKILL 30 s after a timeout skips that.
- Staging containers use `--restart unless-stopped` and keep whatever checkout started them. Right now :9041 (`penpot-frontend-flow`) serves `~/penpot-minimap/plugins/ai-chat`, a merged, pre-rename build.
- Port registry: the scripts use 9021/9031/9041/9061; 9011, 9051, 9072/9073/9075 are known only from prose.
- Recommendation: a `scripts/ports.md` table (or a `frontend.sh <name> <port>` script that refuses a taken port), a `frontend-*.sh stop-all`, and a second test account for theme or profile changes.

**7. Documentation drift and onboarding** — Medium
- `README.md` (1,286 lines) has no table of contents and no architecture overview at the top. Commands start at line 1259, and line 1286 is a single 3,499-character bullet.
- Spot checks that are wrong now:
  - Queue folder: README:1271 says `module.build-tests.queue`, the code uses `penpot-ai-tests.queue` (`lock.mjs:21`).
  - README:1103 names `nginx/ai-chat-*.conf`; the files are now `module.build-*.conf`.
  - The "Pieces" engine list omits 9 of the 42 parts in `src/engine/` (theme, query, people, site-ask, mode-switch, hover, image-edit, color-rows, styles). It also says `engine.js` is "only the list of the parts", but it imports about 25 feature modules too.
  - 36 test files are never mentioned in the README.
- `docs/` claims to be a copy of the wiki but is a 2026-10-04 snapshot:
  - it says "27 headless tests" (there are 100 candidates);
  - it never mentions Pen 3D, Sitemap, Animate, render-wasm or ai-store;
  - each page is 2–10× shorter than its wiki version (gotchas: 152 vs 783 lines);
  - 6 wiki pages are missing entirely.
  - The wiki itself still has old paths (`module-build-testing.md:11`, `~/penpot/plugins/ai-chat-src/test/`).
- Onboarding: the setup steps exist only in Ukrainian (`docs/module.build-setup.md`). There is no `.env.example`, no `.test-account` template (its `email: …` / `password: …` format has to be read from `lib.mjs:22`), no launchd plist template, and no `npx playwright install` step. Paths are hardcoded to `~/module.build`. First run is realistically half a day.
- Recommendation:
  - Make `docs/` a generated export or delete it and link the wiki.
  - Add a one-page English `CONTRIBUTING`: setup, test account, staging, test lanes.
  - Turn the test list into a table, split by lane.

**8. Committed build output** — Medium
- Evidence:
  - 217 of 360 commits touch `plugins/ai-chat` or `plugins/module.build`; 36 are build-only commits;
  - e0013d7 alone is +38,506/−38,476 lines in 19 files;
  - the 10 MB `render-wasm.wasm` has 6 versions in history and `main-workspace.js` is 7 MB;
  - the pack is 53.5 MiB after 6 days.
- The plugin build has no provenance (no source commit in any build.json), unlike `penpot-frontend/build.json`.
- Pros: the live Penpot serves straight from main, rollback is a checkout, and staging can mount a worktree's build.
- Cons: chunk-hash conflicts between branches, history growth, unreadable diffs, and no proof the build matches the source.
- Recommendation: keep it if you want the simplicity, but write a source hash into a `build.json`, check it in CI (item 3), and move the wasm and Penpot builds to Git LFS or release assets.

**9. Branch and worktree hygiene** — Low
- All 18 non-main branches are fully merged (0 ahead, 63–319 behind). All 7 worktrees sit on merged branches, 63–237 commits behind; 6 still have the pre-rename `ai-chat-src` layout. Together they take about 3.3 GB, including roughly 300–430 MB of node_modules each.
- There are 11 merge commits (an integration branch, `fix/all`), even though the stated discipline is fast-forward.
- Recommendation: `git worktree remove` the merged ones, delete merged branches after each merge, and add a "list stale" step to the session close-out.

**10. Failure reporting and runtime** — Low-Medium
- Output goes to the console only, with no JSON or JUnit file. Page errors are cut to 10 (`lib.mjs:333`). Screenshots from every session overwrite each other in one temp folder, and no Playwright trace is kept on failure.
- Runtime: the per-file times in transcripts (from 2026-10-07, mixed runs, so approximate) add up to about 22 min for 65 files. With 89 runs today, expect 30+ min serial, plus however long other sessions hold the queue. The slowest are animate-scale 224 s, renderer-default 131 s and animate 118 s.
- Recommendation: run-all should write `results.json` and keep screenshots and traces per failing file in a folder per run.

### What is solid and should be kept
- **`lib.mjs` contract:** any failed check or page error fails the process, test files are deleted even on SIGTERM, there is a list of known-harmless errors, and `ignoreErrors` is explicit.
- **`lock.mjs` queue:** first come first served, cleans up stale tickets, and lets two suites alternate file by file. It removed most of the flakiness caused by parallel sessions.
- **Fake-claude fixtures** for the bridge (`fixtures/bridge/fake-claude.mjs`): fast, real Node-only protocol tests.
- **Checks that compare counts or relative values instead of times** (`slides-speed` counts exports; `smooth-zoom` checks what the page actually received), and the documented way to reproduce a flaky test under CPU load.
- **`check-names.mjs` in the build**, and the build swapping into place only after it succeeds.
- **Real Figma clipboard fixtures** and the `AI_CHAT_BUILD` override for testing a worktree's build.
- **Perf budgets written down with measured numbers** (README:1053–1076).
- **Clear commit subjects** and consistent co-author lines (350 of 360).

## 4. Архітектура даних фіч

I found ten issues. The worst three: originals kept for image edits get deleted by Penpot's media clean-up; two people starting the same sitemap, Nodes or 3D page at once can split its data in two; and a Nodes file copy depends on the original file for all its pictures. Everything below comes from reading the code. I ran no tests and didn't reproduce any of these issues. Paths are relative to `~/module.build/plugins/module.build-src/src` unless they start with `ai-store/`, `bridge/` or a Penpot path; Penpot sources are at `~/.cache/penpot-frontend/src/penpot`.

### Inventory

"PD" = shared plugin data. Penpot's PD schema is just "map of string to string" with no size limit (`common/.../types/plugins.cljc:21-26`). All PD survives export/import and opening in stock Penpot; stock Penpot shows only empty pages or a hidden 1×1 "carrier" rectangle.

| Feature | Where | Write unit | Checks and limits | Version | Notes |
|---|---|---|---|---|---|
| Page/file type | page `aichat/pageType`, file `aichat/fileType`, plus a copy in `ai-store/file-types.json` | one value | none | none | a copy is unmarked in ai-store until first opened |
| Board | page PD `aiboard`: `el:<id>` and `file:<id>` (image as a dataURL) (`board-app.jsx:56-74`) | per element, merged with `reconcileElements` | none; deleted elements and images are never pruned | none | no carrier shape |
| Sitemap | carrier "Sitemap data", `aisite`: `project`, `page:`, `space:`, `note:`, `ctx:` (`site/store.js`) | per key; `project` holds all globals | normalizers plus LIMITS; whole change checked before writing (`:119-149`); 300-page limit only in `site/api.js:159`, 12 context files only in UI (`site-app.jsx:1105`) | none | |
| Nodes | carrier "Nodes data", `aiflow`: `node:`/`edge:`; pictures in `/data/flow/<file>/<id>.png` | per node | checked on read only, written raw (`flow/store.js:88`) | none | picture found by `result.file` |
| 3D scene | carrier "Pen 3D scene", `ai3d`: `obj:`, `scene`; old copy left on the page | per object | strict checks; untrusted data dropped (`pen3d/store.js:89-98`) | none | |
| 3D layer | shape `ai3d/layer` {file, page, team, view, hash} plus an image fill (`pen3d/layers.js:8-10`) | per layer | — | none | other file read via `get-file` |
| Animate | layer `aianim/blocks`, `aianim/keys`; board `aianim/scene` | whole list per layer | clamped values, MAX_SCENE | none | moves and copies with the layer |
| Variables | Penpot tokens (stock format) plus board `shared/modes` (`penpot-2.18.1.patch:478`) | per board | renames re-pin boards in one commit (`:941-965`) | stock | |
| Image edits | shape `aichat/imageEdits` {picture id: {original, edits}} (`engine/image-edit.js:190-199`) | whole map per shape | — | none | |
| Notes | board shape `aichat/note` | one value | — | — | |
| Chats | IndexedDB `ai-chat` keyed by fileId: html, history, session ids (`chats.js:4-21`); transcripts in `~/.claude/projects/…module-build-chats` (`bridge/server.mjs:52`); API key in localStorage (`ui.js:73,1229`) | per chat | — | IndexedDB v1 | per browser, never in the file |
| ai-store | `recent.json` (100 per person), `file-types.json`, `thumbs/`, `library.json` with `refs/`, `icons/`, `opensets/` (one copy for everyone), `flow/` | whole JSON file rewritten | body caps (60 MB per reference image, 40 MB per Nodes picture) | none | |

### Findings

**1. The originals behind image edits get deleted** — High
- **Evidence:** after an edit, the original media id is referenced only inside the PD string (`image-edit.js:195-199`). Penpot decides which media is in use from fills, strokes, image metadata and `:media` only (`common/.../files/helpers.cljc:647-654`), so the original looks unused. The id-remapping step used on duplicate and import (`relink-refs`, `:656+`) remaps fill ids but not the `imageEdits` keys.
- **Impact:** once Penpot's clean-up runs, Reset and re-editing fail, so the "non-destructive" edit becomes destructive. After duplicating or importing a file, the sliders come back at 0. (Penpot's backend isn't in the local checkout; this follows from the shared helper.)
- **Fix:** keep the original referenced by a real fill — for example a second fill at opacity 0 on the same layer — and point to it by fill position rather than by media id.

**2. Two carriers can be created at once (split data)** — High
- **Evidence:** the carrier is created on the first write (`site/store.js:39-55`, `flow/store.js:38-54`, `pen3d/store.js:55-75`), and each tab remembers its own carrier id (`carriers` Map). A new sitemap writes a Home page automatically 600 ms after it opens (`site-app.jsx:353-361`), and other people's edits take about 5 s to arrive.
- **Impact:** two editors each make a carrier and each sees only their own edits. After a reload, one carrier's data is silently orphaned. The auto-Home can also be created twice.
- **Fix:** on read, merge every carrier found on the page; on write, use one fixed carrier (lowest id) and fold the extras into it.

**3. Writes to a page that isn't open, handled four different ways** — Medium-High
- **Evidence:** Penpot only logs an error for a shape-PD write to a page that isn't open (`frontend/.../plugins/shape.cljs:1170`, `utils.cljs:296-300`). It throws only while the agent's code runs (`engine/sandbox.js:98`).
  - Nodes queues such writes in memory, so they are lost if the tab closes (`flow.js:316-320`, `:444`).
  - The sitemap writes to whatever page is open now and ignores the page its window shows (`site.js:159-166`).
  - The board writes page PD, which Penpot allows.
  - The other stores assume the open page.
  - The three carrier stores are near copies, and there are two separate undo-grouping helpers (`pen3d/store.js:133`, `animate/store.js:76`).
- **Fix:** one shared data layer — `store(ns, carrierName)` — that binds each write to a page id, makes the inactive-page check throw, merges duplicate carriers, checks data on write, and adds a version field and size accounting. That would also fix #2 and #8 and part of #4.

**4. Board pages store images inside the file, grow forever and fill Penpot's undo** — Medium-High
- **Evidence:**
  - Images are base64 dataURLs in PD, and deleted elements and images are never removed (`board-app.jsx:59-73`).
  - The image path used by Claude and paste (`boardAddImage`, `:847`) has no size cap.
  - Each changed element is written as its own change outside any undo group, and each change goes onto Penpot's undo stack (`data/plugins.cljs:251-259`), which holds 50 entries (`workspace/undo.cljs:79`).
  - Undoing page PD wipes the key outright (noted in `pen3d/store.js:5-11`).
- **Impact:**
  - File size, every saved version and every save of that page grow with every image ever added.
  - Moving 50 elements pushes the whole undo history off the stack.
  - A Penpot Ctrl+Z on a design page can wipe board elements while the board still shows them; they then disappear on reload. (Not tested.)
- **Fix:**
  - Move images into Penpot media, referenced by a fill on a hidden shape, or into ai-store.
  - Prune deleted elements after N days.
  - Write board saves outside Penpot's undo, or as one grouped step.

**5. Links between files point at file ids** — High
- **Evidence:**
  - In a copied Nodes file, new pictures are filed under the original's id (`flow-app.jsx:563`). Reading them requires access to that original (`ai-store/flow.mjs:288-291`).
  - 3D layers point at `file`/`page` ids (`pen3d/layers.js:50-75`).
- **Impact:**
  - If the original is deleted or not shared with someone, the copy's pictures return 404.
  - Import into another instance leaves these links dangling.
  - ai-store data is not in `.penpot` exports, and the PNGs of deleted files are never cleaned up.
- **Fix:**
  - Copy pictures into the copy's own folder the first time it's opened.
  - Bundle them into exports.
  - Add a clean-up pass that removes data for files Penpot has deleted.

**6. ai-store permissions** — Medium (High if the server is on the internet)
- **Evidence:**
  - The Ref and Icon libraries are one copy for everyone. Any signed-in person can hard-delete icons or whole sets, empty the trash, or remove open-source sets (`ai-store/library.mjs:400,453,469`).
  - Each reference's `addedBy` name falls back to the email and is sent to everyone (`ai-store/server.mjs:86`, `ai-store/library.mjs:258,312`).
  - Thumbnails and file types can be written by anyone who can merely read the file (`ai-store/server.mjs:123-147`).
  - Reading file types needs no access check (`:197-198`).
  - Registration is not disabled and email checks are off (`docker-compose.yaml:27`).
- **Fix:** scope the libraries per team, check roles, make deletes soft, and drop email from what's sent.

**7. ai-store durability** — Medium
- **Evidence:**
  - Saves are delayed 300 ms, then written to a temp file and renamed (atomic), but not forced to disk (`ai-store/server.mjs:57-68`).
  - Everything sits in one process's memory.
  - Thumbnails, file types and Nodes pictures grow without limit.
  - No backup of the `penpot_ai_store` volume exists or is documented.
  - Running two copies of the store would overwrite each other's files.
- **Fix:**
  - Back up the volume.
  - Garbage-collect against Penpot.
  - Move to SQLite before any multi-host setup.

**8. Last write wins on large keys** — Medium
- **Evidence:**
  - Sitemap `project` holds all globals; the merge only fixes stale copies in the same tab (`site/store.js:124-132`).
  - A Nodes node holds both the typed text and the run result.
  - Animate rewrites a layer's whole list of animations.
- **Impact:** two people editing different globals, or the same node or layer, within about 5 s: one edit is lost.
- **Fix:** split into smaller keys — `global:<id>`, `node:<id>:result`, per-animation keys.

**9. No schema versioning** — Low-Medium
- **Evidence:** readers drop what they can't parse (`site/store.js:83`), and the normalizers drop unknown fields.
- **Impact:** an older tab that rewrites a key erases fields a newer version added.
- **Fix:** add a `v` field; keep unknown fields when rewriting.

**10. Privacy** — Medium
- **Evidence:**
  - Client documents attached to a sitemap (up to 120k characters × 12 files) live in the file, so every member sees them, and so do exports and saved versions. Possibly view-only share links too (not checked).
  - Their openings go to Claude from every page of the file (`site.js:321-333`).
  - Chats with screenshots stay in IndexedDB with no time limit and stay after the file is deleted.
  - The API key is plain text in localStorage, readable by any script on the Penpot address.
  - When Claude Code has cleaned up a transcript, the chat silently starts a new session (`bridge/server.mjs:200-202`).
- **Fix:** add retention rules, keep client documents out of exports, and tell the user when a chat lost its memory.

### Solid, keep it
- One key per element, node or object, with Excalidraw's merge for board elements.
- Treating PD as untrusted input (`pen3d/store.js:84-98`).
- Sitemap changes are all-or-nothing (`site/store.js:120-122`), and grouped into one undo step.
- Animation data travels with its layer.
- Variables stored in stock token format, with boards re-pinned in the same commit as a rename.
- A visible "Missing global section" when a global is gone (`site/model.js:183`).
- In ai-store: atomic temp-file-and-rename saves, access checks through Penpot's own API, the protection against fetching local addresses (`ai-store/links.mjs`), SVG cleaning, and Nodes jobs that carry on after a reload.

## 5. Структура й якість коду

I audited the code read-only: nothing was edited, built or tested. My only scripts were throwaway import-graph, unused-export and in-memory esbuild metafile scripts in the scratchpad. All paths below are relative to `/Users/bogdanmatviiv/module.build/plugins/module.build-src/`.

### Architecture map

- **Host bundle (`inject.js`)**: 762 KB minified, 243 KB gzip, one IIFE loaded on every Penpot page. `src/engine.js` first imports the host halves of the features for their side effects (board, pen3d/*, flow, site, webgl, animate, dashboard…). It then re-exports 43 `engine/*` parts, which import each other through `../engine.js`. That barrel makes the 30 parts one import cycle, by design. Features never import `engine.js`.
- **Iframe apps, one esbuild bundle each**:
  - React: board (Excalidraw), site, flow (React Flow), animate panes.
  - Plain JS: pen3d (three.js), chat `ui.js`, slides, browser.
- **Boundaries**:
  - Host ⇄ frame, same-origin: direct calls on globals, either way (`win.siteApp.load()` ↔ `parent.aiSite.write()`).
  - Host ⇄ frame, postMessage RPC: chat, slides, animate.
  - Panel ⇄ `bridge/server.mjs`: WebSocket.
  - Claude's code: runs in a sandbox (SES Compartment) with `animation`, `scene3d`, `layers3d` and `sitemap` APIs (`engine/sandbox.js:41-47`).
- **Data**: shared plugin data in 6 namespaces.
- **Imports**: outside the engine barrel the graph has only one other cycle (`animate-pane.jsx` ↔ `animate/curves-pane.jsx`).

### Findings

**1. No shared core: infrastructure is copied or parked inside features** — High
- Evidence:
  - The accessor `const penpot = () => globalThis.ɵcontext` is written out 36 times (80 references to that private global).
  - The carrier-shape store is copied almost line for line in `pen3d/store.js:17-75`, `flow/store.js:14-64` and `site/store.js:15-63`. Only the namespace and shape name differ.
  - The undo-step wrapper exists about 7 times: `pen3d/store.js:133`, `animate/store.js:78` and `:96`, `engine/notes.js:115`, `engine/image-edit.js:193`, `auto-layout.js:125/159/190/363`, `figma-paste.js:125`. Only some handle nesting.
  - flow and site borrow `oneStep` from `pen3d/store.js`.
  - The file-type registry lives in `pen3d/types.js` but flow uses it. `menu` and `penpotIcon` live in `board.js` (13 files import it).
  - Four nearly identical overlay-frame controllers (`board.js:175`, `flow.js:114`, `site.js:73`, `pen3d.js:102`) have already drifted: `append` vs `after`, flush vs no flush.
  - `'workspace__workspace-viewport'` appears 23 times in 19 files.
  - There are 4 HTML-escape helpers; `engine/styles.js:60` doesn't escape `'`. There are 5 id generators.
- Impact: every fix has to be made N times, and the copies diverge. The root cause: features load before the engine and can't import its barrel, so shared code has nowhere to live.
- Recommendation: add an acyclic `src/core/`, imported directly with no barrel. It would hold `penpot()`, `q()` and selectors, `undoStep`, `carrierStore(ns, name, {prefix→normalize})`, `overlayFrame()`, `menu`, `esc`, `newId` and the RPC helper. Start with the three stores (~150 lines removed).

**2. Three transports between frames, none typed or versioned** — High
- Evidence:
  - The postMessage RPC is written 3 times (`ui.js:83`, `animate-pane.jsx:29`, `slides.js`) with different semantics. `ui.js` uses `crypto.randomUUID` on purpose, so a remounted panel can't take a late answer meant for the old one. `animate-pane` uses `String(nextId++)`.
  - About 21 `globalThis.ai*` and 19 `window.*` globals carry the APIs. `board-app.jsx` exposes 14 separate `window.board*` functions; site, flow and pen3d each expose one object.
  - Iframes reach into parent internals: `board-app.jsx:21` uses `parent.globalThis.ɵcontext` to write the file itself, and `parent.document` is used in `board-app:1166`, `site-app:1605` and `animate-pane:141`.
  - Every call is guarded with `?.` (`win?.siteApp?.load`). A renamed method, or a frame left from before a rebuild, does nothing and reports no error.
  - Test hooks (`aiHover`, `aiImageEdit`, `aiPreview`, `aiTickPerf`, `aiWasm.state`, `__figmaPaste`) share the namespace with production APIs.
  - The bridge message types are bare string literals on both sides (`bridge/server.mjs`, `ui.js:891-1211`).
- Recommendation:
  - One contract module per boundary (JSDoc typedefs plus method-name constants) and one RPC helper.
  - One registry object (e.g. `parent.moduleBuild.site`).
  - Board writes go through the host, as site and flow already do.
  - A build id exchanged on "ready", with a stale frame reloading.
  - Test hooks moved under `__mbTest`.

**3. Data layer: three storage strategies, uneven validation, no versioning** — High
- Evidence:
  - The 6 namespaces are string literals spread over about 15 files. `"aichat"` alone holds `pageType`, `fileType`, `layout`, `context`, `imageEdits`, `note` and `look`, with the constant redeclared in 8 files.
  - Strategies: a carrier shape (pen3d, flow, site); keys on the user's layers (animate, notes, image-edit, layer context, auto layout); keys on the page (board). Keys on the page is exactly what `pen3d/store.js:6-11` documents as breaking Ctrl+Z.
  - `site/model.js:40` has full `LIMITS`. `flow/model.js:80` spreads `n.data` unchecked and accepts any truthy id. `board-app.jsx:40-50` keeps raw Excalidraw JSON with no normalize step.
  - Board images go in as `file:<id>` data URLs with no size cap and are never deleted (`board-app.jsx:66-71`).
  - No record carries a schema version. Forward compatibility is "skip what fails" (`site/store.js:83`); single settings keys silently fall back to defaults.
  - Read-side `try` differs: per key in site, none in flow.
- Recommendation: a `core/plugin-data.js` registry (namespace, key, owner); the `carrierStore` factory from #1; a `v` field on every record now; byte budgets per feature; board moved onto a carrier with normalize and image garbage collection.

**4. Penpot coupling is scattered** — Medium-High (upgrade risk)
- Evidence:
  - 242 references to 63 hashed `main_ui_*__*` class names in 44 files, plus 386 `[class*=…]` selectors.
  - Class prefixes redeclared, e.g. `sources.js:15`, `dashboard.js:28`, `icons-page.js:23`.
  - 5.8k lines of patches against 2.18.1.
  - No runtime check of the Penpot version; only `wasm-hook.js:20` knows it.
- Recommendation: one selector table, plus a test that every selector still matches on the dashboard and in the workspace. A version check that turns off the injection, with a visible notice, when Penpot doesn't match.

**5. Name check skips JSX; no types anywhere** — Medium
- Evidence: `check-names.mjs:20` filters on `/\.js$/`, so the 5 JSX files (6,862 lines, 18% of the code) are never checked. The codebase has 0 JSDoc blocks.
- Recommendation: run `tsc --allowJs --checkJs --noEmit --jsx react-jsx` in `build.mjs`. It covers what check-names does, JSX included. Add `@penpot/plugin-types` for `penpot()`.
- Where types pay most:
  1. the frame contracts from #2;
  2. record shapes and the return types of `normalize*`;
  3. the sandbox APIs, whose docs in `prompt.js` are written by hand: generate them, or test that the names match the `api` keys;
  4. the bridge protocol.
- Tests: the pure "no DOM" model modules deserve fast unit tests. Only 1 of 107 test files imports a module (`animate/model.js`); the rest run against a live Penpot.

**6. Large files mixing concerns** — Medium
- Evidence:
  - `site-app.jsx` `App()` is one component of 1,186 lines (259–1445) with 18 `useState` and 13 `useEffect`.
  - `ui.js` holds config, RPC, tools, DOM, rendering, two providers (743–891 and 891–1211), chats and the composer.
  - `animate.js` has 41 module-level `let`s and includes the Claude API, unlike pen3d and site, which have `api.js`.
  - `animate-pane.jsx:1839` exports its UI kit back to `curves-pane.jsx`, which makes the import cycle.
  - `Flow()` is about 640 lines and `TimelinePane` about 600.
- Recommendation: `ui/providers/{api,bridge}.js`, `ui/render.js`; site hooks (`useSiteView`, `useSiteSync`) plus subcomponents; `animate/api.js`; `animate/ui-kit.jsx` plus `rpc.js` to break the cycle.

**7. Swallowed errors** — Medium
- Evidence: 134 empty `catch {}`, 128 of them with no comment on or above the line, plus 33 `.catch(() => {})`, out of 308 `try` blocks. The 38 `console.warn` calls use 6 different prefixes (`[ai-chat]`, `AI Chat:`, `[flow]`…).
- Impact: errors that are expected (Penpot proxies on removed shapes) look the same as real bugs.
- Recommendation: `core/log.js` with `ignore(reason)` and `warnOnce(tag, err)`, swallowed errors counted in a debug mode, and a lint rule that requires a note on every empty catch.

**8. Build hygiene** — Medium
- Config and maps: 7 `build()` calls with copied options. Pen3d hard-codes `minify: true` and ignores `AI_CHAT_NO_MINIFY`. There are no source maps (0 `.map` files), so stack traces from `inject.js` are unreadable.
- Duplicated code in the output: react-dom (127 KB) is bundled 4 times (flow, site, animate, board). pdf.js and mammoth (~735 KB) are emitted twice (`chunks/` and `site/chunks/`). js-yaml (46 KB) ships in `inject.js` and `ui.js` to parse one front-matter block (`styles/index.js:7`) that the build could parse ahead of time.
- `inject.js` mixes dashboard pages (~160 KB) and workspace features on every page.
- Reproducibility: the output depends on whether local `dist/` folders exist ("else the copy already shipped"). The 71 MB output, including a 45 MB frontend and a 10 MB wasm, is committed (301 files). The build writes `api_types.json` into `src/`.
- Dependencies: `esbuild` sits in `dependencies`; the bridge's `ws` and MCP SDK share the browser bundles' `package.json`; no `engines`/`.nvmrc`.
- Recommendation: one shared base config; one multi-entry build for the iframe apps (shared React chunk); `metafile` plus size budgets; external source maps; `inject.js` as ESM split by route; generated files in `gen/`; a separate package for the bridge.

**9. Comments and docs drift; naming** — Low-Medium
- Comments have gone stale: `engine.js:23`, `build.mjs:145` and `site.js:7` say the sitemap uses React Flow, but `site-app.jsx` doesn't import it (the metafile shows react-dom and its own code only).
- The README's part list is missing 8 of the 43 engine files.
- `engine/panel.js:4` imports `./styles.js` directly, and `styles.js` isn't in `engine.js`: the one break of the import rule.
- The README is 1,286 lines, with one "what each covers" line thousands of characters long.
- Code names differ from product names (flow = Nodes, site = Sitemap). Names from before the rename stay in saved data and settings: the `aichat` namespace, 21 `ai-chat-*` localStorage keys, `AI_CHAT_*` env vars, `{aiChat:true}`.
- Duplicate file names: `slides.js` vs `engine/slides.js`.
- Recommendation: put each feature's host half and app in its folder (`site/host.js`, `site/app.jsx`), README per folder, alias the persisted names in the registry.

**10. Polling outside the central tick** — Low-Medium
- Evidence: 27 `setInterval` loops, 10 of them at 250 ms (`pen3d.js:297`, `flow.js:481`, `site.js:307`, `board.js:845`, `layer-context.js:251`…). Each reads Penpot proxies and skips the timing that `engine/tick.js` (500 ms) records in `tickPerf`.
- Recommendation: register them with the tick, or with a core scheduler that pauses on hidden tabs and times each part.

**11. Dead code** — Low
- About 28 exports are referenced nowhere else. A few are unused even in their own file: `pen3d/store.js` `hasCarrier`, `fonts-page.js` `fontsPage`, `pen3d/layer-ui.js` `layerUi`.
- There are no TODO/FIXME markers and no leftover feature flags.

### What is solid and should be kept

- **Import discipline**: outside the engine barrel the graph is acyclic, and features depend only downward. The `engine.js` load-order list plus check-names keeps order explicit; 29 of 30 engine parts follow the rule.
- **Models and stored data**: pure model modules shared by host and frames. Plugin data is treated as untrusted and normalized on read (reasoning at `pen3d/store.js:84`). The carrier-shape design for step-by-step undo is documented.
- **Build safety**: build into a temp folder, then an atomic swap. The Excalidraw recolour plugin fails the build when upstream changes. Lazy chunks for the SDK, API docs, pdf/mammoth, encoders and the Figma worker, with a "reload" message for stale chunks.
- **Theme and sandbox**: one source for the theme (`theme/palette.js` makes both host and pane CSS). A hardened sandbox with one `api.js` per feature.
- **Upstream code**: vendored grida with a licence and an update script. Penpot patches kept as files, each with a README.
- **Comments**: they explain why. They are worth keeping, but they need the drift fixes from #9.

## 6. Інтеграція з Penpot

I audited this read-only: no edits, no state-changing git, no tests, no servers. One exception to your rules: I sent two unauthenticated `get-profile` POSTs to compare Penpot's two API paths. That call only reads and changes nothing. Other sessions committed while I worked (HEAD went from 74ce9cd to d933b44), so line numbers are as I read them.

### Integration map

- **Delivery (nginx):** `module.build-map.conf` adds `boot.js` (blocking) and `inject.js` (deferred) to `/index.html` only. `inject.js` is one IIFE bundle. `engine.js` imports about 25 feature modules, then the 38 `src/engine/*` parts in a fixed order. `start.js` drives a 500 ms `tick()` plus a MutationObserver on the whole document.
- **Forked frontend:** `location ^~ /js/` and `/css/main.css` serve our file first, else Penpot's (`module.build-inject.conf:44`). If `build.json` exists, the `ours-` prefix goes into `?version=` and `penpotVersionTag` (lines 15–19). The patch covers 36 files in 94 hunks; 3 of those files are in `common/`, which the stock backend also uses.
- **Renderer:** `/js/render-wasm.js` → `wasm-hook.js` → our build only when the version tag matches `BUILD.penpot`, otherwise Penpot's. The Rust patch is 11 files / 91 hunks, 52 of them in `render.rs`. `webgl.js` wraps 12 required and about 20 optional `_…` exports, plus `GL.registerContext`.
- **Runtime hooks:**
  - `globalThis.ɵcontext`: 80 references in 44 files, with 26 separate copies of `const penpot = () => globalThis.ɵcontext`.
  - Penpot DOM: 163 distinct `[class*=/~=]` CSS-module selectors, used 534 times in 55 files. The biggest groups are `main_ui_workspace_sidebar` (70), `right_header` (59), `left_header` (38) and `tab_switcher` (35). Also 16 `data-testid` selectors and 3 English `aria-label`s.
  - CSS: about 580 `!important`, 53 of them `display:none !important`.
  - Keyboard: 47 key listeners (35 in the capture phase) and 61 `stopImmediatePropagation`. `engine/shortcuts.js` re-sends keys with a faked `keyCode`/`which` for Mousetrap.
  - Network: three stacked `window.fetch` wrappers (`dashboard.js:157`, `renderer-default.js:41`, `webgl.js:156`). 11 RPC commands go through 5 separate `rpc()` helpers plus raw fetches, all on `/api/rpc/command/`. Penpot 2.18 itself uses `/api/main/methods/` (`repo.cljs:189`).

### Findings

**1. The forked frontend has no version check, and the Docker images float** — Critical
- **Evidence:**
  - Compose uses `penpotapp/*:${PENPOT_VERSION:-2.18}` (docker-compose.yaml:106, 157, 217), a moving minor tag, while `build.sh` pins `TAG=2.18.1`.
  - nginx serves our JS whenever `build.json` exists and never compares its tag with the image.
  - On a tag mismatch Penpot reloads once per 30 s, then simply doesn't start (`main.cljs:122-126`, `config.cljs:124-157`).
  - The renderer has a version check (`wasm-hook.js:24`); the frontend has none. Only `test/fresh-js.mjs` would notice.
- **Impact:**
  - A routine `docker compose pull` that brings 2.18.2 leaves a blank page.
  - Rebuilding takes the new container's tag (build.sh:19), which hides the symptom but runs 2.18.1 ClojureScript, including the patched token schema in `common/`, against a newer backend. That is silent version skew.
  - The same outage follows if Penpot reformats `penpotVersionTag = "` in index.html, because the sub_filter then does nothing.
- **Recommendation:**
  - Pin exact versions or digests for all Penpot images.
  - Bake the fork and our plugin into a `FROM penpotapp/frontend:2.18.1` image, so the versions match by construction. Failing that, turn on `ours-` only when `build.json.tag` equals the image version.
  - Script the upgrade: bump both TAGs, re-apply the patches, run `run-all.mjs` against `PENPOT_URL`.

**2. One failing part stops the rest of the tick, and Penpot shows our errors as its own** — High
- **Evidence:**
  - `tickParts()` (tick.js:124-185) runs about 30 parts in sequence. `timed()` (line 97) and `tick()` have `finally` but no `catch`.
  - A throw in an early part skips `mount()` (the chat), `place()`, and the file-switch block with `stopAllCode()` (line 171). That block is the only place file-to-file switches are caught (`panel.js:179` only covers leaving the workspace). Agent code from the previous file then keeps editing the newly opened file.
  - Uncaught errors from our timers and observers reach Penpot's window handler. It shows its generic error banner and emits an audit event (`errors.cljs:693-744`). A part that throws on every tick re-flashes the banner twice a second.
  - A top-level throw in module N leaves modules 1…N-1 applied, including CSS that hides Penpot's controls, and N+1… missing.
  - 134 empty `catch {}` and 28 `.catch(() => {})` keep other failures fully silent. There is no health indicator.
- **Recommendation:**
  - Wrap every tick part, timer and observer in a `guard(name, fn)`: catch, log once with a `[module.build:<part>]` prefix, turn the part off after N consecutive failures, and show "N parts off" in the panel.
  - Detect file changes first in the tick, or from Penpot events.

**3. No single list of the Penpot internals we use; most selectors fail silently, a few badly** — High
- **Evidence:**
  - `RIGHT` is redefined in 10 files; `workspace__workspace-viewport` appears in 19.
  - CSS-module names come from Penpot's file paths, so any upstream move or rename breaks them. The `?.` guards make features disappear quietly.
  - **Worst cases:**
    - `viewportEl()` (canvas.js:6) gates `inWorkspace()`, so a rename means no chat.
    - `bootCheck` needs `main_ui_workspace_top_toolbar__toolbar` (skeleton.js:62). Without it an opaque skeleton covers every file for 15 s (`BOOT_MAX`).
    - CSS hides Penpot's own controls (collapse button and History button, chrome.js:37/311, and the ⋮ menu) while the JS replacement may fail to attach, so the function is lost.
  - Three selectors depend on English labels ("Add page", "Add layout", "Remove layout").
- **Recommendation:**
  - We compile Penpot's UI, so add stable `data-mb="…"` attributes in the patch for the roughly 20 elements we restyle. A rename then fails at patch-rebase time, not at runtime.
  - Put everything else in one `penpot-internals.js`: selectors, one RPC helper, the wasm export list, the context accessor.
  - Add a canary test, `test/internals.mjs`, that checks each item against a live Penpot, and run it first after any upgrade.

**4. `ɵcontext` is private and only exists when a feature flag is on** — Medium
- **Evidence:** Penpot's plugin runtime creates it for the zero plugin id (`plugins-runtime/src/index.ts:34`), and only when the `plugins/runtime` feature is active (`plugins.cljs:41`).
- **Impact:** a flag change or a 3.0 refactor turns off AI, notes, slides, animate, 3D and sitemap at once.
- **Recommendation:** have the fork export our own handle unconditionally, and route all 26 copies through one accessor.

**5. The two customization strategies overlap with no rule between them** — Medium
- **In the fork:** Variables and modes, the F key, `#rrggbbaa`, font loading, branding, the renderer.
- **JS add-ons that rebuild Penpot's own panels:**
  - auto-layout (608 lines): hides Penpot's flex menu with CSS and draws its own, the same pattern you rejected for Variables.
  - image-edit (417): injects into the color picker.
  - fonts-page (529): hides Penpot's list and drives its hidden upload queue.
  - dashboard (593): watches Penpot's network calls.
  - History as a tab: clicks Penpot's buttons.
  - selection-title, layer-context.
  - The compact 14 px UI.
  - panel-heights: rewrites about 20 `100vh` rules with regexes at runtime.
  - css-tighten.
  - The last three restyle a `main.css` our build already compiles.
- **Direct overlaps:**
  - Color row: patched `color_row.cljs`, plus `engine/color-rows.js` intercepting clicks, plus image-edit inside the patched color picker.
  - Tokens tab: the patch replaces it, but `tooltips.js:10` labels `#tokens` "Variables" even without the fork.
  - Shortcuts: `shortcuts.cljs` and `engine/shortcuts.js`.
  - Font readiness: patched `api.cljs` knows exactly when fonts land, while `webgl.js:139-176` guesses from fetch URLs.
  - Branding: in three places (translations, cljs, nginx).
- **Assessment:** the old premise "JS works on stock Penpot, the fork is optional" no longer holds, because Variables data exists only in the fork.
- **Rule I'd propose:** anything that changes Penpot's own panels, CSS or keys goes in the fork. Canvas-overlay apps (board, sitemap, flow, 3D, animate), the chat and sandbox, and the renderer wrapper stay in JS.
- **Move first:** color-rows, the keyboard-layout fix, panel heights and compact UI (as SCSS), auto-layout.

**6. MPL and trademark: fine for you alone, not for anyone else** — Medium now, High before the team server or selling
- **Evidence:**
  - The repo is private, with no LICENSE or NOTICE.
  - The built JS has no source link.
  - `penpot-mcp-runtime.txt` is minified MPL code bundled without a header or a pointer to its source.
  - `penpot-plugin-styles.css` is a modified MPL file.
  - The new cljs files do have MPL headers.
  - The fork's README says "Penpot's logo stays" (penpot-frontend/README.md:102).
  - The login page and the dashboard organization row show Penpot's logo next to "module.build". The favicon and the link-preview image are Penpot's.
  - This contradicts the wiki's own selling research.
- **Recommendation:**
  - Publish both patches and the MCP-derived files with the MPL text and a "modified version of Penpot" NOTICE.
  - Add an About/Licenses link in the app and a THIRD-PARTY-NOTICES file (pdf.js Apache-2.0, Mediabunny MPL, the MIT libraries).
  - Replace the logo, favicon and preview image.

**7. Polling is spread out and partly outside the performance budget** — Medium
- **Evidence:**
  - Besides the tick (about 30 ms on the 4,521-shape page, per the README), the page runs about 24 more `setInterval`s, roughly 10 of them at 250 ms, none counted in `aiTickPerf`.
  - Four page-type checks (board, sitemap, flow, 3D) each read plugin-API proxies 4 times a second.
  - `board.js decoratePages` reads every page's plugin data, scans `[class*="sitemap__page-item-body"]` and reads `scrollWidth` every 250 ms.
  - About 10 always-on MutationObservers watch the whole document; compact-ui also reacts to every `style` change. On the SVG renderer every shape is a DOM node, so these see every edit.
  - 30 direct `querySelector('[class*=…')` calls bypass the cached `q()`, and `:has()` appears 30 times despite the README's rule.
  - Budgets are measured on WebGL only.
- **Recommendation:**
  - One scheduler with change flags driven by Penpot events.
  - One page-kind check.
  - A lint check for the README performance rules.
  - An SVG-renderer run of `animate-scale`.

**8. Smaller issues** — Low
- `renderer-default.js` writes `renderer: wasm` into users' server profiles and holds Penpot's `get-profile` for up to 4 s, twice.
- `^~ /js/` overrides Penpot's own nested `/js/` locations, so future upstream header changes would be skipped.
- The repo's `docs/` is stale: architecture says "≈5000 lines" against about 37.8k in src, and the decisions log stops at 2026-10-03.

### What is solid and should be kept

- **The renderer hook (`wasm-hook.js`):**
  - It checks versions and catches errors.
  - It falls back to Penpot's renderer and has a manual off switch.
  - The frontend patch never calls the renderer's new functions; JS checks for them first.
- **File format kept stock:** plugin data and the open token map mean stock Penpot can still open our files.
- **Build safeguards:**
  - `build.mjs` swaps the build in atomically, and `check-names.mjs` catches missing imports.
  - The `patch-base` guard protects the shared caches.
  - The `ours-` prefix plus no-cache headers keep browsers off stale files.
- **Performance tooling:**
  - The `q()` cache, `css-tighten` and `selection-cache`.
  - `aiTickPerf` and the heavy-file budget test.
- **Loading safeguards:** the skeleton's 15 s and 20 s timeouts, and `inject.js` removing it if the engine fails.
- **The test suite:** 107 tests that already run against another Penpot via `PENPOT_URL`, a ready-made upgrade harness.

## 7. Форки Penpot (патч інтерфейсу й рендерера)

### Fork architecture audit (read-only)

I only read and dry-ran. I made no edits or builds and touched no repo state. Upstream files were fetched into my scratchpad, and I ran `patch --dry-run` there. The two caches were checked with read-only diffs, and both match their committed patches.

#### Map of the two forks

**penpot-frontend** (2,632 added lines, 36 files). 1,856 of those lines (70%) are in 8 new namespaces: `variables.cljs` ×2, `tokens/modes.cljs`, `variable_bind`, `variable_modes` and their scss. The other 776 lines are edits spread over 28 upstream files, mostly the token core (`token.cljc`, `application.cljs`, `propagation.cljs`) and `render_wasm/api.cljs` + `api/fonts.cljs` (305 lines, font loading). There are 23 `[module.build]` markers, all in the font/api code; the Variables edits to upstream files carry none.

**render-wasm** (1,299 added lines, 11 files, no new files). 722 lines are in `render.rs` (52 hunks), 188 in `surfaces.rs`, 136 in `text.rs`, 135 in `main.rs`. It is well marked (78 markers).

The two forks don't depend on each other. The frontend patch calls only stock wasm exports. `src/webgl.js` checks whether our extra exports exist before calling them (`_set_modifiers_one_pass?.()`, `MOTION_EXTRAS`).

#### Findings

**1. Penpot version mismatches aren't caught, and builds can carry the wrong version label** — High
- Evidence:
  - `docker-compose.yaml` pulls `penpotapp/*:${PENPOT_VERSION:-2.18}`, a floating tag. The forks are built from 2.18.1, while 2.18.2 and 2.18.3 are already out (2.18.3 on 2026-10-06, with frontend fixes in `libraries.cljs`, `colorpicker/libraries.cljs` and `options.cljs`).
  - nginx serves our `/js/` whenever `build.json` exists and never compares its tag with the running Penpot.
  - After a pull, the version tag in index.html no longer matches our JS. Penpot's `main.cljs` then calls `throttled-reload` and never starts the app, so users get a blank page.
  - `build.sh` takes `VERSION_TAG` from the running container. A rebuild therefore gives 2.18.1 source the 2.18.3 tag. `wasm-hook.js` then sees `2.18.3 ≠ BUILD.penpot` and quietly drops our renderer.
  - Changing `TAG` in `build.sh` doesn't fetch the new source. It clones only when `src/.git` is missing, and never checks that HEAD equals `TAG`. It builds the old source and labels it with the new tag in both `build.json` files, which also defeats the wasm-hook check.
- Impact: a routine `docker compose pull` takes the app down. Following the README's upgrade steps then ships old code under a new label.
- Recommendation:
  - Pin the compose images to the exact version.
  - Have `build.sh` check `git describe --exact-match` against `TAG`, or keep one cache per tag.
  - Build the version label from `TAG`, not from the container.
  - Have nginx fall back to Penpot's own files when `build.json`'s tag differs from the container's.
  - Moving to 2.18.3 now is cheap: both patches apply with no failures.

**2. Variables data breaks when a stock Penpot app edits the file** — High
- Evidence:
  - Boolean and String bindings write `:visible` and `:text-content` into `applied-tokens`. Stock `attributes->shape-update` has no entry for them.
  - Stock `propagation.cljs` then calls `(action …)` on nil. The `assert` that would catch it is removed in release builds (`:elide-asserts true` in `shadow-cljs.edn`), so token updates fail for the whole file on any token or theme change.
  - Stock `create-font-family-text-attrs` takes `(first value)`, so a String bound to a font family produces a wrong font, and that gets saved.
  - Stock token updates apply the group's active theme to every shape, which overwrites each board's pinned mode. That gets saved too.
  - Our watcher re-applies tokens only after the local user's own edits (`(= :local (:source %))`), so the overwritten values stay.
- Where a stock app meets these files: a `.penpot` import into penpot.app or another stock instance; the nginx fallback, where with no build "Penpot runs as shipped" on the same database; and the outage in #1.
- The README's line "a stock Penpot … sees ordinary token themes and ignores them" holds only for viewing, since the values are already written into the shapes. No test covers stock compatibility or a `.penpot` round trip (none of the 27 checks in `variables-modes.mjs` does).
- Recommendation:
  - State in the docs where compatibility ends.
  - Add a test that exports a file and imports it into a stock 2.18 container.
  - Think about making the nginx fallback fail closed instead of serving stock Penpot.

**3. Moving to 2.19 or 3.x will be expensive, mostly because of the renderer patch** — High
- Dry-run results:

| Upstream version | Frontend patch | Renderer patch |
|---|---|---|
| 2.18.3 | applies cleanly | applies cleanly |
| 2.19.0-RC1 | 16 hunks fail in 12 files (`api.cljs` 2/8, `propagation` 2/6, `shortcuts` 2/2, `token.cljc` 1/7) | 30 hunks fail in 7 files (`render.rs` 20/52) |
| `develop` | `propagation` 4/6 fail | 35 hunks fail, `main.rs` included |

- Churn since 2026-07-01: 42 commits on `render.rs` (4,174 → 5,148 lines) and 51 on `api.cljs`.
- `develop` moved skia-safe from 0.93.1 to 0.153.3 (#12148, merged 2026-10-07). Expect Skia API changes in exactly the surface and paragraph code we patch.
- Upstream is landing work that overlaps ours: #11355 (plain text painted straight onto Current), #11980 (less GPU memory), #12030 (drag tiles per moved subtree). Some of our hunks become obsolete, and some conflict in meaning even where they apply.
- Rough estimate: 2.18.3 takes minutes, once #1 is fixed. 2.19 takes about 1 day for the frontend and 2–4 days for the renderer, including re-measuring each optimisation. 3.x on the new Skia is close to rewriting the renderer patch.
- Recommendation:
  - Keep a private Penpot fork with one commit per feature and rebase it with `git rerere`, exporting a patch series.
  - Move the renderer additions into new modules with thin call sites.
  - Mark every upstream edit.
  - Send the generic fixes upstream: the panic on a full tile cache, clearing under the clip, font fetch timeouts and non-2xx responses, and the empty layer per text.
  - Check upstream's ID-based `TokensStatus` (migration `0027-separate-tokens-status`, already in 2.19.0-RC1) against the Variables model.

**4. The MPL isn't met yet if module.build is distributed** — High if you sell or hand it out
- Evidence:
  - What's fine: all 8 new files carry MPL headers, and the patches are the full source of every changed file against a public tag. module.build's own code lives in separate files, so it can stay closed (MPL §3.3, "Larger Work").
  - What's missing: the repo is private (`gh`: `private`). There is no LICENSE or NOTICE file, and nothing in the app tells users where to get the source, which §3.2(a) requires for the shipped JS and wasm.
  - Provenance gaps: `build.sh` will build uncommitted cache changes with only a note. `build.mjs` ships whatever `dist/` holds without comparing it with the committed patch. The renderer's `build.json` records no patch hash at all.
  - The MPL grants no trademark rights (§2.3), and Penpot's logo is kept in the UI.
- Recommendation:
  - Publish the patches, or a public fork branch, for each release.
  - Add LICENSE/NOTICE and a "Source code" link in the app.
  - Record a patch hash in both `build.json` files, and have `build.mjs` refuse to ship when it doesn't match.
  - Review the use of the Penpot name and logo.

**5. The renderer uses about 4× the GPU memory for its atlases, and the fallback rarely catches a failure** — Medium
- Evidence:
  - The tile atlas and the document atlas both go to 8192² (up to 256 MiB each, against 64 MiB in stock). During animation, 3–6 extra view-sized surfaces are added on top.
  - The fallback (`Err(_) => max_texture_size`) only catches errors when the surface is created. In WebGL, running out of memory usually shows up later as a lost context.
  - Every measurement was taken on an M2 Max. The tests run in software rendering or with `GPU=1` on the same machine.
  - Upstream's #11980 cuts GPU memory, the opposite direction.
- Impact: integrated GPUs, Windows Chrome and Safari may lose the WebGL context.
- Recommendation: size the atlas from the viewport plus its ring instead of the maximum. Put the document atlas back to 4096 unless it's shown to help. Switch to Penpot's renderer automatically after a context loss. Test on low-end hardware.

**6. Builds aren't reproducible and nothing runs automatically** — Medium
- Pinned: the Penpot tag, Rust 1.91.0, emsdk 4.0.6, pnpm 12.5.1, upstream's lockfiles, and the Skia binaries URL.
- Not pinned:
  - Java (25.0.4 here), the Clojure CLI (brew) and Node 22.22.3.
  - The emsdk checkout (HEAD), the rustup installer and uv's Python.
  - `cargo build` runs without `--locked`, and `pnpm install` without `--frozen-lockfile`.
  - Maven dependencies go into the global `~/.m2`.
- Caches are 3.9 GB for the frontend (the README says ~1.5) and 3.5 GB for the renderer.
- There is no CI (no `.github`), and the tests need the live local stack.
- About 55 MB of built JS and wasm is committed to git. The pack is already 53.5 MB.
- Recommendation: build inside Penpot's own build image for that tag. Add a CI job that runs `git apply --check` against `TAG` and a nightly dry-run against the newest upstream tag. Keep built artifacts outside git.

**7. Board pins are stored by name under a generic plugin-data namespace** — Medium-low
- Evidence: pins live in `:shared/modes`, keyed by theme-group and theme names. Renames made outside the Variables UI orphan them: a token JSON import, the plugin API, or a stock app.
- Recommendation: use a namespace specific to module.build, and key pins by theme id with the name as a fallback.

**8. Re-applying tokens is whole-file work** — Low
- Evidence: when any board pins a mode, any local `:add-obj` or `:mov-objects` (for example, drawing a shape) re-resolves tokens and scans every page. `any-modes?` and `modes-in-objects` each walk every page.
- Recommendation: limit it to the affected subtree.

**9. Shared cache hygiene** — Low
- Evidence:
  - The frontend `patch-base` marker names `/Users/bogdanmatviiv/mb-server/...`, which is not in this repo's worktree list.
  - The render-wasm cache has no `patch-base` file.
  - Nothing locks against two builds running in the same cache at once.
- Recommendation: add a lock file and clear stale markers.

#### What is solid and should be kept

- Patches against a fixed tag plus a `build.sh diff` round trip: simple and easy to audit.
- The `patch-base` guard against one worktree's changes leaking into another's build. Both caches currently match their patches exactly.
- The two forks are separate. Renderer extras are detected before use, and there is a manual switch back to Penpot's renderer (`ai-chat-renderer`). `renderer.mjs` tests that Penpot's renderer takes over when ours fails.
- The Variables layer is mostly new namespaces and reuses Penpot's own token, theme and backend format. Values are written into the shapes, so a stock app shows them correctly at rest.
- The renderer care: `[module.build]` markers, measured before/after numbers in the README, dropping the atlas snapshot before writes, releasing viewport-pass surfaces and clearing the text-layout cache on context loss, evicting instead of panicking, and the pixel comparison of the one-pass render against tiles in `animate.mjs`.
- The cache-busting `ours-` version tag and its `fresh-js.mjs` test.
