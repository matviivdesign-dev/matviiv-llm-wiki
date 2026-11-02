---
type: answer
title: "module.build: push, серверна збірка та блокер перенесення старих медіа"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-production-deploy.md
  - raw/projects/penpot-ai/2026-11-02-module-build-deploy-rehearsal.md
tags: [module-build, deployment, migration]
---
# module.build — підготовка деплою

Богдан: «коміт пуш і деплой»; на прохання підтвердити внутрішні медіа-прив’язки: «Звідки мені знати?».
Джерело: [факти сесії](../../raw/projects/penpot-ai/2026-11-02-module-build-deploy-rehearsal.md); продовження [[2026-11-02-module-build-single-server-resources]].

## Виконано

`033f993` запушено в ту саму `fix/audit-access-and-data`. Увійшов новіший `main` (`3fd64d7`),
щоб не відкотити поточні зміни. Виправлено цикл імпортів grant/access/cleanup та інтеграцію з новою панеллю History.
Lint/typecheck/architecture PASS; 1129 основних, 95 access-PG (8 opt-in пропущено), 5 persistence-PG,
6 browser, 8 production smoke та 3 цільові full-stack тести пройшли.
На сервері окремо зібрано саме цей коміт; робочий сервіс не перемикали.

## Міграція перевірена на копії

Зроблено й перевірено свіжу резервну копію, відновлено в окремий PostgreSQL. Міграцій 22, pending 0.
Вміст і кількість рядків усіх 43 наявних public-таблиць незмінні. Створено 42 зв’язки мініатюр із
підтвердженим серверним походженням. Тимчасову DB/volume та її credentials прибрано; backup збережено.

## Чому ще не розгорнуто

Для 14 інших прив’язок (8 у чинних документах, 6 лише в історії) стара модель має команду й посилання,
але не доказ належності конкретному файлу. Усі старі assets мають порожнє поле автора завантаження.
Галерея допомагає знайти кандидати, але не доводить права. Богдан не підтвердив їх і не повинен
відновлювати технічні дані з пам’яті. Дозвіл на деплой уже є; нового підтвердження деплою не потрібно.

Без вирішення цього дефіциту нові правила закриють старі медіа. Поточний production `027988e` живий,
`/ready` OK; live-міграції/adoption/cutover **не виконані**. Потрібні незалежні джерела походження або
окремо розглянута сумісна політика міграції. Не називати push/staging завершеним деплоєм.

[Технічний звіт](/Users/bogdanmatviiv/module.build-next-audit-fixes/docs/architecture/audit-remediation.md).

## Подальший результат того самого дня

Після повторного наказу деплою й пояснення legacy-обмеження: [[2026-11-02-module-build-production-deploy]].
Main/production `bd8ecc5`, live migration22/0, ready OK;14 legacy pairs залишилися без grants, байти збережені.
