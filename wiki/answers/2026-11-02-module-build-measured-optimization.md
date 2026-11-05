---
type: answer
title: "module.build: виміряні оптимізації редактора і сервера"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-single-server-resources.md
  - raw/projects/penpot-ai/2026-11-02-module-build-measured-optimization.md
tags: [module-build, performance, architecture]
---
# module.build — виміряні оптимізації

Богдан: «роби все» після запиту оптимізувати GPU/великі фото, React-підписки, серверні черги й масштабування.
Продовження [[2026-11-02-module-build-complete-audit-fixes]] для [[module-build]];
[raw із точними JSON-вимірюваннями](../../raw/projects/penpot-ai/2026-11-02-module-build-measured-optimization.md).

Оновлення2026-11-02: [[2026-11-02-module-build-single-server-resources]] (`fc5c797`) реалізує LOD/GPU eviction та admission;
кілька серверів вилучено зі scope за уточненням Богдана. Нижче — історичний зріз `a17d75b`.

## Реалізовано

2026-11-02: **`a17d75b`**, та сама `fix/audit-access-and-data`, робоча копія
`~/module.build-next-audit-fixes`. Код закомічено локально, дерево чисте.

| Ділянка | Зміна | Перевірений результат |
|---|---|---|
| Великі картинки | Окрема черга native decode/upload, пріоритет видимої частини полотна | 6 → 1 одночасне декодування; оригінальні розміри й контрольні пікселі збережені, offscreen images не відкидаються |
| React | Спільний observer із scopes all/pages/page; page-list memo та scroll bounds мають вузькі scopes | На 30 hidden-page edits: page/pages consumers 30 → 0 оновлень; broad consumer лишається 30 |
| Збереження | Одна pending робота для однакового file/document, окремі newer revisions; виправлено reuse receipts | 1000 waiting callers: 1000 → 1 pending promise; як і раніше, два правильні записи для двох ревізій |
| Сервер | Лічильники черг/очікування та окремі клієнтські процеси у workload harness | 8 owned-PG сценаріїв 10/25/50/100 сесій, 1/10 файлів, 20 раундів; усі фінальні edits перевірені в БД |

Native raster probe пройшов на SwiftShader та **Metal / Apple M2 Max**, DPR 1.
Це generated PNGs 1024/2048/4096, не корпус фотографій і не весь WASM-редактор.
Шість 4096² RGBA-текстур досі мають номінальні 384 MiB: retained GPU memory цим не зменшено.
Виміряні frame gaps — одиничні проби, не обіцянка FPS.

На 100 сесіях одного акаунта: median/max save receipt **375/1141 ms** для одного файлу,
**427/794 ms** для десяти (цей конкретний локальний прогін). Це не 100 користувачів і не production SLO.
Серверні mutation queues лишилися без admission quota; redundant saves тепер coalesce.

## Перевірки й межі

2026-11-02: **1102 основні тести**, 92 access-PG, 5 persistence-PG, 8 production,
5 browser, 3 targeted full-stack і окремо 8 capacity profiles — PASS.
Lint/typecheck/build/architecture/docs — PASS; 376 модулів, нуль винятків, 44 features.

Не реалізовано: viewport LOD, автоматичне GPU eviction, повний поділ React Workspace,
квоти mutation queue та робота кількох серверів. Для них потрібні наступні контракти й
перевірки; наявність eviction export у WASM сама цього не забезпечує.

[Команди й докладний звіт](/Users/bogdanmatviiv/module.build-next-audit-fixes/docs/architecture/measured-optimization.md).
**Без push/deploy/live DB.** Нова міграція не потрібна, але accumulated branch усе ще
потребує попередньої міграції 0021 і reviewed adoption старих медіа перед розгортанням.
