# module.build-next repeated PostgreSQL recovery retry

2026-10-14. Богдан: «Далі», після live-server diagnostic `b05c590`.
Беремо наступний погоджений напрям: повторні checkpoint failures/Retry на справжньому PostgreSQL,
тільки у власному одноразовому Docker-середовищі, без production DB або старого module.build.

План до коду: розширити наявний access.postgres suite та MB-RECOVERY-001, не створювати другий
production save/auth/checkpoint шлях. Два synthetic workloads (1k/cookie, 10k/raw-token), по шість
циклів на тому самому сервері; окремий anchor лишається активним. Reused/distinct target files,
kept peer / natural unload / denied-then-allowed retry, відмова першого або другого рядка recovery-пари.

Критерії: SQL fault справді спрацював; жодної половини pair чи зміни live/DB design після failure,
та сама чернетка після denial і Retry; успішний retry створює рівно одну пару before/prepared,
із правильним вмістом/власником/групою. Унікальний save receipt звіряється з DB bytes до cleanup;
новий provider після native unload читає той самий дизайн. Anchor редагується/save у кожному циклі.
Справжні HTTP sessions/membership та production adapters, жодних auth/store mocks.

Спочатку failing regression/spec, потім implementation; fault controls тільки у disposable DB.
Виконати повні unit/type/arch/docs, owned access і persistence PG suites на чистому коміті.
Production/browser змін не плануємо; якщо виявиться runtime defect, окремий regression/fix і browser
перевірка. Зберегти reports з усіх діагностичних спроб, не приховувати failures і не послаблювати AC.

Межі: це bounded real-DB regression, не DB kill/restore drill, multi-day soak, p95/SLO, browser/IDB
чи memory census. Старий intermittent retaining path лишається невідомим. Production cache off;
NFR/budget/conflict policy не обираємо. Без push/PR/deploy/live data, чужі Sitemap/i18n/styles edits
зберігаємо. Wiki план і фактичний результат — окремо; scoped пошук оновити з результатом.
