# fix/protect-keys — report (2026-11-26)

Worktree `$S/wt-protect` (S = the scratchpad), branch `fix/protect-keys` on 091eed40, five commits, unpushed. Working tree clean.

## 1. Separate sealing secret with versioning — 6b0f5353
- Files: `packages/server/src/config.ts`, `config.test.ts`, `claude-keys.ts`, `claude-keys.test.ts`, `packages/server/.env.example` (two commented lines), `docs/decisions.md` (dated bullet).
- `KEY_SEAL_SECRET` (optional; in production ≥ 32 chars and ≠ `BETTER_AUTH_SECRET`, else start refused like the auth secret). Set: `seal()` writes `v2.<iv>.<body+tag>` under HKDF(secret, salt "module.build", info "sealed secrets v2"). `unseal()`: `v1.` under the auth secret as before; `v2.` under `KEY_SEAL_SECRET`, then `KEY_SEAL_SECRET_PREVIOUS`. New `reseal(sealed)`: the same string when already under the current secret/version, a fresh `v2.` otherwise, `null` when nothing opens it. Unset: exactly the old behaviour (v1). Header comment rewritten.
- Tests: `CLAUDE-SEAL3` (v2 round trip, v1 still opens, tampered byte refused, previous secret opens old v2, reseal idempotent and rotating, unknown version null) and `CONFIG-SEAL1` (short / equal refused in production, anything in development, unset → null). Both ran against the old code first: 2 failed; now 3/3 + 6/6 pass.
- `architecture/features/claude-keys.ts` still says "derived from BETTER_AUTH_SECRET" / "no key rotation": not edited (other track); bullet in `docs/decisions.md` says what and why.

## 2. Reseal script — 4315e7f4
- Files: `scripts/reseal.ts`, `packages/server/test/reseal.postgres.test.ts`, `vitest.migrations.config.ts` (includes the test), `tsconfig.architecture.json` (typechecks the script), `README.md` (appended `## Sealed secrets` only).
- `node --env-file=packages/server/.env scripts/reseal.ts`: `user_claude_keys.sealed`, `team_claude_keys.sealed`, `team_integrations.sealed` (null rows skipped), `sso_provider.oidc_config` (plain-JSON rows from before sealing skipped). Prints `<table>: N resealed of M[, K could not be opened and stay as they are]`; exit 1 when any row could not be opened, else 0. Idempotent: rows already current are not rewritten. Raw SQL with a fixed table list; driver errors are not echoed (as migrate.ts).
- Test `RESEAL-PG1` (Postgres, migrations suite, ~40 lines): fresh migrated DB, v1 rows under the auth secret plus a broken row and a plain SSO row → first run exit 1 with the per-table lines, rows now `v2.` and changed, broken/plain untouched; second run 0 resealed, exit 0; rotation with PREVIOUS → resealed; under the new secret alone 0 resealed, exit 0; a secret nobody wrote with → exit 1, nothing changed. Fails on the old code (the script does not exist there). Passed.

## 3. "Last used" — 75b31cd1 (server) + 4c228f71 (app)
- Server: `db/schema.ts` (`last_used_at timestamptz null` on both tables), `migrations/0040_last_used_at.sql` + `meta/0040_snapshot.json` + journal (drizzle-kit generate; two `ADD COLUMN`s only), `claude-keys.ts` (`KeyInfo.usedAt: string | null`; a key set anew resets it; `keyUsed(kind, id)` writes `now()` at most once per 5 minutes per key, in-memory Map, fire-and-forget with log), `anthropic.ts` (`Payer.kept` marks the team's own key; `keyUsed` right after the upstream fetch succeeded, so refused or fake requests do not count), `test/access.postgres.test.ts` (CLAUDE-AC1: `usedAt` null after setting, a time after the first request, for the team's and the own key).
- App: `api.ts` (`ClaudeKey.usedAt`), `ui/ClaudeKeyField.tsx` (one `<div class="state-note">` under the hint — a class the component already uses, no new CSS; "Last used 12 Nov" via `currentLang()`, year only when not this one; "Never used yet"), `i18n/uk.ts` (two entries), `ui/ClaudeKeyField.test.ts` (`CLAUDE-KEY-UI1`, renderToStaticMarkup; verified failing on the old component by stashing it: 1 failed).
- Two commits because the item names two scopes (`feat(server)` + `feat(app)`); squash if one is wanted.
- Tests: `npm run test:access:postgres -- -t CLAUDE-AC1` → 1 passed, 119 skipped. The extension fails on the old code (no `usedAt` in the answers → `toBeNull()` fails on `undefined`).

