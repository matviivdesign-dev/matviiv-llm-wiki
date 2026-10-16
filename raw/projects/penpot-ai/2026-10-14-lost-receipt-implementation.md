# module.build-next — committed save with a lost receipt

2026-10-14. Богдан: «роби далі» після пропозиції перевірити crash після document commit, до receipt.
Код `53a29844dd7fc0530211201b0f082342d7f98b51` у `/Users/bogdanmatviiv/module.build-next`.
Wiki-план до коду: `6bbf130`, raw/notes/2026-10-14-module-build-lost-receipt.md.
Уточнення SQL witness до правки тесту: `9645c1f`, raw/notes/2026-10-14-module-build-lost-receipt-probe.md.
Продовження pre-commit crash зрізу `f5e08f1`, не заміна його історичних доказів.

## Сценарій і результат

SAVE-PG5 / RECOVERY-PG7 розширюють existing owned-PostgreSQL access suite: 1k фігур/signed cookie,
10k/raw session token. Поточна повна Drizzle schema, production HTTP/session/WS/store composition;
не replay історії migrations. Test-only child wrapper утримує лише receipt заданого request ID.
Оригінальний handler виконує auth, flush/DB commit і post-save guard. Parent незалежно читає DB,
звіряє revision/дизайн із відповіддю, перевіряє відсутність її доставки та вбиває точний child SIGKILL.
Після recovery-пари є ще live edit: фактичний document commit відрізняється від prepared recovery copy.
Немає graceful save перед crash; PostgreSQL postmaster лишається живим.

Новий процес і порожній клієнт спершу читають committed дизайн без старої draft. Далі та сама retained
Y.Doc підключається новим transport. Повторні save requests із новими IDs підтверджують той самий revision.
Bytes, document updated_at, file modified_at/xmin та original recovery pair bytes/metadata незмінні;
0 додаткових recovery-пар і 0 snapshot-column UPDATEs під час no-op confirmations.
Пізніші edits/deletion отримують інший DB-matched receipt; третій процес читає саме їх.

Чиста detached копія `53a2984`, Node 22.22.3: **546 основних тестів / 61 файл + 41 access PG +
3 persistence PG**, typecheck, architecture/check, generated docs/check, diff/check — PASS.
Нові cases: 2 SIGKILL, 6 різних child processes (3 послідовно на case), 2 цілі original recovery-пари,
2 fresh-observer confirmations і 4 retained-draft retry confirmations, 0 receipt/DB mismatches.
Обидва snapshot counters: 2 → 2; по 3 auxiliary comment-index UPDATEs під час reconfirmation.
Один початковий counted snapshot UPDATE — test positive control до live load; це не production edit.
Graph незмінний: 193 modules / 719 local edges / 2 exact exceptions / 16 features.

SAVE-AC6 окремо перевіряє SaveState: timeout не вгадує commit, reconnect/pending changes чекають
нового request, запізніла стара відповідь не ставить saved. Це unit state machine, не browser/IndexedDB evidence.

## Невдалі спроби та точність вимірювання

Негативний контроль доставив утримувану відповідь: рівно 2 очікувані failures, попередні 39 tests PASS.
Перший run із реально утриманим receipt/SIGKILL теж дав 2 failures: занадто широкий document xmin witness.
Bytes/updated_at/modified_at/file xmin лишились незмінними, але indexComments оновлює comments_indexed_at
у тому самому documents row (packages/server/src/comments.ts). Тому physical row xmin змінюється.
Це не data-loss bug і не підстава змінювати runtime заради тесту.

Після зафіксованого уточнення test-only SQL triggers окремо рахують UPDATE OF state,updated_at і
UPDATE OF comments_indexed_at. Positive controls до live load доводять: навіть SET state=state збільшує
snapshot counter, index-only UPDATE — лише index counter. Строгі bytes/metadata/pair checks збережено.
Тобто доведено no-op snapshot, **не zero SQL/auxiliary writes**. Corrected development: 41/41 PASS;
на чистому коміті незалежний повтор: 41/41 PASS. Усі три спроби з reports і failure excerpts збережено.

Access suite знову містить mb:verification-unavailable у prior crash/restore cases; assertions пройшли.
Причину асинхронного warning окремо не встановлювали; не називаємо його доведеним harmless cleanup.
Verification зберігає warning excerpts, а не заявляє silent run. npm ci: 18 advisories (6 high);
залежності/lockfile незмінні, audit fix не запускався.

## Межі та збережений стан

Змінено тільки tests/helper, acceptance links/invariant/evidence limits та README/architecture docs.
Production runtime/UI, auth/store/comment indexing, cache/conflict policy, dependencies/CI не змінені.
Browser повторно не запускали. Ownership guards, loopback ports, nonce/PID, bounded waits/watchdog
і cleanup застосовуються лише до owned synthetic child/PG; без .env і live DB.

Це контрольована send boundary при живій PostgreSQL: не DB/host/disk failure, не всі crash windows,
не exactly-once operations, browser/IDB loss, HA, soak, reconnect speedup або production SLO/RPO/RTO.
NFR/budget/conflict policy не обрані; старий intermittent all-object retention failure не пояснений.
Production cache лишається off. Повторне comment indexing — можливий окремий optimization slice, не цей fix.

Clean containers d80aadac40a7 / 8d77e1c19b62 видалені runner разом із disposable volumes;
owned test children/containers не лишились, clean checkout без змін.
Локальні app/API PIDs 234/235 збережені: app HTTP 200, API health ok; user DB на 5433 не чіпали.
Чужі Sitemap/i18n/styles/e2e hashes незмінні й поза комітом. Без push/PR/deploy чи змін старого module.build.
Повні scalar reports, два context packs, command excerpts і development attempts — поруч із цим файлом.
