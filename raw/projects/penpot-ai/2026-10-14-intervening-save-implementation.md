# module.build-next — retry after intervening peer edits

2026-10-14. Богдан: «бери далі». Продовження lost receipt / SIGKILL зрізу 53a2984.
План до коду: wiki `c10ff9e`, raw/notes/2026-10-14-module-build-intervening-save.md.
Код `c3bfbf3a8215fc0dea4cb5580861c1be5a2006ee` у /Users/bogdanmatviiv/module.build-next.

## Перевірена поведінка

SAVE-PG6 / RECOVERY-PG8 додають два cases до existing committedWithoutReceipt helper:
1k фігур/signed cookie та 10k/raw session token. Старі unchanged cases збережені.
Production HTTP/session/WS/store у owned child та disposable PostgreSQL 17.6, current Drizzle schema.
Збережений document commit перевіряється незалежним DB читанням, receipt не доставляється, child отримує
SIGKILL. DB лишається живою, graceful save перед crash немає; той самий test-only send hook без змін.

Новий процес спершу читає last commit порожнім клієнтом. Цей peer змінює width 123 → 321 і видаляє
іншу фігуру, зберігає новий DB revision. Original draft увесь час відключена: assertion підтверджує
старий width і наявність уже видаленої peer фігури. Тобто це справді stale draft, не оновлена копія.

Після reconnect тієї самої Y.Doc без нових offline writes обидва клієнти мають peer дизайн.
Два нові save request IDs підтверджують peer revision, відмінний від lost receipt revision.
Snapshot bytes, updated_at, modified_at/file xmin та original pair bytes/metadata незмінні.
Positive-controlled snapshot counter: **3 → 3** у кожному case; **0 нових recovery-пар**.
Два comment-index UPDATEs у кожному case рахуються окремо — це не zero SQL/auxiliary writes.
Початкові 3 counted snapshot writes включають positive control до live load, lost-receipt commit і peer commit.

Пізніше перший клієнт змінює width на 789 і видаляє ще одну фігуру; peer deletion збережена.
Очікувані peer/later designs будуються незалежно зі committed bytes, не з фактичного retry результату.
Новий receipt звіряється з DB до cleanup, третій процес читає later design і той самий revision.

SAVE-AC7 окремо перевіряє SaveState generation: після reconnect request приходить remote update;
ні старий lost receipt, ні successful receipt для вже застарілої generation не ставить saved.
Потрібен наступний matching request/reply. useDocument підписує changed() на всі Y.Doc updates.
Це unit state machine, не browser/IndexedDB доказ.

## Результати та контроль

Чиста detached копія c3bfbf3, Node 22.22.3: **547 основних тестів / 61 файл + 43 access PG +
3 persistence PG**, typecheck, architecture/check, generated docs/check, diff/check — PASS.
Нові cases: 2 SIGKILL, 6 різних child processes (3 послідовно на case), 2 збережені recovery-пари,
4 retained-draft confirmations, 0 receipt/DB mismatches. Graph: 193 modules / 719 edges / 2 exceptions / 16 features.

Негативний контроль після sync навмисно повертав width до 123 у test-only branch: 2 очікувані failures
на expected 321 / received 123, попередні 41 tests PASS. Це перевірка чутливості assertion, не знайдений
production defect і не policy для справжніх нових offline edits. Після видалення лише цього fault рядка,
без зміни очікувань, development 43/43 PASS; незалежний clean commit повтор також 43/43 PASS.
Обидві development спроби зі scalar reports/failure excerpt збережені в сусідньому JSON.

Production runtime/UI/auth/store/cache та dependencies/lockfile/CI не змінені. Оновлено лише tests,
acceptance/invariant/evidence limits і README/architecture docs. Browser не повторювали.
npm ci знову показав 18 advisories, з них 6 high; audit fix не запускався.
Access output містить mb:verification-unavailable у prior crash/restore cases; assertions PASS.
Причину цих асинхронних warnings окремо не діагностували; verification зберігає їх, без claim silent/harmless run.

## Межі й збережений стан

Peer commit упорядкований до stale-draft reconnect; немає нових offline edits у returning draft.
Це не concurrent same-field conflict resolution, усі schedules/transport-size combinations, browser/IDB,
DB/host/disk crash, multi-server, exactly-once operations, soak, reconnect speedup чи approved SLO/RPO/RTO.
NFR/budget/conflict policy лишаються відкритими. Production cache off, історичний intermittent retention
failure не пояснений. Цей зріз додає регресійний захист, не виправляє runtime bug.

Owned clean containers 4fc02fc1b9ec / 45c8d8cd4d40 видалені runner разом із disposable volumes;
owned test children/containers не лишились, clean checkout чистий.
App/API PIDs 234/235 збережені: HTTP 200 / health ok; user DB 5433 не чіпали.
Hashes чужих Sitemap/i18n/styles/e2e файлів незмінні, вони поза комітом.
Без .env/live DB, push/PR/deploy або змін старого module.build.