## 4. Letter when a key is set or removed — 2ecaeb6d
- Files: `claude-keys.ts` (`removeOwnKey`/`removeTeamKey` return the removed hint; `keyChanged(hint, set, {email} | {teamId, by})`), `api.ts` (the four routes), `test/access.postgres.test.ts` (CLAUDE-AC1).
- Own key: one plain letter to the person ("Claude key connected to your account" / "…removed from your account", the last four characters, a link to `/settings/claude` or `/settings/password`). Team key: one to each owner and admin (`team_members.role in (owner, admin)` joined to `user.email`; subject "Claude key connected to <workspace>" / "…removed from <workspace>", text names who did it and the last four characters, link to `/workspace/<id>/ai`). Never the key. `kind: "claude_key"`. Built like `password_changed` in auth.ts (plain `sendMail({to, subject, text})`), `void` + try/catch + `.catch(log)`: a mail server or query failure is logged and the request answers normally. No preference check (a security letter, like password_changed).
- Tests: CLAUDE-AC1 reads the outbox (`mail.ts outbox`, the way that file checks letters): the owner and the admin told, the editor not, "Access test connected" and "TEAM" in the text, the key never; the own letter to the colleague with "MINE"; removal letters for both. Passed.

## Checks (worktree root)
- `npm run typecheck` — exit 0.
- `npm run lint` — clean.
- `npm run arch:check` — OK (497 modules, 2111 edges, 52 features).
- `npm run arch:docs -- --check` — current; nothing to regenerate.
- `npx vitest run packages/server` — 50 files passed, 1 skipped; 225 tests passed, 1 skipped.
- `npm run test:migrations:postgres` — 3 files, 13 tests passed (RESEAL-PG1 among them).
- `npm run test:access:postgres -- -t CLAUDE-AC1` — passed.
- `npx vitest run packages/app` — 96 files, 374 tests passed. The first run had 5 import failures in `agent/*.test.ts`: `vendor/render-wasm/render-wasm.js` was missing in the fresh worktree (the setup's `[ -d vendor/render-wasm ] ||` guard skipped the copy because the folder is tracked, with only the `.gz` artifacts). `npm run restore:render-wasm` (local gunzip of the committed files, SHA-256 verified, no network) fixed it. Unrelated to the change.

## Skipped
- The full access Postgres suite (120 tests, long) — only CLAUDE-AC1 touches the changed routes; e2e/browser per the rules.
- `architecture/` untouched (decisions bullet instead).
- `KEY_SEAL_SECRET_PREVIOUS` is only read, not validated (not asked).
- The 5-minute cap is per server process (one in production; a restart writes once more at most).

## For the deployer
- Apply migration 0040 (two nullable `ADD COLUMN`, forward-only): `node --env-file=packages/server/.env scripts/migrate.ts apply` (ship.sh does it). Old releases keep working against the new columns.
- New env, both optional: `KEY_SEAL_SECRET` (≥ 32 characters, not `BETTER_AUTH_SECRET`; the server refuses to start in production otherwise), `KEY_SEAL_SECRET_PREVIOUS` (during a rotation only). Without them nothing changes.
- First adoption: set `KEY_SEAL_SECRET` in `packages/server/.env`, `systemctl restart module-build`, then from the checkout's root `node --env-file=packages/server/.env scripts/reseal.ts` (moves the `v1.` rows to `v2.`; prints the counts; exit 0). Rotation: `KEY_SEAL_SECRET_PREVIOUS=<old>`, `KEY_SEAL_SECRET=<new>`, restart, run reseal, remove PREVIOUS, restart (README, "Sealed secrets").
- Keep `KEY_SEAL_SECRET` in the password manager beside the auth secret (backup.sh already bundles `.env`); a backup without it holds rows nobody can read.
- Reseal exit 1 = rows sealed under a secret the server no longer has: left as they are, those people/teams enter their key again.
- `integrations.ts` seals its 10-minute GitHub "Choose" pick with the same `seal`: a restart with a new secret inside those minutes makes one pending choice fail; the person chooses again.
- The new letters are `kind: "claude_key"`: counted as `email_sent` in PostHog and their links go through `/api/m/claude_key` (utm_campaign=claude_key), like other non-security letters.
