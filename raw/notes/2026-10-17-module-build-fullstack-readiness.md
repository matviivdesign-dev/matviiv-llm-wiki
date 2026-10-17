# Full-stack і readiness — локальна реалізація 2026-10-17

Продовження запиту `2026-10-17-module-build-continue-until-complete.md`.
Код c520fb5 + збережені локальні зміни у module.build-next; старий застосунок не змінювали.

MB-FULLSTACK-001: `npm run test:fullstack` використовує existing owned-PG runner, який створює тільки
свій labelled container. Fixture перевіряє label/loopback port до SQL, генерує current Drizzle schema,
запускає справжній main.ts із явним production env та окремими assets/fonts/mail/flow/templates paths.
Жодних local .env/живих акаунтів; browser HTTP/WS до інших origin блокуються. GET desktop bridge
127.0.0.1:9003/health явно abort як «bridge unavailable», не запит до живого bridge. Auth/store не mocked.

Chromium працює з built dist: UI signup → New file → клавіатура/миша малюють прямокутник → saved/SQL bytes.
main.ts отримує SIGTERM і завершується 0; новий процес та чистий browser context входять через UI,
бачать той самий layer після reload. Інший tenant отримує 404; видалення DB session зупиняє активний
редактор, HTTP /api/me дає 401 навіть із cookie cache. Document bytes не змінились.
Окремий CI job додано, remote run не запускався.

Перші development failures: конфлікт manual/runner tracing, Layers не вибрано, два New file buttons,
синтаксична описка, localStorage init у opaque frames і очікуваний optional bridge probe.
Виправлено fixture/selectors, не послабляли збереження чи доступ. Траси Playwright веде сам.
Перший завершений full-stack прогін: 1 PASS / 26.5 s, fullstack-state-JNW9ts.

MB-HEALTH-001: /health — liveness; /ready — {ok}, no-store, 200/503. До WS startup та під час shutdown
не ready. Core DB probe без читання user bytes; 1 s deadline/cancel, 1 s cache, single-flight, незавершена
query після timeout блокує нові probes замість накопичення. 4 unit cases пройшли.
Real main/PG: pause лише owned DB → ready 503, health 200, 10 concurrent checks не зависають;
resume → ready 200; після цього full UI scenario проходить.

Останній прогін: **2 full-stack tests PASS, 30.9 s**, evidence `test-results/fullstack-state-yBDJU6`;
owned container 29668378b872 прибрано разом із його test volume. Typecheck/lint PASS.
Це не migration replay, public TLS/proxy/rate-limit policy, in-flight shutdown/crash, write/disk guarantee,
повна endpoint/role матриця, external monitoring чи capacity/SLO. Наступний локальний зріз — migrations.
