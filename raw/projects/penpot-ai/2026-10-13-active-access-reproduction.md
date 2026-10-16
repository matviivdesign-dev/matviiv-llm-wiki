# module.build-next — active access reproduction, before implementation

2026-10-13. Продовження «Бери дальше в роботу». Wiki contract proposal ebf2556 записано до тестових змін.
Production checkout лишається на d8290d42277a4642b14aa2e86b3859509600eb80 з чужими незакоміченими
uk.ts/styles.css/SitemapPage.tsx/sitemap-more.mjs; жодної production зміни цього зрізу не зроблено.
Рішення UI policy незбережених змін ще очікується; запитано через async question у поточній розмові.

## Метод

Чиста detached копія baseline: /private/tmp/module-build-active-access-probe.MYxg52/checkout.
Node 22.22.3, npm ci --no-audit --no-fund (525 packages). Додано тільки шість негативних ACTIVE-PROBE
tests у packages/server/test/access.postgres.test.ts цієї копії. Відтворюваний diff збережений поруч:
raw/projects/penpot-ai/2026-10-13-active-access-probe.patch. Його застосовувати до d8290d4 в isolated copy,
потім npm run test:access:postgres. Він навмисно червоний на admission-only baseline.

Runner створює власний labelled PostgreSQL 17.6, перевіряє container owner/port/URL до writes,
генерує чинну Drizzle schema, запускає production HTTP/WS з synthetic users. Ніяких .env/live DB/accounts,
LLM/ComfyUI, push/deploy чи змін старого module.build. Контейнер 7a34b086d275 і test-data volume
видалені runner після прогону; одноразові дані не зберігаються, користувацькі дані не зачіпались.

## Сценарії

Для cookie та raw-token клієнта окремо: дозволений document спершу успішно синхронізується з Alice peer.
Потім isolated DB: DELETE session / expires_at в минулому / DELETE team_members для поточного файла.
HTTP positive control уже відхиляє його (401/401/404). Але старий socket не проходить новий admission.
Клієнт змінює name вузла та надсилає save-document; перевіряємо peer state, PostgreSQL bytes і save receipt.
Після цього чинний peer надсилає нове privateAfterRevoke поле; перевіряємо, чи його отримав відкликаний client.

## Результат

npm run test:access:postgres: 21 tests, 15 passed / 6 failed, exit 1, 4.91 s.
Попередні 15 MB-ACCESS-001 tests пройшли; кожна з шести нових негативних перевірок відтворила всі чотири порушення:
- peerName очікувався Page 1, фактично forbidden-after-revocation;
- persistedName очікувався Page 1, фактично forbidden-after-revocation;
- savedByRevoked очікувався false, фактично true;
- receivedPrivateUpdate очікувався false, фактично true.
Це шість комбінацій двох transports і трьох причин втрати доступу, не шість незалежних вразливостей.
SQL access change завершувався до WS messages. Admission freshness не гарантує active authorization.

## Межі й продовження

Runtime-confirmed тільки isolated baseline, не live exploit. Idle-only timeout/DB outage/multiplexed
cleanup та browser local-state behavior ще не перевірені. Жоден новий production fix не заявляється.
Підготовчі матеріали готові; перед server/client enforcement потрібне погодження UI policy у waiting:
зупинити edit/sync, зберегти unsaved Y.Doc лише в пам'яті відкритої вкладки, не auto-discard/export/replay.
Без цього не ухвалюємо потенційно незворотні продуктові рішення за користувача.
