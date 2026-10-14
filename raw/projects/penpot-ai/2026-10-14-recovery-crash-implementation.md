# module.build-next — process crash between recovery and document commit

2026-10-14. Богдан: «Далі — перевірити аварійне падіння сервера між створенням recovery-копій і
збереженням документа. - роби». План до коду: wiki `3ede151`,
`raw/notes/2026-10-14-module-build-recovery-crash.md`. Код:
`f5e08f1b339b24848f67f3c42b60e45fca9fc61f` у `/Users/bogdanmatviiv/module.build-next`.

## Що перевірено

Додано RECOVERY-PG6 / SAVE-PG4 до existing access PostgreSQL suite. Окремий child запускає production
HTTP/session/WS/store composition на owned PostgreSQL 17.6, без .env, на випадкових loopback портах.
Ownership перевіряється до runtime imports; IPC має nonce/PID, child має watchdog і завершується при втраті parent.
Standalone child відхиляється unit test. Existing CI вже виконує обидва PG suites.
Access schema береться з поточного Drizzle schema, не replay історії migrations.

Два cut points: (1) test-only wrapper existing beforeSync після справжнього checkpoint commit, до native apply;
(2) advisory lock у test-only metadata trigger після document upsert, до commit. У другому випадку peer уже
бачить нові edits, pg_locks показує заблокований SQL backend. Parent незалежно читає committed recovery pair
і попередні document bytes/updated_at/modified_at; successful receipt для незбережених edits відсутній.
SIGKILL лише власному ChildProcess, фактичний exit signal перевірений, graceful save перед crash немає.
PostgreSQL postmaster не перезапускається; заблокована transaction після crash відкочується.

Новий процес спершу відкриває документ порожнім клієнтом без старих draft/peers: читає останній commit,
не автозастосовує prepared snapshot. Обидві recovery-копії лишаються byte-for-byte/metadata незмінними.
Real HTTP History list/preview доступні власнику, інша команда отримує 404 на bytes.
1k/cookie відновлює prepared копію через existing HTTP History restore; 10k/raw-token підключає ту саму
retained draft Y.Doc новим transport. Обидва маршрути перевірено в обох cut points — 4 випадки.
Draft reconnect після crash створює ще одну пару; History restore лишає одну. Це не save-only Retry.

Новий save receipt звіряється з фактично committed DB bytes до graceful cleanup; повторний no-op save
не міняє metadata. Ще один новий процес читає відновлений дизайн і той самий revision без додаткових пар.

## Результати

Чиста detached копія `f5e08f1`, Node 22.22.3: **545 основних тестів / 61 файл**, **39 access PG**,
**3 persistence PG**, typecheck, arch/check, generated docs/check і diff/check — PASS.
4 SIGKILL, 12 різних child processes (по 3 послідовні на case), 2 unfinished SQL transactions,
4 збережені original recovery-пари, 2 додаткові пари на draft reconnect, 0 receipt/DB mismatches.
4/4 fresh starts без auto replay. Production graph незмінний: 193 modules / 719 edges / 2 exceptions / 16 features.

Негативний контроль: SIGTERM замість SIGKILL дав рівно 4 очікувані failures; 35 попередніх тестів пройшли.
Після SIGKILL — 39/39 у development і повторно на чистому коміті. Це не знайдений production bug.
Спроби збережені в development-attempts.json; чисті scalar reports/context/command excerpts — у сусідніх файлах.
Clean access output містить guard warning mb:verification-unavailable під першим crash case і пізнішими
restore cases; assertions пройшли. Причину цього асинхронного warning окремо не встановлювали, не називаємо
його доведеним harmless cleanup чи новим crash defect. Excerpt збережено у verification.

Оновлено MB-RECOVERY-001 / MB-PERSISTENCE-001, acceptance links/invariant/evidence limits, README,
architecture guide/generated docs; typecheck включає нові test helpers. Runtime/UI, dependencies/lockfile,
conflict policy та cache не змінювали. Browser не повторювали. npm ci: 18 advisories, з них 6 high; audit fix не запускали.

## Межі й далі

Це дві контрольовані точки падіння collaboration process при живій DB. Не всі crash windows, не DB/host/disk
failure, не browser/IndexedDB loss, не повна size/transport/recovery matrix, не HA, не soak, не reconnect speedup
чи approved RPO/RTO. Відновлення явне; автоматичного replay не додавали. NFR/budget/conflict policy відкриті.
Старий intermittent all-object retaining path не пояснений; production cache off.

Наступна пропозиція, не реалізація: окремо перевірити іншу межу — document commit уже відбувся,
але сервер упав до доставлення save receipt клієнту. Перевірити повторне підтвердження без зайвих записів;
не виводити цю гарантію з поточного pre-commit crash тесту.

Clean test containers b0da4615d371 / 227910b04b7a видалені runner разом із disposable volumes;
owned crash children не лишилися, чиста копія без змін. Локальні app/API PIDs 234/235 збережені,
app HTTP 200, API health ok. Чужі Sitemap/i18n/styles/e2e hashes незмінні, поза комітом.
Без push/PR/deploy/live DB чи змін старого module.build.
