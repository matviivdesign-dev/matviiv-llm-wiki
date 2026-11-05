# module.build — design canvas in PostHog session recordings, 2026-11-05

Session capture (Claude Code, 2026-11-05). Bogdan's words verbatim.

## Question

Bogdan, with a screenshot of a PostHog replay of `module.build/file/:id`: «а чому на запису постхога нічог оне видно».
The replay showed the app's panels (agent chat, toolbar, Design panel) around an empty dark field; colour values
in the Design panel showed as `******`.

## Cause (read from code, origin/main `19d97ad`)

- Session recordings went live 2026-11-05 (`92cee35`). Their settings are in `packages/app/src/analytics.ts`
  (preloaded `_POSTHOG_REMOTE_CONFIG`), not in PostHog's UI. They were set to: texts on screen shown, typed input
  masked (`maskAllInputs`), no canvas, console or network.
- The design canvas is one WebGL `<canvas>` drawn by render-wasm. PostHog (rrweb) records the DOM; without canvas
  recording the canvas is an empty element in the replay.
- `******` = masked inputs (colour hex fields are inputs).

## Decision

Bogdan: «я хочу бачити канвас цеж якраз і мені потрібно щоб бачити баги», then «коміт пуш і викочуй».
Known trade-off, told to him before: canvas frames are images, masking does not apply to them — every user's
designs, photos and slide texts are visible in recordings; recordings get heavier.

## Change — `b3b8816` feat(app): record the design canvas in session recordings

- `analytics.ts`: `sessionRecording: { endpoint: "/s/", recordCanvas: true }`. PostHog defaults kept (posthog-js
  1.438.12): 4 frames a second, WebP quality 0.4, full resolution; a frame is sent only when the picture changes.
- The WebGL context is created with `preserveDrawingBuffer: true` (`packages/canvas/src/driver.ts`), so snapshots
  are not black.
- Privacy page (`Legal.tsx`, "Last updated: 5 November 2026"): screen recordings now include "the design canvas as
  pictures a few times a second". README analytics section updated the same way.
- `packages/e2e/analytics.mjs`: new check "the design canvas is in the recording" (rrweb source 9 + `image/webp`).

## Verification

- Local stand (Vite 5698, API 5680/5681, `VITE_POSTHOG_KEY=phc_test`): `analytics.mjs` all passed, incl. the new check.
  A recorded frame decoded to a 1440×900 picture of the canvas with the file's boards — not black.
- eslint on the changed files clean; `analytics.test.ts` 2/2.
- Pushed `19d97ad..b3b8816` to origin main. Server: backup `module-build-backup` Result=success, `git pull --ff-only`,
  `build:app` with `app.env` exit 0, source maps sent to Sentry. No server restart (Caddy serves `dist` directly; no
  dependency, migration or server change).
- Live check: module.build serves `index-DaNt5day.js` with `sessionRecording:{endpoint:"/s/",recordCanvas:!0}` and the
  new privacy text.

## Not checked

- A real recording in PostHog after the deploy (only new page loads record the canvas).
- Recording size on large real files.
