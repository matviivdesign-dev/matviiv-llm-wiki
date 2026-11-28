# 2026-11-05 — module.build: викочено `ad2d72f` і Mac-апка 1.2.17

Контекст: після звіту про фото (`raw/notes/2026-11-05-module-build-photos-stack.md`) Bogdan сказав викочувати все, що
чекало.

## Що сказав Bogdan (дослівно)
- «коміт пуш і викачуй абсолютно все»

## Що увійшло (гілка `release/2026-11-05` від прод `b3b8816`)
- `fix/nested-board-click`: `e65b041`, `1edf86a`.
- `fix/agent-brief-replies`: `e06b4ef`.
- `feat/tab-peek`: `6e20b13`.
- `feat/photos-stack` містить:
  - fix/photos-reappear;
  - feat/photo-previews;
  - HEIC і плашку оновлення.
- Конфлікт був лише в `package-lock.json`: main додав Sentry, гілка — sharp і heic-decode. Лок узято з main і
  доповнено через `npm install`.
- Під час перевірок знайшлося:
  - Мій код із фото не проходив лінт і типи (помилки в `whenArrived` і в серверних тестах фото). Виправлено в
    `6b38a6a`.
  - `SECURITY-AC3` падав уже на main. Причина — плагін Sentry для збірки (`19d97ad`) знову тягне braces. Там версія
    3.0.3, у якій вразливість виправлена, а `npm audit` не показує жодної high чи critical. Тест тепер дозволяє
    braces лише цієї версії і лише для збірки (`ad2d72f`).
- Версія Mac-апки — 1.2.17, з нотатками (`8deb808`).

## Перевірено перед пушем (2026-11-05)
- Статичні перевірки: typecheck, lint, arch:check.
- Юніт-тести (`npm test`): 1153 зелених.
- Серверні тести з базою:
  - доступ — 100;
  - бекап — 2;
  - міграції — 12;
  - persistence — 5.
- e2e на стенді:
  - photo-instant, heic-image, fill, photo-retry;
  - layers-deep, layers, board-tools, board-basics, viewer.
- `select.mjs`: 36 зелених і 2 давні збої рамки виділення, ті самі, що й до релізу.

## Викочено (2026-11-05, ~02:45–02:50 за Києвом)
- Пуш: `git push origin HEAD:main`, fast-forward `b3b8816..ad2d72f`.
- Бекап перед деплоєм: `2026-11-05-004647`, 661 МБ.
- Оновлення сервера:
  - pull;
  - `npm ci` (sharp працює);
  - restore:render-wasm;
  - build:app (source maps пішли в Sentry, у dist їх нема);
  - міграції: 22 → 23 (0022);
  - restart.
- Ззовні `https://module.build/ready` віддає 200, а index.html — нову збірку з карткою оновлення. За 15 хвилин після
  рестарту в журналі сервера жодної помилки.

## Mac-апка 1.2.17 (2026-11-05, опублікована ~03:05)
- ADE — з форку `ed2101bf` (`THINKRAIL_DIR=~/projects/thinkrail-per-account`), як у 1.2.14–1.2.16.
- Перевірка підпису:
  - `spctl`: Notarized Developer ID;
  - stapler validate проходить;
  - ADE всередині запускається з `--version`.
- Публікація:
  - попередня версія — у `/var/www/module.build-downloads/prev-1.2.16/`;
  - файли спершу в `.incoming/`, `latest-mac.yml` переміщено останнім;
  - sha256 усіх п'яти файлів збігся;
  - `latest-mac.yml` віддає 1.2.17, dmg 215 827 344 байт.

## Перенос старих фото (`media-blobs.ts`)
- Звіт без змін: 450 фото лягають у 243 файли. Усього 461 МБ, з них 151 МБ — дублікати. Без байтів — 0.
- `--apply` на проді заблокував автоматичний захист сесії. Його я не обходив. Перенос не зроблено, чекає на Bogdan.

## Не увійшло
- feat/team-branches (`eb37399`, гілки колег в ADE): сервер не на main. ADE в апці — з форку `ed2101bf`, як у
  1.2.14–1.2.16.
- feat/file-branches і feat/site-on-canvas — локальні гілки інших сесій, їх навмисно тримають локально.
