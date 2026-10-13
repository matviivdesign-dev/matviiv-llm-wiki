---
type: project
title: "module.build-next — відкликання активного доступу"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md
  - raw/notes/2026-10-13-module-build-active-access.md
tags: [architecture, security, testing]
---
# module.build-next — відкликання активного доступу

Наступний зріз [[module-build-executable-architecture]] після [[module-build-access-boundary]], хаб [[module-build]].
Богдан: «Бери дальше в роботу»; baseline `d8290d4`. Джерело — `raw/notes/2026-10-13-module-build-active-access.md`.

## Контракт MB-ACCESS-002 — проєкт

- Перевіряти active session/membership перед incoming messages; заборонені edits/save не приймаються.
- Перевіряти idle subscriptions теж; після виявленої revocation відключати від broadcast.
- Fail-closed при невдалій/завислій перевірці, без впливу на дозволений document у multiplexed socket.
- Явна revocation відрізняється від network offline; interval перевірки не називати миттєвим SLO.
- UI-пропозиція: зупинити sync/edit, тримати unsaved Y.Doc у пам'яті, не стирати й не replay автоматично.

## Стан (2026-10-13)

Контракт до тестів: wiki `ebf2556`. На isolated copy `d8290d4`: **6 нових негативних tests падають**,
попередні 15 admission tests проходять. Cookie/raw після session revoke/expiry/membership removal
ще записують у live document і DB, отримують saved receipt та нову private update від peer.
Деталі й patch: `raw/projects/penpot-ai/2026-10-13-active-access-reproduction.md`.

Production code не змінено. До enforcement потрібне погодження UI policy у [[waiting]]. Далі —
server/client guard, idle/DB-failure/multiplexed checks, browser unsaved-state і clean-commit regression.

## Межі

Уже передані bytes не відкликаються; concurrent check+write і multi-process invalidation — не автоматична гарантія.
Offline restore conflicts, повний security audit, roles, public assets, production/NFR — окремо.
