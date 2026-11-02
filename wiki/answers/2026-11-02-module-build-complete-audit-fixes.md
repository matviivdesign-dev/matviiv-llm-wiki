---
type: answer
title: "module.build: виправлення підтверджених знахідок"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-measured-optimization.md
  - raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md
tags: [module-build, audit, architecture]
---
# module.build — виправлення знахідок

Питання Богдана: «можеш все абсолютно що найшов випрвити». Результат для [[module-build]] за
[raw-доказами](../../raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md); вихідні огляди — [[2026-11-02-module-build-architecture-research]],
[[2026-11-02-module-build-lifecycle-research]] і [[2026-11-02-module-build-server-media-research]].

Оновлення 2026-11-02: [[2026-11-02-module-build-measured-optimization]] реалізує частину наступних performance-напрямів (`a17d75b`);
нижче — попередній зріз `5a10a12`. LOD, GPU eviction та multi-server залишаються відкритими.

## Що виправлено

2026-11-02: **`5a10a12` на тій самій `fix/audit-access-and-data`**, окрема робоча копія
`~/module.build-next-audit-fixes`. Попередні `b7265dc`/`eacfe7a` збережено; дерево чисте.

- Приватні картинки мають довірений зв’язок із файлом. Підставний UUID у доступному документі
  більше не надає права на чужі байти. Upload/import, дозволене копіювання, duplicate/export,
  move та підключені опубліковані бібліотеки зберігають легальне використання.
- Виправлено декодування ресурсів дошок, перевірку public access після асинхронного читання
  і font 304 без повного читання тіла.
- Стара відповідь Dashboard не замінює поточну команду/списки/ціль створення файлу.
  Старий ACK або помилка чату не відкидає фінальний snapshot після зупинки агента.
- Картинки й шрифти ділять шість слотів та спільні promises; пізні споживачі отримують
  relayout, закритий renderer не отримує записів, bitmap звільняється.
- Глибокий export іде ітеративно; preview узгоджено ремонтує дерево, зберігаючи page scope.
  Live preview/media спочатку перевіряє revision; Canvas використовує індекс ID→slot.

## Перевірено локально

1091 основний тест; **92 access-PG**, 12 migration-PG, 5 persistence-PG, 2 backup/restore,
8 production smoke, 4 browser persistence, 3 цільові full-stack — PASS (2026-11-02).
Lint, typecheck, build, architecture/docs — PASS; нуль архітектурних винятків.
Після останньої вузької Canvas-правки повторено static/build/production/browser gates;
решта доказів отримана перед нею. Red/green, первинні помилки тестових fixtures і межі — у raw.

## Що потрібно для розгортання

**Не розгорнуто, не запушено.** Потрібні backup, міграція `0021_file_media_provenance`,
перевірений manifest старих медіа та узгоджене оновлення сервера/клієнта.
`adopt-file-media.ts` за замовчуванням лише перевіряє; `--apply` потребує явного DATABASE_URL.
Походження не можна виводити з editable JSON. Непідтверджені старі картинки будуть недоступні
до reviewed adoption або дозволеного повторного upload.

[Повний план і команди](/Users/bogdanmatviiv/module.build-next-audit-fixes/docs/architecture/audit-remediation.md).
Photo/GPU/LOD, широкі React subscriptions, серверні квоти та multi-instance — досі задачі
профілювання/дизайну. Підтверджені дефекти цього циклу закриті локально; це не обіцянка
відсутності інших багів, production SLO чи повної готовності до релізу.
