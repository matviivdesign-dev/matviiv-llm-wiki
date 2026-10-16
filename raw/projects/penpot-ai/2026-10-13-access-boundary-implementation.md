# module.build-next — real HTTP/session/WS access boundary, implementation evidence

2026-10-13. Богдан: «працюй далі». Продовження executable architecture після safe batches.
Контракт до коду: wiki `54f22ab`, `raw/notes/2026-10-13-module-build-access-boundary.md`.
Code baseline `9efd444`; реалізація `d8290d42277a4642b14aa2e86b3859509600eb80`, локальний main.
Жодних push/PR/deploy, зміни старого `~/module.build` чи звернення до користувацьких БД/акаунтів.
Чужі незакомічені uk.ts/styles.css/SitemapPage.tsx/sitemap-more.mjs не включені в коміт.

## Відтворення до виправлення

Початкові 11 інтеграційних тестів дали 7 failures, але 5 були 429 на створенні fixtures:
production signup rate limit поклав synthetic clients в один bucket. Це не зараховано як дефекти доступу.
Harness лишив production rate limiting увімкненим; незалежні signup fixtures отримали різні адреси
198.51.100.x у x-forwarded-for. Це ізоляція тестів, не перевірка production proxy trust.

Повторний baseline: 14 tests, 9 failed / 5 passed, без 429. Відтворено:
- HTTP /me повертає 200 з реальною signed cache cookie після DELETE session або DB expires_at у минулому;
- WS raw token у цих випадках відхиляється, але кешована signed cookie все ще дає admission;
- власник читає chat за прямим ID після видалення членства в команді його файла;
- HTTP mutation і WS admission приймають чужий Origin;
- malformed file UUID викликає PostgreSQL error і HTTP 500;
- захищена відповідь не містить no-store.
Це дев'ять падінь перевірок, не дев'ять незалежних вразливостей і не live exploitation.

## Зміни

packages/server/src/auth.ts: freshSession bypasses cookie cache на protected requests/admission,
зберігаючи UI cookie cache. api.ts повторно використовує перевірену session; identity не з payload.
request-policy.ts: точний Origin allowlist, production — configured app origin, dev — ще два localhost
aliases; literal null/empty/foreign відхиляються. Відсутній Origin дозволений лише з credentials.
Named API middleware перевіряє resource UUIDs; fileById також перевіряє file ID з інших входів.
Перший generic wildcard middleware не бачив route params: інтеграційний тест спіймав chat SQL 500;
замінено explicit named scopes без ослаблення очікувань. Protected responses — no-store, включно з version bytes.

Chat GET/PATCH/DELETE: власник плюс чинний canOpen для chat.fileId. Існуючі team member read/write,
file-version scoping, public assets/fonts не перепроєктовані. documents.ts перевіряє Origin, UUID,
fresh cookie session або чинний DB raw token та canOpen до document load. Активні з'єднання не переавторизовує.

http.ts — production composition без listeners; main.ts запускає його. Тест імпортує саме http.ts та
production documents.ts; не дублює HTTP routes і не підмінює auth, canOpen чи DB store.
Feature MB-ACCESS-001 зареєстрований у architecture/catalog.ts: intent/invariants/contracts/7 acceptance IDs,
виконувані test references, flow, evidence limits. Generated docs оновлені; правила й exceptions не послаблено.

## Harness і безпека виконання

npm run test:access:postgres використовує існуючий isolated runner з окремою vitest.access.config.ts.
Runner створює labelled PostgreSQL 17.6 на loopback випадковому порту. До schema writes тест перевіряє
container ID/label/port та URL спеціальної БД. .env не читається, production pool імпортується лише після
підстановки перевіреного URL. DDL генерується з повних чинних Drizzle tables, не replay міграцій.
HTTP/WS слухають loopback ephemeral ports. Signup через справжній auth handler створює synthetic accounts;
тест перевіряє наявність signed token і session_data cookies, не записує їх у wiki чи логи.
Sessions/memberships змінюються тільки в одноразовій БД. LLM/ComfyUI не викликаються.
Після прогонів закриті clients/listeners/pool; видалено лише належні runner контейнери та test-data volumes.
Одноразові дані не зберігаються; жодних даних користувача не видалено.

Поточні 15 integration tests:
- справжня cookie, anonymous/forged, revoked/expired HTTP, body/query userId spoof;
- foreign team file/version reads і mutations без зміни DB, mismatched version ID;
- дозволений teammate та chat read/update, chat denial після membership removal;
- WS anonymous/forged/cross-team/missing/deleted files, removed membership, revoked/expired raw/cookie;
- друга заборонена document admission на вже авторизованому multiplexed socket;
- foreign/null/production-localhost origins, malformed route/body/WS IDs, no-store successes/denials/version bytes;
- cookie і raw-token teammates: edit → real HTTP snapshot/restore → peer state → save receipt → DB bytes.
Два pure policy tests у default suite перевіряють точне порівняння origins, dev aliases та UUID syntax.

## Перевірка exact commit

Окрема чиста копія `/private/tmp/module-build-access-verify.6j9UKg/checkout`, detached d8290d4,
без .env, untracked WASM та паралельних продуктових правок. Node 22.22.3.
- npm ci --no-audit --no-fund: 525 packages; lockfile не змінено.
- npm test: 393 passed / 42 files.
- npm run typecheck: passed.
- npm run arch:check: 179 production modules, 691 local edges, 6 features, ті самі 2 exact exceptions.
- npm run arch:docs -- --check та git diff --check: passed; git status clean.
- npm run test:persistence:postgres: 2 passed, включно з попереднім crash/restart evidence.
- npm run test:access:postgres: 15 passed. Обидва контейнери/volumes видалені після прогонів.
- arch:context MB-ACCESS-001: revision d8290d42277a4642b14aa2e86b3859509600eb80, workingTree clean,
  policy.ok true; contentSha256 7e212de40a3bc5535733dc8392c237fd62db456418c4892ed68ebe11ab9d88a2.
Frozen schema/application fixtures не змінювались.

Окремо в shared working tree з локальними renderer artifacts: test:persistence:browser — 1 passed,
APP-BROWSER1/BATCH-BROWSER1/SAVE-BROWSER1 (actual Workspace UI/AI/renderer/undo/save/reconnect).
Browser harness має mocked HTTP metadata й isolated WS store: це регресія UI, не auth/security evidence.
CI YAML включає нову suite, але remote CI/branch protection не запускались і не налаштовувались.

## Межі й наступний крок

Fresh session — на protected HTTP request/new WS document admission. Уже відкриті WS subscriptions
не закриваються миттєво після revoke/expiry/membership removal; отримані bytes не відкликаються.
Concurrent permission check+mutation не атомарний. Наступний запропонований зріз — active WS revocation
із окремим контрактом, негативними тестами та узгодженням поведінки незбережених локальних змін.
Історичне питання в waiting про «5 хвилин» слід уточнити: нові protected requests уже не чекають cookie cache,
але відкритий WS — інша межа, не гарантований п'ятихвилинний timeout.

Не повний endpoint/security audit, RBAC redesign, CSRF certification, public-asset policy, proxy/secret
hardening, migration replay чи release certification. Fresh DB checks мають вартість на кожному request;
навантаження/SLO/HA не вигадували. Offline conflict policy, active-session policy та NFR — waiting.
