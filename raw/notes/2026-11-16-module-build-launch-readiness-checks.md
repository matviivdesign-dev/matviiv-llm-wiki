# module.build: launch-readiness checks, 2026-11-16

Context: Bogdan asked «проаналізуй готовіність до запуску такого проудкту?» after the landing work of 2026-11-16.
Claude ran the checks below on 2026-11-16 around 20:00 EET, from the repo `matviivdesign-dev/module.build-next`
(`main` = `47a33056`) and from outside requests. The server itself and the prod DB were not read.

## CI

- `gh run list --branch main`: the last 51 runs on `main` failed. The latest ones (from 2026-11-15) never started.
  GitHub says: "The job was not started because recent account payments have failed or your spending limit needs to be
  increased." So since about 2026-11-15 no commit on `main` has had checks (the four jobs: check, security, ui, fullstack).
- The last runs that actually ran (2026-11-14, e.g. `95faff8b`, `a96d4aba`) were red too (ui failed).

## Public responses

- `https://module.build/`, `https://module.build/landing`, `https://app.module.build/`: 200 in about 0.1 s.
- `https://app.module.build/terms` and `/privacy`: 200. `module.build/terms` and `/privacy` redirect (307).
- Headers on app.module.build: `strict-transport-security: max-age=31536000`, a CSP with `frame-ancestors 'self'`,
  `server: Caddy`. (HSTS was missing on 2026-11-15; now it is there.)

## Code

- Payments: no Paddle, Stripe, mono, LiqPay or WayForPay code anywhere in `packages/*/src`.
- Legal page `packages/app/src/routes/Legal.tsx`, "Last updated: 5 November 2026". It names Hetzner (Germany), PostHog
  (EU cloud), Sentry (EU) and Anthropic as processors, and says sessions use one cookie. Nothing on prices, payments
  or refunds. Liability: "provided as is".
- The privacy text says screen recordings keep "the texts on them (such as names, emails and chat messages), and the
  design canvas as pictures". The code (`packages/app/src/analytics.ts`) now masks every text
  (`maskTextSelector: "*"`, `mask_all_text`) and records no canvas (`recordCanvas: false`). So the page describes
  more recording than the app does.
- Waitlist: the landing's "Join the waitlist" posts to the sign-up request endpoint, and the address lands in the admin's
  Requests marked "Waitlist". Registration stays invite-only.
- Licence: `vendor/render-wasm` is Penpot 2.18.3's renderer with our patch (`source/penpot-2.18.3.patch`, MPL-2.0
  `LICENSE` beside it), served to every browser. The repository is PRIVATE (`gh repo view`). No mention of Penpot or
  MPL in the app's legal page, in `desktop/notice.html` or in `packages/*/src`. No LICENSE or NOTICE file at the
  repository root.
