---
type: project
title: "module.build-next — надійне збереження"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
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

Контракт зафіксовано до реалізації. Початковий code HEAD `af7071f`; ризик відтворено попереднім `RESTORE-AC6`.
Порядок: failing tests → code → ізольований PostgreSQL → checks → результат у wiki. Нові тести ще не запускались.

## Межі

Single-server correctness, не HA. Offline-конфлікти й production NFR — [[waiting]]. Атомарність backup+restore,
assets, off-host restore, migrations і remote required checks не входять до цього зрізу. Live app/БД не чіпаємо.
