---
type: project
title: "module.build-next — надійне збереження"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-schema-separation-implementation.md
  - raw/projects/penpot-ai/2026-10-13-durable-save-implementation.md
  - raw/notes/2026-10-13-module-build-durable-save.md
tags: [architecture, testing, persistence]
---
# module.build-next — надійне збереження

Наступний зріз [[module-build-executable-architecture]] для [[module-build-next]]. Дозвіл Богдана, перевірений
початковий стан і контракт до коду — `raw/notes/2026-10-13-module-build-durable-save.md`.

## Мета

`saved` означає підтверджений запис у БД, а не лише синхронізацію WebSocket. Feature: `MB-PERSISTENCE-001`.

## Контракт

- Один послідовний шлях запису для autosave, явного збереження й restore; документ і metadata — одна транзакція.
- Нова правка, зокрема видалення, робить старе підтвердження неактуальним; після reconnect потрібне нове.
- Restore розрізняє «застосовано» і «збережено». Помилка БД не стає успіхом і не скасовує вже видимі правки.
- Retry зберігає поточний стан, не повторює restore і не затирає наступні правки.
- UI показує saving / saved / save failed / offline; зміна статусу не перестворює Editor та undo history.

## Зараз (2026-10-13)

Реалізовано локально: code `2d1b991`; план у wiki `4e2e094` перед кодом. Результати —
`raw/projects/penpot-ai/2026-10-13-durable-save-implementation.md`.

- Підтвердження DB commit, черга записів, атомарна транзакція; незмінений документ не отримує новий modified_at.
- Restore: HTTP 200/saved або 202/applied-but-not-saved; помилка не маскується Hocuspocus disconnect.
- UI: статуси й Retry saving, збереження Editor/undo, обробка закриття документа окремо від WebSocket.
- Чиста копія `2d1b991`: **356 тестів + 2 PostgreSQL-тести**, typecheck та arch/docs checks пройдені.
- Реальний Workspace у браузері: failure/retry, undo, offline/reconnect пройдені. HTTP metadata й store ізольовані.
- PostgreSQL: rollback при помилці metadata, retry без втрати нових edits, окремий checkpoint переживає SIGKILL/restart.
- 14 архітектурних винятків без змін; CI-конфіг включає PG suite, remote CI/required checks ще не активні. Push/deploy не було.

## Наступний крок

[[module-build-schema-separation]] реалізовано в `0372472` (2026-10-13). Далі renderer-independent
application capabilities — [[module-build-executable-architecture]].

## Межі

Single-server correctness, не HA. Offline-конфлікти й production NFR — [[waiting]]. Атомарність backup+restore,
assets, off-host restore, migrations і справжні HTTP/session/tenant tests не входять до цього зрізу.
Незбережена вкладка ще не має browser-persisted recovery. Старі клієнти потребують оновлення; тести не використовували live БД.
