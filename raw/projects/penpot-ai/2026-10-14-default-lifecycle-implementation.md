# module.build-next default runtime lifecycle

2026-10-14. Богдан: «далі». План до коду — wiki `68ec092`,
`raw/notes/2026-10-14-module-build-default-lifecycle.md`.
Код `84257b95d77c7e96b0d521ef2f91bffb97c9ffbb`, parent `dc6cadd`.

## Результат

На чистій копії коміту 120 synthetic WS retry сценаріїв у 20 окремих Node processes пройшли
зі звичайною компіляцією V8. Після кожного сценарію constructor census дорівнює початковому:
Server 0, Y.Doc 1, provider 0, socket 0. Y.Doc 1 — library prototype у baseline, не завантажений файл.
Додаткових відстежуваних об'єктів немає. Memo entries/retained bytes після cleanup — 0 у всіх випадках.

Історичний default-runtime all-object failure НЕ відтворився. Його причина цим не встановлена,
production lifecycle не оголошено універсально безпечним; runtime leak fix не робили.
Жодного snapshot у фінальній серії не створено, бо жоден child не мав mismatch.

## Реалізація і критерії

`npm run bench:default-lifecycle -- --profile full --repeats 10 --snapshots on` — окремий режим
REUSE-AC9 в MB-WORKLOAD-003. Старий synchronous-compiler census gate не змінений і не послаблений.

Runner повторно використовує runCheckpointRetry і objectCensus. Шість case на child: kept peer,
peer edit, client edit, natural unload/reload, TTL expiry, denied retry. Це real loopback transport,
synthetic identities/memory store і shadow memo, не реальні HTTP sessions чи PostgreSQL.

Перший mismatch збережено у failed result без повторного census до green; child далі не виконує
сценарії. Наступні заплановані children все одно записуються; будь-який збій лишає aggregate failed.
Parent пише partial report після кожного child, включно з errors/timeouts. Opt-in snapshot знімається
без await між mismatch і викликом writeHeapSnapshot, тільки в owned synthetic child і fresh temp directory.
Помилка запису snapshot не може перетворити failed result на pass. Snapshot за замовчуванням вимкнений.

Child execArgv рівно `--expose-gc --max-old-space-size=1536`; compiler overrides і NODE_OPTIONS
відхиляються. Parent передає тільки PATH. Repeats 1–10, розміри 1k/10k (24 для internal test),
180 s deadline на child; власні server/client ресурси прибирає existing scenario. Production flags не змінені.

12 нових regression tests: перший mismatch, усі успішні case, snapshot error, compiler flags,
scenario failure, 4 invalid-option cases, snapshot opt-in, real retained-Y.Doc positive control,
відмова від compiler override у child. Чотири початкові тести впали на noop stub, після реалізації пройшли.
У positive control навмисно утриманий Y.Doc дає +1 і failed report: detector не є безумовно зеленим.

## Верифікація

Clean clone `/private/tmp/module-build-default-lifecycle-final.2O7vyQ/checkout`, Node 22.22.3,
V8 12.4.254.21-node.56, Apple M2 Max / Darwin 25.6.0 / arm64, Yjs 13.6.33, Hocuspocus 4.7.0.

- npm ci --ignore-scripts; 529 тестів / 59 файлів — PASS (13,38 s).
- typecheck усіх workspaces/spikes/architecture — PASS.
- arch:check — 193 modules / 719 edges / 16 features / ті самі 2 exact exceptions.
- generated docs drift-check і git diff --check — PASS; tracked tree clean до й після.
- Final full diagnostic: 2026-10-14 10:57:15–10:59:50 UTC, 10 children × 6 case на 1k і стільки ж на 10k.
  220 writer calls, 100 successful synthetic callback completions; усі дозволені retries мають
  convergence/save receipt, denied retries не роблять другого запису. Це не 100 PostgreSQL commits.
- Post-GC heap observations 12,73–13,71 MiB; це не memory quota чи доказ native/RSS reclamation.
- Попередня development серія: 72 case / 12 children теж PASS; dirty baseline dc6cadd, не підміна clean evidence.

Змінено лише tooling, tests, feature metadata, docs і npm script (7 файлів). `packages/` і
package-lock.json між parent та code commit незмінні. PG/browser не повторювали у цьому tooling-only зрізі;
попередній результат dc6cadd із 34 PG/browser зберігається окремо. npm ci має 18 advisories (6 high), не виправляли.
Чужі i18n/uk.ts, styles.css, SitemapPage.tsx, sitemap-more.mjs не включено; старий module.build не змінювали.
Немає push/PR/deploy, live DB, user-process dumps, production cache activation чи speedup claim.

## Межі й наступний крок

Конструкторні запити викликають GC по черзі: counts не є атомарним знімком. Snapshot робиться пізніше
і сам може змінити reachability, тому відсутність об'єкта у heap не пояснює попередній count mismatch.
Ці обмеження узгоджуються з [Node queryObjects](https://nodejs.org/docs/latest-v22.x/api/v8.html#v8queryobjectsctor-options)
і [heap snapshot safety](https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot).
Діагностика стосується вибраних constructors та synthetic fixtures, не всіх ресурсів, браузера/IDB,
production multi-day soak, server-only CPU чи швидкості reconnect. Історичний retaining path лишається open.

Наступний bounded зріз: повторні failure/retry на одному довгоживучому сервері, без його restart між
циклами. Existing MB-LIFECYCLE-002 вже перевіряє normal unload/reload з anchor; треба саме повторні
checkpoint failures на живому сервері, не повторювати вже закриту перевірку під новою назвою.
Production cache лишається off; бюджет/власник кешу, cold-path tradeoff, SLO і conflict policy не обрані.

## Архівні артефакти

У цьому raw каталозі, prefix `2026-10-14-default-lifecycle-`:

- report.json — clean final batch, SHA256 `c42fbf25389f9400ef28238274806a5cb14fdeadd738c9a4f0d6f7be45de8d83`;
- development-report.json — усі 72 development case, SHA256 `aed2cb47ed7e90fd432a167c7eb6d0704f710089ae2b840f5b6332bfbee57504`;
- context.json — clean MB-WORKLOAD-003, 240 files, source fingerprint
  `d4f53265749c46c5c9df30c26cbcfcd2a7a0c323e6efa0180a9a326be4933c04`;
  file SHA256 `3384cc4225639367e4bacb0fe5c27251d1079d2c32af56536e95352a3f1d18d7`;
- verification.md — командний stdout clean перевірок.

Original final report: `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-default-lifecycle-ePoxsp/report.json`.
Старі raw, зокрема історичні census failures, збережено без редагування.
