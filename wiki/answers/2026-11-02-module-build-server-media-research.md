---
type: answer
title: "module.build — серверні медіа та межі доступу"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-complete-audit-fixes.md
  - raw/projects/penpot-ai/2026-11-02-module-build-server-media-research.md
tags: [module-build, architecture, media, security, research]
---
# module.build — серверні медіа та межі доступу

> Оновлення 2026-11-02: конкретні відкриті дефекти виправлено локально в `5a10a12`;
> [[2026-11-02-module-build-complete-audit-fixes]]. Нижче — історичний зріз, не поточний open status.


Питання Богдана: «досліджуй далі». Для [[module-build]] продовжено [[2026-11-02-module-build-lifecycle-research]]
на **`fix/audit-access-and-data`**. Коміт документації **`26c63f0`**, runtime лишився `eacfe7a`.
[Джерело з повними probes та результатами](../../raw/projects/penpot-ai/2026-11-02-module-build-server-media-research.md). **Знахідки відкриті, виправлення не реалізовані.**

## Що підтверджено

| Пріоритет | Результат | Що саме доведено |
|---|---|---|
| P1 — приватні медіа | Відомий UUID картинки приватного файлу: 404 напряму та через приватний файл, але 200 через інший доступний файл тієї самої команди після додавання UUID | Справжні HTTP/WS/session/DB, save receipt, байти збігаються; спосіб дізнатись UUID не досліджено |
| P2 — картинки дошки | Board-only reference дає 404; той самий asset у design-node fill дає 200 | Після decode scanner бачить 0 refs; після materialize boards — 1; browser rendering не перевірено |
| P2 — відкликання public view | Запит, зупинений після читання state, повертає 200 після anyone→invited; наступний запит — 404 | Test-only barrier, справжнє відкликання HTTP/DB; selected-preview контроль повертає 404 для обох |
| P3 — conditional fonts | П'ять відповідей 304 без тіла роблять п'ять повних читань шрифту 256 КіБ: сумарно 1,25 МіБ | Реальний readAsset/disk API; це не physical disk traffic, latency чи network bytes |

Перший випадок переводить раніше описане обмеження team-level provenance у відтворений сценарій:
редактор може змінювати свій документ, тому його references не є доказом права на чужу приватну картинку.
Друга проблема виникає на межі Yjs decode → JSON: Document відкриває nodes, але boards лишається без конкретного типу.
Код перенесення медіа вже матеріалізує boards/styles/components; fileMedia — ні.

Public-view результат означає слабший захист запиту, що вже виконується. Він не доводить доступ нових запитів
після відкликання; навіть повторна перевірка не робить HTTP delivery атомарною з permission update.

## Архітектурні зміни за порядком

1. **Довірений зв'язок file–asset.** Створювати на upload/import та переносити лише після незалежної перевірки
   source-file/resource. Окремо зберегти shared fonts/library. Міграція старих медіа не може виводити право з editable JSON.
2. **Єдиний типізований читач ресурсів документа.** Матеріалізувати відомі карти перед extraction;
   перевірити board/style/component round trips. Selected-page preview залишити окремим allowlisted читачем.
3. **Повторна перевірка public access після await.** Одна політика для public view/media, fresh metadata;
   перевірити пароль, видалення та перенесення. Не тримати mutation queue до завершення мережевої доставки.
4. **Метадані шрифту до байтів.** На 304 перевіряти доступ, актуальну face mapping, existence та validator,
   не читати тіло. Перевірити заміну ресурсу; size-only validator недостатній для загальної mutable-схеми.

Per-file mutation turns уже перевіряють доступ після очікування; нового дефекту цієї черги не встановлено.
Не потрібний новий загальний framework або cache, який змішає права різних користувачів.

## Стан перевірки

2026-11-02: **4 targeted probes на owned PostgreSQL**, **1075 основних тестів**, lint/typecheck/arch/docs — PASS.
86 постійних access tests цього запуску відфільтровано; повна access suite не повторювалася.
Тимчасові probes заархівовано та прибрано; runtime незмінний. Без push/deployment; production не чіпали.
