# module.build-next live-server checkpoint failure and retry

2026-10-14. Богдан: «далі». План до коду: wiki `f1c6fdb`,
`raw/notes/2026-10-14-module-build-live-retry-cycles.md`.
Код `b05c590b7b91a08dca355b1bc6c0b007d4de95d5`, parent `84257b9`.

## Результат

Чистий коміт: 36 failure/retry циклів у шести Node children, три на 1k та три на 10k фігур.
У кожному child ОДИН сервер і anchor-файл живуть усі шість циклів без restart; після цього shutdown.
12 kept-peer, 12 natural-unload-after-failure, 12 denied-then-allowed retry. Кожен цикл має
одну навмисну checkpoint failure та успішний Retry тієї самої чернетки; denied attempts не доходять
до writer. 72 writer calls / 36 successful callback completions — synthetic memory storage, не PG commits.

Усі цикли перевірили unchanged live/stored design після failure/denial, before/prepared copies,
convergence, receipt SHA256, fresh-provider reload і редагування/save anchor. Загалом 84 target loads.
Reused і distinct file names, natural last-client unload; anchor має рівно один load за весь child.
Після кожного циклу counts рівні live baseline: Server 1 / Y.Doc 3 / provider 1 / socket 1.
Після shutdown — initial baseline 0 / 1 / 0 / 0. Один Y.Doc — dependency prototype, не відкритий файл.
Додаткового накопичення цих об'єктів у цій серії немає; snapshots 0, бо mismatches не було.
Live post-GC heap 12,86–13,69 MiB, final 13,29–13,48 MiB — спостереження, не memory budget.

## Що реалізовано

MB-LIFECYCLE-002, CHURN-AC4/5: `scripts/workload/live-retry.ts`, 14 нових тестів,
feature invariants/flow/AC/limits, generated docs, README і `bench:live-retry`.
Повторно використано production createDocumentServer, fixture/withSnapshot, census, save protocol
та default-runtime child runner. Немає shadow memo або іншого production checkpoint алгоритму.
Старий default mode лишився окремим і пройшов додатковий clean regression на шести WS/shadow case.

Команда: `npm run bench:live-retry -- --profile full --repeats 3 --snapshots on`.
Quick = 1k, full = 1k/10k; repeats 1–10 fresh children на розмір, кожен має фіксовані шість циклів.
Child: лише --expose-gc і --max-old-space-size=1536, PATH-only environment, 180 s deadline.
Compiler overrides/NODE_OPTIONS відхиляються. Жодного server restart, force-unload чи repoll
failed census до green. Перший mismatch і progress лишаються у failed report; cleanup не може
зробити результат успішним. Optional heap одразу при mismatch, тільки owned synthetic child.
Snapshot errors теж зберігаються; звичайний diagnostic error не видається за memory leak.

## Верифікація

Clean clone `/private/tmp/module-build-live-retry-final.Az8uIN/checkout`, точний code SHA вище.
543 тести / 60 файлів — PASS (20,60 s); typecheck workspaces/spikes/architecture, arch:check,
generated docs drift-check, git diff --check — PASS. 193 modules / 719 edges / 16 features / 2 exact exceptions.
Clean tree до/після. Batch 11:24:30–11:25:46 UTC. Node 22.22.3, V8 12.4.254.21-node.56,
Yjs 13.6.33, Hocuspocus 4.7.0, Apple M2 Max / arm64 / Darwin 25.6.0.
Development batch: ще 36 циклів на dirty `84257b9`, окремий report, не підміна clean evidence.
Два початкові TDD тести впали на stub; окремий CLI test — до інтеграції нового режиму.

Змінено дев'ять tooling/tests/docs/metadata/script файлів. Production packages і lockfile незмінні;
PG/browser цього разу не повторювали. npm ci reported 18 advisories (6 high), remediation не робили.
Чужі i18n/uk.ts, styles.css, SitemapPage.tsx та sitemap-more.mjs лишилися недоторканими.
Немає push/PR/deploy/live DB, змін старого module.build чи вмикання production cache.

## Межі та наступний крок

Шість циклів на сервер — bounded synthetic stress, не multi-day soak, browser/IDB, real HTTP sessions,
реальний DB rollback, native-resource census або прискорення reconnect. GC queries й optional heap
не атомарні. Історичний intermittent all-object failure не відтворено й не пояснено; runtime fix не заявлено.
Пропозиція наступного зрізу: повторні failure/retry на одному PostgreSQL-backed сервері в owned
ізольованій DB, з atomic rollback checkpoint pair і звіркою receipt/bytes після кожного циклу.
Це розширення наявного RECOVERY-PG2 (зараз один failure/retry), не production deployment.
Production cache, aggregate budget, SLO і conflict policy лишаються окремими відкритими рішеннями.

## Незмінні артефакти

Префікс `raw/projects/penpot-ai/2026-10-14-live-retry-cycles-`:

- report.json: clean 36 cycles, SHA256 `e2837cc7e7698872f4cc518c75f3fb24eae178dc24b4cb2c8b041733b42747c4`.
- development-report.json: dirty 36 cycles, SHA256 `6ac09babe32452e1547aecd8d24d71c075166cb6fea0ad3c92b6f30d4e2559b9`.
- default-regression-report.json: clean старого mode, SHA256 `a29fae11bfaab469d3fa2b7db350bd4f55fa10631ec51707eda0ccf36094af12`.
- context.json: clean MB-LIFECYCLE-002, 239 files; source fingerprint
  `b95f43e85fec185ba2cb82df0b76ef98cb0f668cd23a0dd00f27780dc8959b5f`, file SHA256
  `e9ddd57d05a389f8786fd7d70f2d8e3cb6828b309f082e6ac8b86c77e92ebced`.
- verification.md: команди та stdout перевірок.

Original report: `/var/folders/yn/p9h_nkp53k3f9hkd0bbz2qnc0000gn/T/module-build-default-lifecycle-i93tx6/report.json`.
Історичні raw та census failures збережені без змін.
