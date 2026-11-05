# 2026-11-05 — module.build: викочено `d51d3a2`, головний екран за макетом

Контекст: головний екран за артбордом «Home screen» і виправлені e2e
(`raw/notes/2026-11-05-module-build-home-screen.md`, `raw/notes/2026-11-05-module-build-e2e-check-all.md`).
Перед цим Bogdan уточнив, що оновити треба було лише Home screen.

## Що сказав Bogdan (дослівно)
- «та ти мав новити лише home screen»
- «коміт пуш і викочуй»

## Що увійшло (`fix/after-1.2.17`, fast-forward на main `ad2d72f..d51d3a2`)
- `2d16eb2`, `ab7678d` — тести: HEIC через Color, slides.mjs.
- `3e7241d` — головний екран за макетом.
- `506d45a`, `d51d3a2` — e2e беруть базу з оточення; тести оновлено під правила від 2026-11-02.

## Перевірено перед пушем (2026-11-05)
- Статичні перевірки: typecheck, lint, arch:check.
- `npm test`: 1153 зелених.
- e2e на стенді — у двох сирих записах вище.

## Викочено (2026-11-05)
- Пуш: `git push origin HEAD:main`, `ad2d72f..d51d3a2`.
- Бекап: `2026-11-05-015417`, 661 МБ.
- Оновлення сервера:
  - pull;
  - `npm ci`;
  - restore:render-wasm;
  - build:app (source maps — у Sentry);
  - міграцій нема: `{"applied":23,"pending":0}`;
  - restart.
- `https://module.build/ready` віддає 200. Бандл головного екрана `Dashboard-B3eDqoTc.js` містить нові рядки
  («Collapse sidebar», «Import from Figma», `nav-trash`), старої вкладки `recent-tab` у ньому нема.
- Mac-апку не перевипускали: вона показує веб-апку з сервера.
