# module.build-next — recovery/runtime gates, 2026-10-17

Продовження дозволу Богдана «коли завершиши це бери наступні задачі поки не завершиши все».
Стан c520fb5 + локальні зміни, до фінального коміту. Старий module.build і live data не змінювалися.

## Реалізація та докази

- Versioned migrations: committed 0000 baseline (26 таблиць) + 0001 flow_job ownership (27-ма).
  CLI db:migrate check|apply приймає лише explicit DATABASE_URL, без .env/default/auto-start migration.
  Перевіряє exact hash/timestamp prefix, відхиляє невідому стару схему/майбутню історію; session advisory
  lock на dedicated connection, existing Drizzle transactional migrator. 3 unit + 7 owned-PG tests PASS:
  fresh/repeat/concurrent apply, failed-DDL rollback, modified history, additive upgrade, connection loss,
  справжній 0000→0001 зі збереженим file та FK cascade. Baseline SHA256:
  ed09416d67b9148f7c394a354696a2700716c3c9f1f1c18017c226987737e05a.
  pg_terminate_backend виявив postgres-js uncaught socket.write null: перевіряється в окремому CLI child,
  exit 1 і rollback; це не виправлення драйвера. Legacy adoption/live apply/реальний release downgrade не зроблені.
- Backup drill: synthetic custom pg_dump + assets/fonts/flow/mail/templates/library/AI usage/AI limits config.
  SHA256 inventory включає empty directories, відхиляє symlinks/special files; не є encryption/authenticity.
  Restore до іншої owned DB, перевірки Yjs/document/recovery bytes, ownership, thumbnails і disk inventory.
  1 PG test PASS 1.55 s; test-results/backup-drill-650ZGb. Source synthetic asset навмисно знищено після
  snapshot, аби restore не читав його. Тільки власні containers/volumes прибрано. Це не RTO чи off-host backup.
- Flow bug: маючи власний fileId і чужий jobId, можна було отримати чужий Comfy output. Два regression
  tests до fix: 404 expected / 200 actual (43 інших PASS). Тепер durable flow_jobs binding записується перед
  ack, uncached polling перевіряє job/file ownership перед upstream. Після: 45 access/recovery PG PASS
  (98.65 s). Unknown legacy pending jobs fail closed; cached files залишено. Queue+DB не atomic;
  попередні можливі копії автоматично не видаляються. Migration 0001 потрібна перед новим app.
- Assets: real-browser upload/navigate SVG відтворив script execution (marker yes), артефакти
  test-results/security-svg-before. Тепер nosniff + існуюча library CSP (default-src none, sandbox,
  inline styles) спільні для assets/library. Full-stack підтвердив blocked script і SVG image decode.
  Public-by-id visibility незмінна; старі immutable cached responses потребують deployment cache plan.
- Binary uploads: readBoundedBody рахує streamed bytes навіть з неправдивим Content-Length, cancel/release
  при 413. 4 unit tests, real oversized photo 413 без нового asset. Збережено caps API/import/thumb/assets,
  Flow, fonts і library. Це не загальна політика JSON/SVG text, slow body, decompression чи concurrency.
  Early rejection спричинило Vite proxy EPIPE, клієнт отримав 413, сервер продовжив роботу.
- npm start: start.ts примусово production перед dynamic import main.ts, навіть якщо зовнішнє NODE_ENV
  development. Config child checks PASS, dev command окремий; manual main.ts може обійти start wrapper.
- Full-stack bootstrap тепер використовує committed migrations, а не generated DDL; усі data dirs
  ізольовані, включно з library/AI usage/config. 3 scenarios PASS 31.2 s, fullstack-state-nz941H:
  paused-PG readiness; UI/session/durable restart/tenant/revocation; SVG sandbox + binary body limit.
  Intermediate CSP failure був fixture localStorage init в sandbox; init тепер не виконується на /api/.
- Підсумковий локальний прогін: 761 unit/contract tests / 98 files PASS (39.48 s); typecheck/lint/
  arch:check/arch:docs -- --check PASS: 290 modules, 1175 edges, 2 existing exceptions, 27 features.
  Додатково 3 persistence PG PASS, 7 migrations PG PASS, backup PASS, 45 access PG PASS.
  Gitleaks 8.30.1: 207 commits та working tree без витоків у scope правил; negative control PASS.

## Межі та залишок

Fresh npm audit: 0 high/critical, 7 moderate + 4 low (3 roots). Reviewed usage:
old esbuild Drizzle loader uses transforms, not serve; Mammoth browser extraction bundle does not include
argparse/sprintf path; KaTeX fix needs Mermaid math compatibility review. Це не blanket unreachable proof
чи прийняття ризику. Джерела:
https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99
https://github.com/alexei/sprintf.js/issues/237
https://github.com/KaTeX/KaTeX/security/advisories/GHSA-238p-pmpm-9mq7

Async запитано, відповіді ще немає: invited/private team чи public signup з AI approval; share selected pages
як server confidentiality чи whole-document share з presentation filter. Також відкриті offline/restore policy,
active editors/hot-document profile і SLO/RPO/RTO. Без цих відповідей не вибирали policy мовчки.
Off-host storage/key custody/retention, live legacy DB adoption/restore, deploy/remote required checks,
TLS/proxy/monitoring, ширша resource/access matrix і WASM reproducibility лишаються відкритими.
Поточні тести не доводять 1000-user capacity. Historical lifecycle failures не прибрано з evidence.
Новий Ponytail audit — окремий snapshot; fixes перетинаються з #1, #2 і частково #22, не закривають усі 40.
