---
type: project
title: "module.build-next — відкликання активного доступу"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/notes/2026-10-13-module-build-local-drafts.md
  - raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md
  - raw/notes/2026-10-13-module-build-active-access.md
tags: [architecture, security, testing]
---
# module.build-next — відкликання активного доступу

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

## Стан (2026-10-13)

Контракт до тестів: wiki `ebf2556`. На isolated copy `d8290d4`: **6 нових негативних tests падають**,
попередні 15 admission tests проходять. Cookie/raw після session revoke/expiry/membership removal
ще записують у live document і DB, отримують saved receipt та нову private update від peer.
Деталі й patch: `raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md`.

На момент погодження production code ще не змінено. UI policy погоджено; далі — server/client guard,
idle/DB-failure/multiplexed checks, browser local recovery і clean-commit regression.

## Межі

Уже передані bytes не відкликаються; concurrent check+write і multi-process invalidation — не автоматична гарантія.
Offline restore conflicts, повний security audit, roles, public assets, production/NFR — окремо.
