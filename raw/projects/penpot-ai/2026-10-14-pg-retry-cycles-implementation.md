# module.build-next repeated PostgreSQL recovery

2026-10-14. Богдан: «Далі». План записано до коду: wiki `a5664e7`,
`raw/notes/2026-10-14-module-build-pg-retry-cycles.md`. Реалізація:
`7d242d08417076372995f699bee8fcc9c6e2bbfd` у `/Users/bogdanmatviiv/module.build-next`.

## Що додано

RECOVERY-PG4 розширює наявний `packages/server/test/access.postgres.test.ts`, а не створює
другий шлях збереження. Справжні HTTP signup/session/membership, WebSocket composition і
production checkpoint/document stores працюють на власному одноразовому PostgreSQL 17.6.
Два сценарії: 1k фігур із signed cookie та 10k із raw session token, по шість циклів.
Один сервер без restart; незалежний anchor лишається підключеним протягом кожного сценарію.

Повторюються reused/distinct files, kept peer, natural unload та denied-then-allowed retry.
Test-only trigger почергово відхиляє перший або другий рядок реального bulk INSERT recovery-пари.
Лічильник sequence підтверджує, що SQL fault справді відбувся: PostgreSQL не відкочує `nextval`
при abort транзакції ([PostgreSQL 17 sequence functions](https://www.postgresql.org/docs/17/functions-sequence.html)).
Це лише тестовий свідок, не production migration чи механізм відновлення після crash.

Після failure перевіряються незмінні DB bytes, попередні recovery rows, live/peer design і та сама
локальна чернетка. Відмова в доступі не запускає наступний checkpoint. Дозволений Retry додає
рівно одну пару before/prepared із правильним вмістом, групою та власником. Окремий save receipt
із новим requestId звіряється з SHA-256 реально записаних bytes до cleanup. Fresh provider після
natural unload читає той самий дизайн, без зайвої пари. Anchor редагується й отримує receipt,
поки fault цільового файла ще встановлено; перевіряються нуль close events і той самий server Doc.

AC/invariant/limits внесено до MB-RECOVERY-001, generated docs і README. Existing CI workflow вже
викликає access PostgreSQL suite; нових CI винятків немає. Reporter зберігає JSON і для успішних
тестів. Runtime source, packages/lockfile і production cache не змінювали.

## Перевірений результат

Чиста detached копія `7d242d0`, Node 22.22.3: **543 основні тести / 60 файлів**, **33 access PG**,
**3 persistence PG**, typecheck, arch/docs/diff checks — PASS. Граф: 193 модулі, 719 локальних edges,
16 features, 2 попередні точні exceptions. 12 циклів дали 12 фактичних SQL failures, 4 denied retries,
12 успішних пар (24 rows), 0 receipt hash mismatches та 0 anchor disconnects. Обидва owned контейнери
видалені разом із тестовими volumes. Чиста копія лишилася без змін.

Докази поруч: `2026-10-14-pg-retry-cycles-report.json`, `-context.json`, `-verification.md`;
`2026-10-14-pg-retry-cycles-development-attempts.json` зберігає попередні спроби, включно з failures.
TDD почався з двох failing collected tests. Далі виправлено неправильне припущення тесту про Date,
тип helper для filtered rows і повільний deep traversal великих binary states; точна побайтова
перевірка лишилася. Проміжний 10k run мав HTTP ECONNRESET; наступний — змінив identity anchor на
циклі 4. Причина HTTP reset окремо не доведена; fixture HTTP тепер просить Connection: close,
не повторює неоднозначний POST. Заміна byte assertion прибрала великий JS traversal у спільному
event loop; початкові критерії незмінності anchor не послаблено. Це не production bug fix.

## Межі й наступний крок

Це bounded correctness із synthetic rectangles, не вся size/transport matrix, browser/IndexedDB,
memory census, тривалий soak чи виміряне прискорення reconnect. Browser цього разу не повторювали,
бо runtime/UI незмінні. Окремий persistence crash drill пройшов, але не перевіряє crash між commit
recovery-пари й document save. Старий intermittent all-object retaining path досі невідомий.
Production cache off; workload/NFR/budget/conflict policy не обирали. npm ci повідомляє 18 dependency
advisories, із них 6 high; залежності не змінено, audit fix не виконувався.

Наступна пропозиція: окремий fault після успішного checkpoint, але до успішного document save;
перевірити чесний failed receipt і save-only Retry без повторного merge/нової recovery-пари.
Цього комбінованого сценарію RECOVERY-PG4 не доводить; окремо існують save failure/restore tests.
Без push/PR/deploy/live DB; старий `/Users/bogdanmatviiv/module.build` не чіпали. Чужі Sitemap/i18n/styles
і `packages/e2e/sitemap-more.mjs` залишені як були, поза комітом.
