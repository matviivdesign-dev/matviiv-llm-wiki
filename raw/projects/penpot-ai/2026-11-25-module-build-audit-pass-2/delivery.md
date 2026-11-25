# Аудит module.build-next, другий прогін — delivery

Джерело: read-only звіт агента-аудитора (Claude Code) по `~/module.build-next` main c58dea32, 2026-11-25, ~23:00. Дослівно, без правок.

---

# Delivery, second pass (main c58dea32, read-only)

Map: scripts/deploy.sh (new, 36729b4d) read line by line against the version that shipped five releases since 11-22 (fb8ebf69), plus ship.sh, backup.sh, backup-manifest.ts, restore.sh, smoke-prod.mjs, migrate.ts + migrations.ts, release-mac.sh, ship-test.sh, deploy-test.sh, test-app.sh, build-app.ts, persistence-postgres.ts, checks-passed.sh, first-owner.ts, security-secrets.ts, the three systemd units and timer, the Caddyfile, docker-compose.yaml, mac.yml, ci.yml, package.json scripts, the vitest/playwright configs, packages/e2e/fullstack-fixture.ts and the test names of fullstack/production/backup/migrations suites, README "Running/Deploy/Backups", the lockfile's install scripts; `sh -n`/`bash -n`/`node --check` on every script pass.
Checked and fine for the first run: `here` resolves to /usr/local/lib/module-build (ship.sh's tar keeps `scripts/`), `releases/LOG` exists since 11-22 so `prev` is set, `deploys/` is created by backup.sh's `mkdir -p` under umask 077, `backup-manifest.ts` runs from that path as root already (the nightly unit; the old `systemctl start module-build-backup` would have failed the five ships otherwise), `public/` has no `assets/` so the 30-day prune cannot hit fresh files, `serve` before `restart` is right because Caddy serves `dist` itself, migrations 0000–0038 contain no DROP/RENAME, drizzle applies pending migrations in one transaction so "migration failed" leaves the old schema. What is genuinely new on this run: `back()`, the direct backup call, the prune, and `npm ci` (package-lock.json changed between bad344fe and c58dea32).

## Must fix

**1. The install step is outside the rollback** — `scripts/deploy.sh:54` (`code_at`, :29-34).
What this is: `code_at "$sha"` checks out the commit and, when the lockfile changed, runs `sudo -u deploy npm ci`; npm ci deletes node_modules first, and the lockfile's install scripts fetch from the network (`@sentry/cli`, `esbuild`, `onnxruntime-node`, `@parcel/watcher` carry `hasInstallScript`). Only the migration (:55) and the ready check (:60) call `back()`.
Problem: a failed `npm ci` (registry or CDN unreachable, OOM beside the live server, which the unit's `OOMScoreAdjust=-800` protects at npm's expense) exits the script under `set -eu` with the checkout at the new sha and node_modules gone or half-built, while the old process keeps running from memory. Its next restart (`Restart=on-failure`, a crash, a reboot) brings up new code without modules or on the old schema: a crash loop, and nothing tried to go back. This first run takes exactly that path: the lockfile changed (`loro-crdt`, `zod` removed), so npm ci runs.
Fix: `code_at "$sha" || back "install failed"` on :54 (with finding 2's `back()`, prev's lockfile then differs from HEAD, so its `npm ci` runs again).
If we skip it: one registry hiccup during a lockfile release leaves the box one restart away from an outage, with no automatic way back.

**2. `back()` restarts the service even when the code could not be restored** — `scripts/deploy.sh:48-52`, called via `||` at :55 and :60.
What this is: `back()` = `code_at "$prev"; serve "$prev"; systemctl restart module-build; ready || true; exit 1`.
Problem: on Ubuntu's `/bin/sh` (dash, POSIX) a function invoked as the right side of `||` runs its whole body with `-e` suspended, so when `code_at "$prev"` fails (GitHub fetch, prev's npm ci) the function still runs `serve` and `systemctl restart`. In the "migration failed" case the old process was healthy; the restart brings up whatever is on disk (new code, or no node_modules) on the old schema. macOS's bash 3.2 stops at the failure, so a dry run on the Mac would not show it.
Fix: `if code_at "$prev"; then serve "$prev"; systemctl restart module-build; ready || true; else echo "could not restore $prev: service not restarted"; fi`.
If we skip it: the rollback turns a failed migration (site still up) into an outage.

**3. A rollback needs GitHub** — `scripts/deploy.sh:31` (`git_ fetch -q origin` inside `code_at`), used by `back()` (:50) and `rollback` (:69).
What this is: every `code_at` fetches origin before the checkout, also for `prev`, which is always local (it was checked out before).
Problem: a fetch failure (GitHub incident, deploy's SSH key or agent, DNS) aborts the rollback before the checkout, at the moment the one tool for a bad release is needed; `ship.sh:44`'s rollback after a failed smoke exits 1 the same way. The fetch runs as deploy via sudo with deploy's `~/.ssh` (fine today: the same line served the five ships).
Fix: `git_ cat-file -e "$1^{commit}" 2>/dev/null || git_ fetch -q origin` (a release still fetches the new sha).
If we skip it: the rollback depends on a third party being up.

## Should fix

**4. A dropped SSH session kills the deploy half-way** — `scripts/ship.sh:38` (and :44), `scripts/deploy.sh`.
What this is: deploy.sh runs inside the Mac's ssh session without a pty; when the Mac sleeps or Wi-Fi drops, sshd closes the pipes and the next write (npm ci's progress, an `echo`) gets SIGPIPE: the script dies wherever it is, after the checkout, between `serve` (:56) and `restart` (:59), or inside npm ci. A signal is not a failure, so no `back()` runs.
Fix: write the deploy's output to a file on the server and show it after: `ssh_ "sh /usr/local/lib/module-build/scripts/deploy.sh release $sha >/var/log/module-build-deploy.log 2>&1; s=\$?; cat /var/log/module-build-deploy.log; exit \$s"` (same for `rollback`). A disconnect then lets the deploy finish and leaves the log to read.
If we skip it: a laptop lid closed during a two-minute release is a half-applied release.

