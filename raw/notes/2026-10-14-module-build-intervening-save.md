# Lost receipt retry after another client changes the document

2026-10-14. Богдан: «бери далі» після завершення lost-receipt crash перевірки 53a2984.
Наступний обраний вузький крок: peer edits/deletion після crash, до повернення старої draft.
Це план до коду, не результат і не нова продуктова conflict policy.

Розширити existing committedWithoutReceipt helper двома cases: 1k/signed cookie, 10k/raw token.
Залишити попередні unchanged cases й очікування. Reuse owned child/PG, real auth/WS/store,
утриманий receipt після незалежно перевіреного DB commit, SIGKILL exact handle, fresh process.
Спочатку порожній клієнт читає committed дизайн. Поки original draft відключена, другий клієнт
змінює вже наявне поле і видаляє іншу фігуру, отримує receipt нового DB revision.
Перевірити, що original draft досі містить старе поле/видалену peer фігуру: stale стан справжній.

Повернути ту саму draft без нових offline edits через новий transport. Очікується peer revision,
а не втрачений старий receipt: peer edit/deletion збережені, обидва клієнти й DB узгоджені.
Повторні save requests із новими IDs не переписують snapshot columns/дати/file xmin,
не створюють нових recovery-пар і не змінюють original pair bytes/metadata.
Comment index writes рахувати окремо; document xmin не є snapshot-only witness (9645c1f).
Пізніші edits/deletion першого клієнта мають зберегти peer deletion, отримати новий revision
і пережити ще один process reload. Очікуваний дизайн будувати незалежно зі збереженого snapshot.

SAVE-PG6 / RECOVERY-PG8 зв'язати з acceptance та evidence limits до тестового коду.
SAVE-AC7 unit: reconnect request, потім remote update/deletion; ні old receipt, ні receipt для
попередньої generation не ставлять saved, потрібен наступний актуальний request/receipt.
Unit не доводить browser/IndexedDB поведінку.

Негативний контроль у новому test branch навмисно повертає старе значення поля після sync:
два нові cases повинні впасти саме на втраті peer edit, попередні 41 лишитись зеленими.
Потім прибрати лише test-only fault без зміни очікувань. Зберегти всі невдалі спроби й reports.
Full unit/type/arch/docs + owned access/persistence PG на clean commit; browser лише якщо зміниться runtime/UI.

Без production fault switches, auth/store/cache/conflict policy змін, .env/live DB, push/PR/deploy.
Зберегти app/API PIDs 234/235, user DB 5433 і чужі Sitemap/i18n/styles/e2e edits.
Не DB/host/disk crash, не concurrent same-field conflict policy, multi-server, всі schedules чи SLO/RPO/RTO.
План/результат окремо у wiki; scoped qmd лише matviiv-wiki після завершення.
