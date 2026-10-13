# module.build-next — active WebSocket access, contract proposal before implementation

2026-10-13. Богдан після MB-ACCESS-001: «Бери дальше в роботу».
Code baseline d8290d42277a4642b14aa2e86b3859509600eb80; wiki dc360c9.
Наступний зріз MB-ACCESS-002 — відкликання вже відкритих WS subscriptions, не тільки admission.
Старий module.build, live DB/accounts, push/deploy та паралельні Sitemap edits поза scope.

## Поточні read-only висновки

documents.ts перевіряє freshSession/raw token і canOpen тільки в onAuthenticate.
collaboration.ts не має перевірки active session/membership перед incoming message чи idle subscription.
useDocument.ts трактує onClose/onDisconnect як offline; Workspace не блокує редагування через live.error.
Тому автоматично вимкнути серверний доступ недостатньо для чесного UI й поводження з unsaved edits.
Це code-confirmed boundary, не результат runtime reproduction на момент запису.

Звірено встановлений Hocuspocus 4.7.0 source та офіційні docs:
https://tiptap.dev/docs/hocuspocus/server/hooks
beforeHandleMessage може зупинити incoming message до apply. Connection.close відключає document,
не обов'язково весь multiplexed socket. Сам incoming hook не зупиняє передачу змін пасивному клієнту.
Потрібні independent active checks/cleanup для idle peers, а не лише перевірка їхніх записів.

## Запропонований контракт

- Server зберігає прив'язку admission до session ID/user/file, не довіряє payload identity чи новому tokenSync.
- Перед incoming document messages перевіряє session expiry/revocation, чинне membership і file existence.
  Denial не застосовує update/awareness і не видає save receipt.
- Idle subscriptions теж перевіряються; після виявленої втрати доступу connection видаляється з broadcast
  recipients і більше не приймає writes/save. Потрібен timeout/fail-closed для завислої перевірки БД.
- Короткий interval перевірки — явна конфігурація, не обіцянка миттєвої revocation чи погоджений SLO.
  Check+mutation не атомарний щодо конкурентного DB commit; вже надіслані bytes не відкликаються.
- Закриття одного document не закриває дозволений document на тому самому socket. Late async result
  не може відновити відкликаний connection; timers/pending checks мають cleanup.
- Звичайний мережевий reconnect лишається окремим від явного access denial.
- Пропозиція для UI: terminal access-denied state, зупинка sync і подальших edit/AI actions; локальний
  Y.Doc залишається лише в пам'яті вкладки. Не стирати unsaved edits, не експортувати автоматично,
  не відсилати автоматично після повторного входу. Не стверджувати saved/offline як успішне збереження.
  Це ще не погоджена продуктова поведінка; питання відправлено Богдану, відповідь очікується.

## Перевірки

Спершу isolated reproduction на чистій копії baseline з існуючим owned PostgreSQL harness:
already-open cookie/raw connections після session DELETE, expiry та membership removal; inbound write/save
і outbound peer update. Ніяких справжніх користувачів чи зміни головного production checkout для цього probe.
Потім після погодження UI contract: негативні integration/unit tests, server/client implementation,
unchanged valid peer/multiplexed/reconnect/restore controls, browser unsaved-state regression,
clean-commit default/type/architecture/PG verification й wiki evidence.

Формат: невеликий lifecycle/access guard навколо існуючого createDocumentServer, а не новий collaboration
engine чи патч node_modules. Новий feature spec з AC і references; не послаблювати попередні тести.
У цій підготовчій точці production implementation/result не заявляється.

## Рішення, потрібне до UI enforcement

Відправлене питання: «Після відкликання доступу пропоную зупиняти редагування й синхронізацію,
залишати незбережені зміни у відкритій вкладці та не відправляти їх автоматично після повторного входу.
Погоджуєш таку поведінку?» Канонічне місце очікування — wiki/waiting.md.
Без відповіді не вигадувати auto-discard/auto-replay/export policy. Безпечна діагностика може тривати.
