# module.build-next process crash between recovery and document commit

2026-10-14. Богдан: «Далі — перевірити аварійне падіння сервера між створенням recovery-копій і
збереженням документа. - роби». Продовження af22c76. План до коду, не результат.

Розширити existing owned PostgreSQL access suite та MB-RECOVERY-001 / MB-PERSISTENCE-001.
Запускати окремі дочірні collaboration/HTTP процеси з production documents/auth/store composition,
реальними тестовими sessions та current Drizzle schema. Випадкові loopback порти, перевірка ownership
DB до імпорту runtime, обмежені очікування і cleanup лише власних дітей. Локальні 5173/5180/5181/5433
та дані користувача не чіпати; не читати .env і не зупиняти dev server.

Два детерміновані cut points: після checkpoint commit, до native apply; після live apply, коли справжня
document transaction заблокована до commit. Перший — test-only wrapper існуючого beforeSync hook,
другий — owned-DB advisory barrier у metadata update. Parent незалежно перевіряє committed pair,
попередні document bytes/metadata, live/peer стан і відсутність successful receipt для нових edits.
SIGKILL тільки створеному ChildProcess; підтвердити exit signal, без graceful store/cleanup перед crash.
PostgreSQL лишається живим. Після crash перевірити rollback незавершеної transaction та незмінні копії.

Новий процес спершу відкриває документ порожнім свіжим клієнтом, без старих draft/peers: має завантажити
останній document commit, не автозастосувати prepared snapshot. History list/state мають показувати пару
з попереднім і підготовленим дизайном, чужий користувач не отримує snapshot.
На 1k/cookie перевірити явний HTTP restore prepared копії; на 10k/raw-token — reconnect збереженої
чернетки. Обидва шляхи для обох cut points (4 cases); це не повна size/transport/recovery matrix.
При reconnect після crash нова recovery-пара допустима й очікувана, на відміну від save-only Retry.
Receipt звірити з DB до cleanup; ще один новий процес має прочитати відновлений стан без зайвого merge.

Спочатку негативний контроль неправильного termination signal, потім SIGKILL; зберегти обидві спроби.
Unit/type/arch/generated docs, owned access/persistence suites — на чистому коміті; browser якщо змінено runtime/UI.
Не додавати автоматичний replay, нову conflict policy чи cache. Не називати це DB/host/disk crash, HA,
offline browser recovery, production RPO/RTO чи доказом відсутності всіх crash windows.
План і фактичні результати окремо у wiki, scoped пошук наприкінці. Без push/PR/deploy, старого module.build;
чужі Sitemap/i18n/styles/e2e edits зберегти.
