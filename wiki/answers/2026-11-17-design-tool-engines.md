---
type: answer
title: "Двигуни полотна: Paper, Pen.dev, Figma і module.build"
created: 2026-11-17
updated: 2026-11-17
sources:
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md
  - raw/notes/2026-10-14-module-build-photo-performance.md
tags: [module-build, canvas, competitors]
---
# Двигуни полотна: Paper, Pen.dev, Figma і module.build

Чим малюють полотно конкуренти [[module-build]] і де наш двигун поступається. Зібрано з вебджерел (посилання нижче),
з перевірки застосунку `/Applications/Pen.app` на Маку Богдана (2026-11-17), з [[module-build-renderer]],
[[module-build-next]], [[module-build-open-issues]], [[2026-11-05-module-build-canvas-audit]] і
[[2026-10-14-module-build-photo-performance]].

## Питання дослівно

«який двигун мають paper і ped.dev», «а що це за двигу Skia?», «фігма теж зібрана на Skia?», «а наш двигун?»,
«то наш двигун в чомусь поступається?»

## Хто чим малює (2026-11-17)

| | Двигун | Чим малює | Звідки відомо |
|---|---|---|---|
| Paper | нема: полотно — справжні HTML і CSS | браузер | заява самого Paper, код не перевірявся |
| Pen.dev | Skia, своя збірка у WebAssembly | WebGL | `Pen.app`: Electron, `pencil.wasm` 9,5 МБ із символами Skia, `skiaRenderer` у коді редактора |
| Figma | власний на C++ у WebAssembly | WebGPU (раніше WebGL) | блог Figma; Skia там не згадано (сторінка прочиталась не повністю) |
| module.build | `render-wasm` Penpot 2.18.3 (Rust + Skia) + наш патч | WebGL | [[module-build-next]]; шейдерні шари — `shaders` на WebGPU, 3D — three.js |

Skia — безкоштовна 2D-бібліотека Google: малює фігури, текст, картинки, тіні. На ній Chrome, Android, Flutter.
CanvasKit — її готова веб-збірка від Google.

## Де наш поступається

- **Двигун не наш.** Код Penpot плюс патч. Кожне оновлення Penpot — переносити патч і перезбирати Rust
  ([[module-build-renderer]]). Figma свій двигун пише сама; Pen.dev має свою збірку Skia.
- **WebGL, а не WebGPU, як у Figma.** На 2026-10-14 перехід визнано необґрунтованим: різниці на наших файлах ніхто
  не міряв.
- **Відомі слабкі місця двигуна Penpot** ([[module-build-open-issues]], [[module-build-renderer]]): після зуму чітко
  через ~0,1 с (пауза Penpot перед повним рендером); тіні й розмиття йдуть старим, повільнішим шляхом; знімок атласу
  плиток щоразу копіює текстуру 8192² (256 МБ); слабші відеокарти не перевірялись.
- **Багато фото — не доведено.** Pen.dev заявляє 10 тис. фото / 10 ГБ / 60 кадрів/с без умов тесту. У нас такого
  заміру нема; бюджет пам'яті на картинки й прев'ю 512 px з'явились до 2026-11-05 ([[2026-11-05-module-build-canvas-audit]]).
- **Не перевірено:** Safari, Firefox, реальні слабкі відеокарти, довга робота з пам'яттю (аудит 2026-11-05).
- **Проти Paper:** наше полотно — картинка, тож дизайн у код треба перекладати. У Paper полотно вже HTML/CSS,
  код виходить напряму.

## Чи можемо перейти на WebGPU (2026-11-17)

Питання: «а ми можемо це робити?»

- Наш двигун — Skia через rust-skia, зібраний Emscripten під WebGL (`vendor/render-wasm/build.json`: Penpot 2.18.3,
  emsdk 4.0.6). WebGPU у Skia є лише в новому бекенді Graphite; старий шлях Dawn прибрали в M118.
- Graphite для WebAssembly офіційно не підтримується: у червні 2026 у skia-discuss proof of concept названо
  «dormant», WebGPU/Graphite у wasm Skia не збирає й не тестує. Збірки з Emscripten 4.x ламаються на заголовках.
- Penpot у дорожній карті рендера (2026-06-03) WebGPU не згадує, WebGL — їхній новий напрям.
- Наш патч теж під WebGL (текстури, індексні буфери, атлас плиток) — його довелося б переписати.
- Шляхи: (1) самим зібрати Graphite у wasm — непідтримувано, ризиковано; (2) власний двигун, як у Figma — дуже
  великий обсяг; (3) чекати Skia/Penpot. Дешевше спершу виміряти, чи наші затримки взагалі на боці відеокарти:
  пауза 0,1 с, тіні, завантаження фото від WebGPU не зникнуть.
- Шейдерні шари й 3D уже на WebGPU, окремо від двигуна.

## Що дасть WebGPU

Питання: «а що дасть WebGPU?»

- Менше роботи процесора на кадр, обчислення на відеокарті (compute shaders: розмиття, тіні, растр контурів),
  менше помилок через глобальний стан WebGL.
- Цифри: Figma — виграш «на деяких класах пристроїв», на інших нейтрально, без регресій; відсотків не дає. Chrome,
  перевівши Skia на Graphite, — майже +15 % у MotionMark 1.3 на MacBook Pro M3.
- Ціна: читання пікселів з відеокарти лише асинхронне (у нас прев'ю дошок читають пікселі), WebGPU може впасти
  посеред сесії — потрібен запасний WebGL, шейдери на двох мовах.
- Для нас: приріст радше десятки відсотків, не рази; відомі затримки (пауза 0,1 с, тіні старим шляхом, фото) не на
  боці API.

## Де не поступається

- Skia — той самий рівень якості малювання, що в Pen.dev.
- Прокрутка 60 кадрів/с на виміряних файлах ([[module-build-renderer]]).
- Аудит 2026-11-05 не дав підстав переписувати рендер; 19 знайдених багів закрито на проді (main `285bede`).

## Джерела

- [Paper — compare /pencil](https://paper.design/compare/pencil), [paper.design/llms.txt](https://paper.design/llms.txt)
- [Pencil docs — core concepts](https://docs.pencil.dev/core-concepts)
- [Figma rendering: Powered by WebGPU](https://www.figma.com/blog/figma-rendering-powered-by-webgpu/)
- [Skia Graphics Engine (Wikipedia)](https://en.wikipedia.org/wiki/Skia_Graphics_Engine)
