# module.build-next — safe batch implementation evidence

2026-10-13. Богдан: «працюй далі». Контракт до коду: wiki commit `0887d62`,
`raw/notes/2026-10-13-module-build-safe-batches.md`. Baseline `a7d23c4`.
Результат локально на main: `9efd4440b0c2dea32280eeccbde4b28c3fa87418`
(`Reject invalid edit batches before writes and preserve committed undo`). Push/deploy не було.

## Що змінилося

Feature `MB-BATCH-001`. Єдиний executor create/update/move/delete перенесено з live Document у
OperationPlan. NodeTree дає спільні read/tree/index helpers для live Yjs і тимчасового DraftNodes.
Overlay копіює поля вузлів на зверненні, не encode/decode або snapshot-clone цілого документа.
Усі operations плануються послідовно; раніше створені/переміщені/видалені вузли видимі наступним.

Тільки після успішного планування journal записує properties у наявні Y.Maps у транзакції.
Invalid parent/cycle/operation/properties або помилка індексу не змінюють nodes, Yjs bytes, peer,
notifications, undo/redo. Функції, циклічні значення, Date/Map та інші runtime objects не є DTO й
відхиляються до запису; JSON-подібні значення та Uint8Array копіюються. Це не повна Node schema-validation.

History реєструє apply/undo/redo до observer callbacks. Observer error після запису повертається як
CommittedBatchError (`committed: true`, applied result), а не «операція не застосувалась»; undo лишається.
Undo/redo не пропускають наступний history entry через помилку observer уже застосованої операції.

EditSession не просуває seq/stepKey і не змінює renderer queues при rejected initial batch.
Після успішного першого commit помилка derived phase повертає EditStepError з phase і committed:true;
вже завершені фази лишаються undoable. Renderer completion окремий; whole-step rollback не додано.

AI apply_operations лишився послідовним. Error містить кількість завершених operations, чи лишились
застосовані зміни, можливість undo і вказівку перечитати документ, не повторювати весь запит сліпо.
Навіть помилка observer першої операції позначається як committed, а не «нуль змін».

Нових залежностей/пакетів/architecture exceptions немає. 177 production modules, 685 local edges,
5 features, ті самі 2 точні UI-cycle exceptions. Оновлено contracts/AC, AGENTS, README,
architecture README/generated docs, decisions. Frozen schema/application fixtures не змінено.

## Перевірки

- Test-first на baseline: **11 failed / 5 passed** — mixed batch, orphan create, history/redo,
  observer failure й application stepKey. Після реалізації focused suite + frozen tests: 35 passed.
- Фінальний default run на Node 22.22.3: **391 тест / 41 файл**, typecheck, arch:check,
  arch:docs -- --check, git diff --check — пройдені.
- Нова чиста local clone exact SHA `9efd444`, без .env та renderer artifacts:
  `/tmp/module-build-batches-verify.tIbKtp/checkout`. `npm ci --no-audit --no-fund`, ті самі
  **391 тест**, typecheck, arch/docs/diff checks — пройдені; git status порожній.
- На цій чистій копії `npm run test:persistence:postgres`: **2 тести** з production adapter,
  disposable PostgreSQL 17.6 на loopback, failure/crash/restart regression — пройдені.
  Скрипт видалив тільки власний labelled container `79fa456c51c8` і його тестовий volume;
  користувацьких даних там не було, відновлення тестових даних не потрібне.
- Окремий collected browser test: **1 passed**, APP-BROWSER1 + BATCH-BROWSER1 + SAVE-BROWSER1.
  Справжній Workspace, keyboard edits, actual AI dispatcher, flex/boolean renderer, undo/redo,
  saved/error/retry/reconnect. Invalid editor mixed batch не змінює nodes/key/history/redo.
  Sequential partial AI error явно повідомляє залишені зміни; undo відновлює початковий стан.
  Observer failure першої AI operation: error, x=66 залишається застосованим, undo повертає x=10.
  Браузер локальний із наявними renderer artifacts, mocked HTTP metadata й isolated WS store;
  не real account/LLM/production DB і не remote CI.
- Окремий read-only-in-repo in-memory two-doc check: remote name приходить після local x update;
  undo повертає x, зберігає remote name і identity Y.Map. Це додаткова ручна перевірка, не новий
  collected test. Основний BATCH-AC4 перевіряє identity, remote field і відсутність encode/all clone.

У shared checkout лишилися ті самі чужі зміни: i18n/uk.ts, styles.css, SitemapPage.tsx,
untracked sitemap-more.mjs. В архітектурний commit не входять. Старий `~/module.build` не змінювався.

## Межі та наступне

Це rejection-before-write одного model batch, не atomic rollback усього application step/AI turn.
Arbitrary observer mutations/callbacks, direct Yjs writes, caller-owned outer transactions, OOM/crash,
full schema validation, великі workload/SLO та production readiness цим не доведені.
Tree traversal лишається зі скануванням вузлів. Dependency gate не доводить HTTP/WS permissions.

Пропонований наступний зріз — реальні session/HTTP/WS authorization та ізоляція файлів/команд із
негативними тестами у відокремленому harness. Перед змінами — окремий wiki-контракт;
offline conflict policy, NFR, remote repo/required CI та release-рішення чекають Богдана у waiting.