**5. Every release copies and hashes the whole data directory** — `scripts/deploy.sh:23-27`, `scripts/backup.sh:56-58`, `backup-manifest.ts:22-26`.
What this is: the per-release backup `cp -R`s `packages/server/data` (assets, blobs, videos, fonts…) and reads every byte again for SHA-256; five copies kept, beside the nightly's thirty full copies in the same `/var/backups/module.build-next`. A release never writes `data/` (the unit's `ProtectSystem=strict`; only code and migrations change), so this copy protects nothing the nightly does not.
Problem: time and disk scale with the data: at N GB about 2N GB of I/O per release on the 2 vCPU box beside the live server, and 5N GB of disk on top of the nightly's 30N. I could not measure N (`du -sh /opt/module.build-next/packages/server/data` first); past about a gigabyte this is the longest step of a release and the first thing to fill the disk the live Postgres shares.
Fix: a DB+env bundle for releases: in backup.sh `[ "${BACKUP_DATA:-1}" = 0 ] || cp -R "$DATA_DIR/." "$bundle/payload/data/"` and `BACKUP_DATA=0` in deploy.sh:24, with a comment that such a bundle is restored by hand (`pg_restore`) and is not for `restore.sh` (its verify wants `data/`).
If we skip it: releases slow down with the data, and the disk fills five times faster than the nightly alone would fill it.

**6. A smoke check that cannot run rolls back a good release** — `scripts/ship.sh:42-46`, `scripts/smoke-prod.mjs:14-23, 26, 33`.
What this is: any non-zero exit of smoke-prod.mjs triggers `deploy.sh rollback`. The script has no try/catch: a thrown `fetch` (DNS, TLS, Wi-Fi on the Mac), `chromium.launch()` without the browser for this Playwright version, or a navigation timeout exits 1 exactly like a broken site.
Problem: the healthy release is rolled back (old code on the newer schema) and the ship is reported failed; if the Mac's network was the cause, the rollback ssh fails too and the message still says "rolling back".
Fix: wrap smoke-prod.mjs in try/catch that prints "could not check" and `process.exit(2)`; in ship.sh roll back only on exit 1: `node scripts/smoke-prod.mjs; s=$?; [ $s -eq 1 ] && { …rollback…; }; [ $s -eq 0 ] || exit $s`.
If we skip it: a Mac-side blip undoes a release.

**7. `restore.sh` unpacks a sealed copy into tmpfs** — `scripts/restore.sh:25` (`${TMPDIR:-/tmp}`).
What this is: a `.tar.age` is decrypted and untarred under /tmp, which on the server is RAM.
Problem: the case the Storage Box exists for, a recovery on the server after the local bundles are gone, puts tar plus payload (twice the bundle) into the 3.8 GB; the OOM killer then takes Postgres or the server. README sends sealed drills to "your machine", but recovery happens on the box.
Fix: `${TMPDIR:-/var/tmp}`.
If we skip it: the day the local copies are gone is the day the restore OOMs the server.

## Nice to have

**8. "Migrations only ever add" is enforced nowhere** — `scripts/deploy.sh:7`; `packages/server/migrations/*.sql` (none destructive today).
What this is: both `back()` and `rollback` put old code on the newer schema; that is safe only while migrations add.
Fix: a few lines in `packages/server/test/migrations.postgres.test.ts` (or a plain vitest unit) that grep the migrations for `drop table|drop column|rename` and fail with "a rollback would break: deploy.sh".
If we skip it: the first drizzle-generated `DROP COLUMN` makes both rollback paths an outage, and nothing says so before the ship.

**9. README is out of step with the scripts** — `README.md:285` ("`sh scripts/deploy.sh` alone still builds on the server": the build branch is gone, `deploy.sh:76` prints usage), `README.md:349` (the Storage Box key installed "as deploy", while the nightly runs as root since fb8ebf69, `module-build-backup.service:10`; the current box evidently has root's copy, since the old `systemctl start module-build-backup` would have failed the ships, but a rebuild from the README puts the key in the wrong home), and Deploy step 1 ("a `deploy` user in the `docker` group") against the later "`deploy` is not in the docker group".
Fix: three sentence edits.

**10. The gate goes red on routine upgrades of the runner Mac** — `scripts/security-secrets.ts:10` (gitleaks must be exactly 8.30.1; a `brew upgrade` turns the check red), `.github/workflows/mac.yml:40-48` (Chromium tests with no `npx playwright install chromium`; a Playwright bump fails with "Executable doesn't exist"). Both fail closed, so ship.sh refuses until someone fixes the Mac by hand.
Fix: a `npx playwright install chromium` step in the browser job (no-op when present); `brew pin gitleaks` on the runner or accept `8.30.x`.

Not checked: the server itself (contents of `releases/LOG`, sudoers, root's PATH, deploy's git credentials, `du` of data, free disk, root's sftp config); dash behaviour was reasoned from POSIX, not run (no dash on this Mac, no containers started); `desktop/main.mjs` and the updater, `pipeline/`, `architecture/`, the 200+ hand-run `packages/e2e/*.mjs`, `vite.config.ts` CSP and plugins, `owned-database.ts`, `render-artifacts.ts` beyond its header, the production Caddyfile versus the template, `test-app.sh` on his machine.
