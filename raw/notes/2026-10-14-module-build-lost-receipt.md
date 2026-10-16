# module.build-next commit before receipt crash

2026-10-14. Богдан: «роби далі» після пропозиції перевірити document commit, який завершився,
але save receipt ще не дістався клієнту. Продовження f5e08f1. План до коду, не результат.

Розширити existing owned-PG access suite і crash child, MB-PERSISTENCE-001 / MB-RECOVERY-001.
Два synthetic cases: 1k/signed cookie та 10k/raw token, реальні sessions/HTTP/WS/production store.
Після recovery-пари й live apply перехопити лише відповідь конкретного save request на sendStateless
у test-only child wrapper. Оригінальний handler виконує auth, flush, DB commit та post-save guard.
Parent незалежно читає committed bytes/metadata й звіряє revision перехопленого receipt, але клієнт
не отримує його. Hook compatibility перевірити для pinned Hocuspocus 4.7.0; production fault switches не додавати.

SIGKILL лише власному child handle, перевірений signal, без graceful store перед crash; DB лишається живою.
Після restart свіжий порожній клієнт має прочитати саме вже committed дизайн без старої чернетки.
Потім reconnect тієї самої retained draft через новий transport: свіжі save request IDs і receipts.
Без нових edits підтвердження не міняє document bytes, updated_at/modified_at або xmin рядків document/file,
не створює recovery-пар. Це no-op document confirmation, не обіцянка відсутності всіх SQL/службових записів.
Оригінальні recovery copies лишаються byte-for-byte/metadata незмінними.
Пізніші edits і deletion після retry мають отримати новий revision; ще один новий процес читає їх.
SaveState unit test окремо перевіряє timeout/disconnect, ігнорування запізнілого lost receipt і свіжий receipt;
не називати unit state-machine доказом browser/IndexedDB UI.

Негативний контроль спершу пропускає receipt до клієнта: нові тести повинні впасти саме на його відсутності.
Потім увімкнути перехоплення без зміни очікувань. Зберегти всі невдалі спроби. Перевірити unit/type/arch/docs,
owned access/persistence suites на clean commit. Browser повторити, якщо зміниться runtime/UI.

Ownership DB перед runtime imports, minimal env без .env, loopback порти, bounded IPC/watchdog/cleanup.
Не чіпати app/API PIDs 234/235, локальні 5173/5180/5181/5433, live DB, старий module.build і чужі Sitemap edits.
Без push/PR/deploy, нового replay, cache чи conflict policy. Це не DB/host/disk crash, не всі crash windows,
не exactly-once operations, HA, production SLO/RPO/RTO. План і результат окремо у wiki; scoped qmd наприкінці.
