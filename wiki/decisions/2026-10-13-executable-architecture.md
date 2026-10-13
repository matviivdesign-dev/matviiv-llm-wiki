---
type: decision
title: "AI-розробка через перевірювані архітектурні правила"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-executable-architecture-pilot.md
  - raw/notes/2026-10-13-module-build-executable-architecture.md
tags: [architecture]
---
# AI-розробка через перевірювані архітектурні правила

Рішення про спосіб розробки, ухвалене Богданом 2026-10-13; перше застосування — [[module-build-next]].
Джерело: `raw/notes/2026-10-13-module-build-executable-architecture.md`.

## Що вирішено

Перед кодом записувати intent, constraints/NFR, acceptance criteria і contracts; пов'язувати їх із тестами.
Тримати в репозиторії машинно-читану модель компонентів; автоматично перевіряти dependencies й генерувати
контекст для AI. Спочатку зафіксувати план у wiki, потім реалізувати dependency checks і пілот version restore.
Деталі та стан — [[module-build-executable-architecture]].

## Чому

Документи й prompts відстають, AI оптимізує окремі файли, ADR не виконує правило сам по собі.
Автоматичні checks і поведінкові тести мають показувати порушення до інтеграції змін.

## Що очікується

Нові forbidden dependencies не проходять gate; повторно використовуються наявні capabilities;
контекст має ревізію й доказові посилання. Ручне збирання контексту й прихований drift мають зменшитись;
це очікуваний ефект, ще не виміряний результат.

## Як пішло

2026-10-13: план записано до коду (`ce7d07d`); перша ітерація реалізована (`41dcce7`), 342 тести й локальні
checks пройдені. Gate уже спіймав новий цикл у паралельній роботі; виняток для нього не додавали.
Fault-injection підтвердив розрив між sync і durable save — проблему не вважаємо закритою.
Докази й межі — [[module-build-executable-architecture]]; джерело `raw/projects/penpot-ai/2026-10-13-executable-architecture-pilot.md`.
