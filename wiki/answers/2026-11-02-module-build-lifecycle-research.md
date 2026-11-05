---
type: answer
title: "module.build — асинхронні результати після зміни контексту"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md
  - raw/projects/penpot-ai/2026-11-02-module-build-server-media-research.md
  - raw/projects/penpot-ai/2026-11-02-module-build-lifecycle-research.md
tags: [module-build, architecture, lifecycle, research]
---
# module.build — асинхронні результати після зміни контексту

> Оновлення 2026-11-02: конкретні відкриті дефекти виправлено локально в `5a10a12`;
> [[2026-11-02-module-build-complete-audit-fixes]]. Нижче — історичний зріз, не поточний open status.


Питання Богдана: «дальше продовжуй дослідження». Продовження [[2026-11-02-module-build-architecture-research]]
для [[module-build]] на тій самій **`fix/audit-access-and-data`**: документація **`e94f46e`**, runtime досі `eacfe7a`.
[Сирі результати й повні probes](../../raw/projects/penpot-ai/2026-11-02-module-build-lifecycle-research.md). **Нові знахідки ще не виправлені.**

## Що відтворено

| Ділянка | Умова та результат | Межа доказу |
|---|---|---|
| Workspace | Відповідь Alpha приходить після вибору Beta: видно проєкти Alpha, New file надсилає запит у Alpha | 2 свіжі Chromium contexts, built UI; API synthetic, POST зупинено, файл не створено |
| Чат | Старий save отримує ACK після запиту закриття, але до фінального save: останній стан ігнорується | Справжня ChatSaveQueue; контроль зі зворотним порядком записує обидва стани; не повний AI/DB сценарій |
| Шрифти | Другий текст з тим самим in-flight шрифтом не приєднується до completion: один fetch, один explicit relayout | Справжній loader/driver, fake font/fetch/WASM; кінцеві пікселі не перевірено |
| Renderer | Перший шрифт готовий, другий затриманий; після dispose зовнішній relay викликає layout для першого | Один dispatch після real dispose зі stub cleanup/GL/WASM; GPU crash не доведений |

Перша проблема — неправильна прив'язка дії до workspace, а не доведений обхід доступу: fixture-користувач
володіє обома командами. Друга — залежність від порядку ACK/finalizer, не доказ частоти втрат у production.

## Наступні зміни за пріоритетом

1. **Dashboard:** номер завантаження та identity team/user; лише актуальна відповідь оновлює списки,
   помилки й loading. Дія створення прив'язана до тієї самої identity. Перевірити A/B/A та обидва порядки відповідей.
2. **Чат:** явне завершення з фінальним snapshot; ACK старого запису не може закрити чергу перед ним.
   Зберегти серіалізацію, coalescing, retry без повторного виконання AI/tools.
3. **Медіачерга:** shared promise плюс набір споживачів і generation renderer/page.
   Перевірка актуальності перед кожним side effect, включно з фінальним relayout; cancellation не замінює цю перевірку.

Спільний принцип — результат має належати поточному контексту або конкретному запису. Новий глобальний framework
для цього не потрібний. Існуючі guards у useDocument та drain черги локальної чернетки слід зберегти.
Попередні deep-export/cache/media-provenance проблеми лишаються відкритими.

## Перевірка та стан

На 2026-11-02: fresh build, probes, **1075 основних тестів**, lint/typecheck/arch:check/arch:docs — PASS.
Тимчасові probes збережено в raw та вилучено з checkout; постійні тести не змінено.
Heap/FPS/GPU/production capacity не виміряно. PostgreSQL suites цього проходу не запускались.
Документацію закомічено локально; push і deployment не виконано.

Продовження 02.11: [[2026-11-02-module-build-server-media-research]] — серверні межі медіа й відкликання перевірено на owned PostgreSQL.
