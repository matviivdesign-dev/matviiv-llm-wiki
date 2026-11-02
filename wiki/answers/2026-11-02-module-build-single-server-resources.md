---
type: answer
title: "module.build: LOD, GPU-кеш і черги на одному сервері"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-deploy-rehearsal.md
  - raw/projects/penpot-ai/2026-11-02-module-build-single-server-resources.md
tags: [module-build, performance, architecture]
---
# module.build — оптимізація для одного сервера

Богдан: «але в мене немає кілкьа серверів», «роби»; пізніше «Деплой», «Ти все зробив?».
Результат для [[module-build]], продовження [[2026-11-02-module-build-measured-optimization]];
[сесія й точні вимірювання](../../raw/projects/penpot-ai/2026-11-02-module-build-single-server-resources.md).

## Зроблено

2026-11-02, **`fc5c797`**, та сама `fix/audit-access-and-data`, `~/module.build-next-audit-fixes`.

- Деталізація фото залежить від масштабу, DPR і видимої області; сума display raster uploads обмежена 64 MiB.
- Застарілі зображення видаляються з native cache та WebGL; полотно завантажує потрібні знову.
- Експорт чекає на оригінали; анімація тримає їх протягом усіх кадрів. Недоступний оригінал не підмінюється LOD.
- Черги повідомлень і змін мають ліміти. Перевантажений сервер відмовляє до запису; редактор зберігає чернетку,
  undo й документ та автоматично підключається знову. Для HTTP — 503 із Retry-After.

Перевірений приклад на pinned WASM/Metal M2 Max: display 128² — 64 КіБ замість 4 МіБ оригіналу 1024² (**64×**);
експорт збігається з незалежним рендером оригіналу. Це generated striped PNG, не оцінка всіх фотографій/FPS.

## Перевірки

1114 основних, 93 access-PG, 5 persistence-PG, 8 production, 6 browser, 3 targeted full-stack — PASS.
Lint/typecheck/build/architecture/docs — PASS. Вісім capacity profiles до 100 сесій одного акаунта — PASS;
усі фінальні зміни перевірені в owned PostgreSQL. Початкові 256 messages/file були замалі для 100 hot sessions;
після вимірювання — 512, без зміни перевірок. Peak 294, нуль відмов і нуль retained messages після drain.

## Межі й розгортання

64 MiB обмежує display raster uploads, не всю GPU/RAM: SVG, Skia tiles, оригінали для експорту та початковий decode
поза цим бюджетом. Панорамування може повторно завантажувати/декодувати фото; selective LRU/derivative service немає.
Native pre-auth queue, кількість з'єднань/документів і загальна RAM — окремі межі. Multi-server **поза scope** за
уточненням Богдана; додатковий сервер не потрібен для цих змін.

На момент capture 2026-11-02: **не розгорнуто**. Деплой уже запитаний, SSH-доступ ще не отримано.
Перед rollout перевірити backup, міграцію 0021 та незалежно підтверджені права на старі медіа; [[waiting]].
[Технічний звіт](/Users/bogdanmatviiv/module.build-next-audit-fixes/docs/architecture/single-server-resources.md).

Оновлення пізніше 02.11: [[2026-11-02-module-build-deploy-rehearsal]] — SSH отримано; `033f993` запушено й зібрано
на сервері окремо. Міграція на копії пройшла, live cutover блокує provenance 14 старих медіа-прив’язок.
