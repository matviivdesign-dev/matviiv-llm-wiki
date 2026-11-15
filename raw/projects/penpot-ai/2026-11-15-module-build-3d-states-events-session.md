# module.build: 3D — стани й події об'єктів (за зразком Spline)

Дата: 2026-11-15. Сесія Claude Code у `~/matviiv-llm-wiki`, код — у `~/module.build-next-3d`, гілка `feat/3d-states`
(від `origin/main` `d600bd58`), коміт `b0e66d87`. Локально: не запушено, не злито, не викочено.

## Розмова

1. Богдан спитав, чого 3D бракує порівняно зі Spline. Відповідь (з пам'яті моделі, без перевірки): стани й події,
   шари матеріалу, ефекти постобробки, кілька камер, перо й 3D-контури; далі редагування сітки, фізика й частинки,
   компоненти, змінні й логіка, експорти, звук і відео-текстури. Запропонований порядок: стани й події → шари
   матеріалу → ефекти → камери → перо.
2. Богдан: «У мене буквально в браузері відкритий сплайн, можеш брати, тестити його в Chrome і переносити функціонал
   у модуль.»

## Що подивився у Spline (Chrome, його обліковий запис)

Створив чернетковий файл «Balloon Experience» (кнопка «3D Scene» на головній) і дивився тільки його.

- Панель об'єкта: Transform, States, Events, параметри форми, Material, Modifiers, Visibility, Shading, Shadows, Physics.
- Панель сцени: розмір кадру, фон, Play Camera, світло, Simulation, Effects, Fog, Sky, Ambient Shadows, сітка,
  Snapping, Variables & Data, Material Assets.
- Стан — знімок властивостей об'єкта; є Base State.
- Подія: тип (Start, Mouse Up/Down/Press/Hover, Key Up/Down/Press, Scroll, Drag & Drop, Look At, Follow, Game Controls,
  Variable Change, Distance, State Change, Collision, Trigger Area, API updated, Webhook called, AI Assistant, Screen
  Resize) і список дій (Transition, Animation, Timeline Animation, Sound, Particles Control, Video, Create/Destroy
  Object, Switch Camera, Scene Transition, Reset Scene, Set Variable, Variable Control, Conditional, Clear Local
  Storage, API Request…).
- Дія Transition: ціль (об'єкт), ланцюжок станів (Current → State), тривалість і крива кожного кроку, Delay, Delay
  Repeat, Loop.

У чернетковому файлі лишились доданий стан і подія Start на об'єкті «A».

## Що зроблено у module.build (`b0e66d87`)

Перенесено логіку, не вигляд: панель зібрана з наявних деталей вкладки Design.

- Модель (`packages/model/src/scene3d.ts`): в об'єкта `states` (до 16: назва, місце, поворот, розмір, колір і
  прозорість або «як у самого об'єкта») і `events` (до 16: `when` start | hover | click | press | key, `target` —
  цей об'єкт чи інший, `to` — до 8 станів по черзі, `duration`, `ease` linear | in | out | inOut | spring, `delay`,
  `loop` none | loop | pingpong). Світло станів не має. Старі реакції `on {hover, click}` лишились.
- Як грає (`scene3dView.ts`): hover і press — до першого стану, поки триває, і назад; click і клавіша — крок далі
  щоразу, по колу через «як є» (один стан = перемикач); start — усі стани по черзі, далі за `loop`. Працює в Preview,
  Present і на сайті (той самий вьюпорт); поза Preview усе як у даних.
- Вкладка Design: розділи «Стани» й «Події». Поки стан вибрано, сцена показує об'єкт у ньому, а перетягування, введене
  місце, колір і прозорість задають стан, а не об'єкт.
- Мова агента (`SCENE_LANGUAGE`) описує стани й події; прибрано застаріле «ще нема: 3D-текст, моделі, стани й події».

## Перевірено (2026-11-15, власний стенд)

- `packages/e2e/pen3d-states.mjs` — 16 з 16: додавання стану, редагування полем і гізмо, колір і прозорість, подія з
  панелі, клік, hover, press на інший об'єкт, клавіша, start із pingpong, вихід із Preview, видалення стану.
- `pen3d-tools.mjs` — усе зелене; модульні тести моделі (38) і зачеплених файлів застосунку; типи застосунку й лінт чисті.

## Не зроблено і не перевірено

- Стани й події на справжньому сайті (Make) і в Present — не відкривав; покладаюсь на спільний вьюпорт.
- Перейменування стану в панелі; події Scroll, Drag & Drop, відстань, зіткнення; дії, крім переходу до стану.
- Колір і прозорість стану діють лише на фігури з власним матеріалом (не на групи й моделі).
- Blender рендерить об'єкт «як є», без станів.
- Решта списку зі Spline (шари матеріалу, ефекти, камери, перо) — не починав.
- `npm run typecheck` пакета model падає, як і раніше, на `comments.test.ts(457)` і дублі `Scenes` в імпорті тесту — не з цієї гілки.
