---
type: project
title: "matviiv-video — редизайн v5"
created: 2026-10-01
updated: 2026-10-01
status: active
sources:
  - raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md
  - raw/projects/matviiv-video/2026-10-01-design-v5-session.md
tags: []
---
# matviiv-video — редизайн v5

Хаб: [[matviiv-video]]. Джерело: `raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md`.

Новий інтерфейс робочого простору за макетом Богдана в Claude Design (проєкт «Matviiv Video»,
файл `Matviiv Video v5.dc.html`). Реалізовано в гілці **`design-v5`** репо matviiv-video (з 2026-10-01 — гілка за замовчуванням
на GitHub). Що на проді й яка продакшн-гілка у Vercel — див. [[matviiv-video-open-issues]].

## Стиль

- Світло-сірий «стіл» `#EBEBEB`, піднесені картки `#F7F7F7` з м'якими тінями, утоплені поля,
  натиснуті сегменти. Три «віконні» крапки в заголовках карток були в першій реалізації,
  2026-10-01 прибрані.
- Geist + Geist Mono, підписи інтерфейсу малими літерами.
- Кольоровий обідок, що обертається (conic-gradient, анімація через `@property`): пастельний на
  наведення, теплий і швидкий під час обробки, холодний на фокусі пошуку.
- Ширина робочого простору 1440 px.

## Сторінки

- **Верх**: логотип, «get recorder for mac», аватар з меню (account, team, trash, upload settings, sign out).
- **Пошук-«пігулка»** з вкладками home · library · stats · studio · admin (у учасників замість
  admin — trash); набір тексту одразу шукає в library, клавіша «/». На сторінці відео й у studio схований.
- **Home**: картка останнього відео (перейменування, share/download/edit/trash, duration/views/
  transcript), картка library (кількість, «+N today», runtime, перегляди, стовпчики тривалості),
  решта відео групами по днях. Порожня бібліотека — онбординг «hi bogdan, let's make your first
  video» з картками record/upload і «what happens next».
- **Library**: all/rec/upload, newest/oldest, сітка/список; у списку вибір і плаваюча панель
  move/copy links/delete; рядок папок (додано понад дизайн, щоб не втратити папки).
- **Stats**, **Trash**, **Notifications** — у новому стилі.
- **Studio** — редактор за текстом, див. [[matviiv-video-editor]].
- **Сторінка відео**: «← library / назва», кнопки studio · download · copy link · open ↗ · share;
  плеєр у картці, що світиться під час відтворення, градієнтна смуга, круглі кнопки, реакції;
  великий заголовок з перейменуванням; вкладки summary / transcript / comments (viewers була,
  2026-10-01 прибрана на прохання Богдана).
- **Док** знизу: upload (крутиться під час завантаження), record (відкриває програму, інакше
  веде на /download), bell з крапкою непрочитаного. Прихований у studio.
- Завантаження будь-де перетягуванням, панель прогресу праворуч унизу, тост зверху.
- Клавіші: / (пошук), U (upload), G (сітка/список), ⌥⇧R (запис), Esc.

## Відхилення від макета

- Viewers — без % перегляду (не записуємо; пізніше вкладку прибрали зовсім), transcript —
  без мовців (Whisper їх не розпізнає).
- Зі сторінки відео прибрано Details (розмір, роздільність) і «в кошик».
- Сторінка за посиланням для глядачів (`/s/…`) у першій реалізації лишилась старою; пізніші
  коміти в гілці (2026-10-01, не з цієї сесії) додали публічну сторінку відео й інше.

## Стан

- Гілка `design-v5`: коміти цієї сесії `7f38252`, `e9caff4`, `0d9c376`, `dc9c6eb`; далі —
  `7b975db`, `a96fb6c`, `8f1cbf9` (2026-10-01, інша сесія) і remote
  `github.com/matviivdesign-dev/matviiv-video`.
- Прев'ю-деплой на Vercel не збирається: у Preview немає змінних середовища (`R2_*` тощо).
- Пізніші зміни в гілці (публічна сторінка, аналітика, сповіщення, share-вікно, меню акаунта) —
  у `raw/projects/matviiv-video/2026-10-01-design-v5-session.md` і [[matviiv-video-features]].
