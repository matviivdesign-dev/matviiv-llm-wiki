# module.build-next: release, security і shutdown — 2026-10-17

Джерело: виконання запиту «бери в роботу те що залишилось … коли завершиш одне переходь до іншого».
Код: `/Users/bogdanmatviiv/module.build-next`, HEAD `c520fb5` + локальні зміни. Старий `module.build` не змінювався.
Це evidence локального зрізу, не сертифікація production чи завершення всього архітектурного плану.

## Зроблено послідовно

1. Повторно перевірено актуальний код, а не лише результати 14 жовтня. Початковий граф: 283 модулі,
   1161 local edges, 2 exceptions, 18 features. Дев'ять нових lint errors у Promise executors
   виправлено без зміни поведінки чи послаблення правил.
2. MB-RELEASE-CI-001: production build через Vite саме app workspace; автоматичний smoke готового dist,
   login/reload, fonts і SHA-256 renderer WASM. CI: immutable SHA для Actions, read permissions,
   timeout/concurrency, Node 22.23.3, build перед UI. Локальний runner повторює CI у pinned Linux ARM64.
3. Clean container виявив EACCES при копіюванні read-only npm font directories. Виправлено через
   Vite asset emission, без chmod чи копіювання прав. Результат `test-results/ui-container-DugYjw`:
   npm ci + renderer restore + build + 2 production smoke + Workspace + 2 visual tests / 4 незмінені
   еталони пройшли. Попередню невдалу копію `ui-container-uJqdTN` збережено.
4. MB-SECURITY-CI-001: Gitleaks 8.30.1, checksum бінарника у CI; скан Git history й Git-visible tree,
   redacted output, без довіри до inline allow-comments. Окремий synthetic-token test перевіряє детектор.
   Вісім Figma fileKey — ідентифікатори документів, не auth keys; виняток лише для exact property,
   generic-api-key rule і 8 fixture paths. Token у тому самому файлі або fileKey поза fixture не ігнорується.
   Фінально 207 доступних комітів і робоче дерево: скан пройшов; detection control — 1 тест пройшов.
5. Dependency remediation: lodash-es 4.18.1, scoped nanoid 3.3.20 / 5.1.16, Sass 1.105.2 та його closure.
   API/lock regression tests пройшли. Не робили broad audit fix --force, downgrade Excalidraw/Mammoth
   чи unrelated upgrade auth/Hocuspocus. npm ci пройшов локально й у чистому контейнері.
   npm audit: було 21 affected entries / 6 high, стало 11 / 0 high/critical, 7 moderate + 4 low.
   Gate падає на high/critical та помилці registry; це не «нема вразливостей».
6. MB-CONFIG-001: production не стартує з development secret чи без явних DB/origins/secret.
   Порти валідні й різні; помилки називають keys, не credentials. 3 тести. Дозволений explicit HTTP
   для owned tests/private upstreams не означає, що public TLS/cookies/proxy вже перевірено.
7. MB-SHUTDOWN-001: один власник SIGINT/SIGTERM; Hocuspocus native handlers вимкнені в composition.
   HTTP admission/maintenance → document drain → DB close. Deadline 10 s; помилка/timeout — exit 1,
   не прихований exit 0. Повторні сигнали ділять одну promise. Purge не overlap і не стартує після stop.
   10 тестів, включно з реальними child-process signals та Hocuspocus з контрольованим in-memory store.

## Перевірки й межі доказів

- Останній повний suite: **745 тестів, 93 файли — PASS**, 49.45 s; Node 22.23.3.
- Typecheck, lint і arch:check пройшли; фінальний граф 285 модулів / 1164 edges / 2 exceptions / 22 features.
- Після config change: owned PostgreSQL **43 access/recovery + 3 persistence PASS**. Лише окремі disposable
  test containers/volumes; не production. Це не перевірка сигналів через deployed main.ts + PG.
- Початковий повний suite мав 5 failures: три timeout 5 s (graph/default-lifecycle) і два live-retry
  shutdown object-count mismatch. Ізольовані прогони пройшли; maxWorkers обмежено до 2. Не змінювали
  census assertions/timeouts, не додавали retry/skip. Історична причина retention не доведена;
  наступні зелені suites не стирають цей факт.
- Production smoke використовує mock anonymous `/api/me/prefs` 401, не справжній login/DB session.
  Workspace та реальні PG suites поки окремі; full-stack browser+HTTP/session/PG ще не зроблено.
- Shutdown: нові TCP upgrades зупиняються першими, існуючі WS можуть слати під час HTTP drain.
  Потім destroy закриває їх. Timeout, SIGKILL, DB/host crash не гарантують збереження всіх незаписаних змін.
- Лишились moderate esbuild через Drizzle loader, sprintf-js через Mammoth/argparse і low KaTeX через Mermaid.
- Upstream WASM/eval/browser-external та large-bundle warnings не приховано. Source-reproducible renderer,
  CSP/performance budget, operational readiness і 1000 concurrent users не підтверджені.
- Push/PR/deploy/paid services/live-data tests не виконувалися. Remote CI й required merge checks не підтверджені.
  Зміни застосунку лишаються у спільному робочому дереві; не комітити чужі penpot-import/zz-e2e правки разом.

## Далі

`docs/architecture/release-readiness.md` у коді — актуальна черга: full-stack browser, runtime security
matrix, real main/PG shutdown drill + readiness/metrics, versioned migration/rollback, backup/restore з
assets, workload/SLO. До production, push чи зовнішньої інфраструктури потрібна окрема команда.
Concurrent offline/restore policy та профіль 1000 users/SLO/RPO/RTO — досі рішення власника у wiki/waiting.md.
Цей запит відновлює архітектурний трек після паузи 15.10; не змінює продуктовий parity track.

Первинні довідки, перевірені під час роботи:
- https://docs.npmjs.com/cli/v11/commands/npm-audit/
- https://github.com/gitleaks/gitleaks/blob/v8.30.1/README.md
- https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency
