---
type: project
title: "module.build-next — активний доступ і локальні чернетки"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-restore-ordering-implementation.md
  - raw/projects/penpot-ai/2026-10-13-merge-checkpoints-implementation.md
  - raw/notes/2026-10-13-module-build-merge-checkpoints.md
  - raw/projects/penpot-ai/2026-10-13-restore-undo-implementation.md
  - raw/notes/2026-10-13-module-build-restore-undo.md
  - raw/projects/penpot-ai/2026-10-13-local-drafts-implementation.md
  - raw/notes/2026-10-13-module-build-local-drafts.md
  - raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md
  - raw/notes/2026-10-13-module-build-active-access.md
tags: [architecture, security, testing]
---
# module.build-next — активний доступ і локальні чернетки

Наступний зріз [[module-build-executable-architecture]] після [[module-build-access-boundary]], хаб [[module-build]].
Богдан: «Бери дальше в роботу»; baseline `d8290d4`. Джерело — `raw/notes/2026-10-13-module-build-active-access.md`.

## Контракт MB-ACCESS-002 + MB-OFFLINE-001

- Перевіряти active session/membership перед incoming messages; заборонені edits/save не приймаються.
- Перевіряти idle subscriptions теж; після виявленої revocation відключати від broadcast.
- Fail-closed при невдалій/завислій перевірці, без впливу на дозволений document у multiplexed socket.
- Явна revocation відрізняється від network offline; interval перевірки не називати миттєвим SLO.
- Погоджено 2026-10-13: «Можемо зробити як у фігмі». Попередню RAM-only пропозицію замінено
  локальною IndexedDB-чернеткою, прив'язаною до user/file, з окремими записами вкладок.
- Без мережі завантажений файл редагується локально; confirmed revoke зупиняє sync/edit, не стирає чернетку.
- Recovery лише після актуальних HTTP identity/file checks; reconnect — після fresh WS admission.
  Після явної відмови потрібна дія користувача; повторний вхід іншого user не відправляє чужу чернетку.
- Локальне збереження підтверджує IDB commit, серверне — чинний receipt; помилки сховища видимі.
  Yjs merge не означає повної conflict/version-history parity з Figma.

Джерело рішення й AC — `raw/notes/2026-10-13-module-build-local-drafts.md`. Figma-документація
підтверджує offline IndexedDB, але не точний алгоритм active revocation. Наш контракт не видаємо за їхню реалізацію.

## Історична діагностика (2026-10-13, до реалізації)

Контракт до тестів: wiki `ebf2556`. На isolated copy `d8290d4`: **6 нових негативних tests падають**,
попередні 15 admission tests проходять. Cookie/raw після session revoke/expiry/membership removal
ще записують у live document і DB, отримують saved receipt та нову private update від peer.
Деталі й patch: `raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md`.

## Реалізовано (2026-10-13)

Code `970ccd5`, wiki-план `0317dd5` до коду. Докази — `raw/projects/penpot-ai/2026-10-13-local-drafts-implementation.md`.

- Server перевіряє pinned session/user/file перед incoming messages/save; idle polling теж забирає підписку.
  Помилка/timeout — fail-closed, late success не повертає доступ; інший дозволений document лишається живим.
- IndexedDB journal за user/file; окремі update records і атомарна compaction не затирають записи іншої вкладки.
  Local saved — після IDB commit, server saved — після receipt. Quota failure видима, є retry.
- Loaded editor працює без мережі; явна відмова закриває редагування/viewer, від'єднує sync і скасовує agent run.
  Чернетка лишається. Recovery після явної дії, перевірки початкового акаунта й актуальних прав; reconnect pin
  не дозволяє відправити чернетку Alice з cookie Bob. Додано українські повідомлення.
- Чиста копія exact commit: **403 тести / 45 файлів + 23 access PG + 2 persistence PG**; type/arch/docs і
  browser suite пройшли. Browser: reload edits/deletes, дві вкладки, інший user, denial/expiry, quota/retry.
  187 modules / 708 edges / 8 features; 2 exceptions без змін. Локально, без push/deploy.

## Захист Undo після reconnect

Реалізовано 2026-10-13: MB-RESTORE-002 (`b1a366c`) у [[module-build-executable-architecture]] — старе Undo
скидається після restore/reconnect навіть без transient message; перевірено browser/WS/PG та IDB reload.
Неконфліктна offline-зміна зберігається; конфліктну чернетку цей захист не відкидає.

## Контрольні копії перед злиттям

Реалізовано 2026-10-13: MB-RECOVERY-001 (`4aa3edb`), wiki-план `881dae9` — серверний стан і prepared merge
result зберігаються разом до прийняття initial-sync змін; [[module-build-executable-architecture]].
Помилка зупиняє sync/edit, залишає чернетку й пропонує retry після перевірки початкового акаунта.
Копії доступні в History: перегляд, restore, збереження з назвою; діють 7 днів / 50 system entries.
Prepared result не підтверджує завершене злиття. Чиста копія: 422 тести + 29 PG, browser/type/arch/docs.

Порядок backup+restore реалізовано 2026-10-13 в MB-RESTORE-003 (`aa5a522`): та сама per-file черга,
HTTP доступ після очікування й після backup, явна різниця backup failure / applied-but-unsaved;
[[module-build-executable-architecture]]. Чиста копія: 426 тестів + 34 PG, browser/type/arch/docs.
Offline conflict policy, ширший offline startup і NFR — окремо, продуктові рішення у [[waiting]].

## Межі

Уже передані bytes не відкликаються; concurrent check+write і multi-process invalidation — не автоматична гарантія.
Polling: 2 s між перевірками / 3 s deadline, не миттєвий чи погоджений SLO. UI guard не замінює server authorization.
Journal зберігає також завантажений стан, не лише pending delta як у Figma; не backup і не кеш assets/fonts.
Cold startup потребує HTTP для перевірки identity/access; browser eviction/clear/quota або закриття до IDB commit
можуть втратити чернетку. Немає encryption/retention guarantee, cross-device recovery чи undo після reload.
Offline restore conflicts, повний security audit, roles, public assets, production/NFR — окремо.
