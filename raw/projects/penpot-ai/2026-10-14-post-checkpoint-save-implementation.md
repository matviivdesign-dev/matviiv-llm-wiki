# module.build-next — save failure after committed recovery checkpoint

2026-10-14. Богдан: «Наступне». План до коду: wiki `690866b`,
`raw/notes/2026-10-14-module-build-post-checkpoint-save.md`. Реалізація:
`af22c767a85964da22bd7d7d9bfde48db12f87c7` у `/Users/bogdanmatviiv/module.build-next`.

## Що змінилося

Додано RECOVERY-PG5 / SAVE-PG3 до наявного access PostgreSQL suite та SAVE-AC5 до SaveState unit tests.
Розширено MB-RECOVERY-001 / MB-PERSISTENCE-001: invariant, acceptance links і evidence limits.
README, architecture guide та generated docs синхронізовані. Existing CI вже запускає обидві PG suites.
Production runtime, залежності/lockfile та cache не змінювали: нового механізму retry чи storage немає.

Два synthetic сценарії: 1k фігур / signed cookie та 10k / raw session token. Реальні signup/session,
HTTP/file membership, WebSocket composition і production DB adapters на owned PostgreSQL 17.6.
Схема access suite згенерована з поточного Drizzle schema, а не через replay історії міграцій.
Test-only metadata trigger повторно використовує restore_controls.fail_save; доданий sequence
засвідчує фактичний SQL failure. Це не production migration.

Recovery-пара commit і offline update доходить до peer. Запис документа падає під час зміни file metadata,
відкочуючи вже виконаний document upsert: bytes, updated_at і modified_at лишаються попередніми.
Відповідь строго failed, без revision чи SQL details. Та сама draft Y.Doc, WS connection та пара збережені.
Незалежний файл успішно редагується й зберігається, поки fault цільового файла активний.

Після першого failure додаються пізніші локальні й peer edits, включно з deletion; вони навмисно
відрізняються від prepared snapshot. Другий save теж failed. Після зняття fault save-only retry записує
поточний дизайн; не застосовує Yjs update і не додає/перезаписує recovery-пару. Receipt SHA-256
збігається з DB bytes до cleanup. No-op confirmation не змінює metadata. Fresh provider після natural
unload читає цей новий дизайн. Anchor не disconnect і його server Doc не замінений.

SAVE-AC5 окремо перевіряє, що recovery availability notice не означає «saved», не знімає «save failed»
і не підміняє свіжий receipt повторної спроби. Старий successful reply не приймається за receipt retry.

## Результати

Чиста detached копія `af22c76`, Node 22.22.3: **544 основні тести / 60 файлів**, **35 access PG**,
**3 persistence PG**, typecheck, arch/check, generated docs/check і diff/check — PASS.
Граф незмінний: 193 модулі, 719 local edges, 16 features, 2 точні exceptions.
Два нові PG випадки: 4 explicit failed receipts, 4 witnessed SQL failures у виміряних вікнах,
2 збережені recovery-пари, 0 нових пар на retry, 0 save-only Yjs mutations,
0 receipt/DB mismatches і 0 anchor disconnects. SQL delta може включати background debounce save.
Попередні 12 RECOVERY-PG4 циклів також пройшли в цьому access run.

Негативний контроль навмисно не встановлював SQL fault: рівно два нові тести впали на saved замість failed;
33 попередні пройшли. Після увімкнення fault — 35/35, без зміни очікувань. Це не знайдений production bug.
Спроби збережені в `2026-10-14-post-checkpoint-save-development-attempts.json`.
Clean reports, обидва feature contexts і command output excerpts — у сусідніх report/context/verification файлах.
Контейнери `79e56ce56209` та `b23487b64dde` видалені runner разом із тестовими volumes.
Чиста копія лишилася без змін. npm ci повідомив 18 advisories (6 high); audit fix не виконувався.

## Межі й далі

Це bounded correctness при живих процесі, клієнтах і DB. Не browser/IndexedDB proof, не повна
size/transport matrix, не memory census/soak, не reconnect speedup чи production SLO.
Browser не повторювали, бо runtime/UI не змінені. Окремий persistence crash drill пройшов,
але не доводить recovery у проміжку checkpoint commit → live apply → document save.
Старий intermittent all-object retaining path досі не пояснений. Production cache off;
NFR/workload/budget/conflict policy не обирали.

Наступна пропозиція: окремо перевірити аварійне завершення collaboration process у цьому проміжку,
з новим процесом і читанням фактичного DB стану після restart. Не підміняти це graceful cleanup,
не автозастосовувати prepared snapshot і не змінювати conflict policy без окремого рішення.

Без push/PR/deploy/live DB; старий module.build не чіпали. Чужі Sitemap/i18n/styles і
`packages/e2e/sitemap-more.mjs` залишені поза комітом; їхні hashes не змінилися за фінальну перевірку.
