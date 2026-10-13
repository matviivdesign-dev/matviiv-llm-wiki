---
type: project
title: "module.build — дослідження: open-source 3D-редактори як Spline (2026-10-07)"
created: 2026-10-07
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-07-pen3d-research-plan-session.md
tags: []
---
# module.build — дослідження: open-source 3D-редактори як Spline (2026-10-07)

Частина [[module-build]], для [[module-build-pen3d]]. Джерело:
`raw/projects/penpot-ai/2026-10-07-pen3d-research-plan-session.md`. Зірки, ліцензії й дати — з GitHub
API і npm на 2026-10-07.

## Висновок

Повного open-source аналога Spline (браузерний 3D-редактор для дизайнерів зі станами, подіями й
експортом на сайт) немає. Є редактори ігрових рушіїв, редактори анімації й нодові редактори.
Тому Pen 3D складається з бібліотек, а чужі редактори — лише джерело логіки.

## Редактори

| Проєкт | Що це | Ліцензія | Зірки | Живий? |
|---|---|---|---|---|
| PlayCanvas Editor | Найзріліший браузерний редактор; відкрито лише фронтенд, потрібен акаунт PlayCanvas | MIT | 1.3k (рушій 17k) | так |
| Babylon.js Editor | v5 — десктоп Windows/macOS, редактор кривих | Apache-2.0 | 1.1k | так |
| Zephyr3D | Рушій + редактор, Electron-версія з MCP для агентів; веде одна людина, до 1.0 | MIT | 137 | так |
| Three.js Editor | Простий редактор у складі three.js; без таймлайну й станів | MIT | 116k | так |
| Astral3D | Vue3 + three.js, BIM/CAD | Apache-2.0 | 2.5k | так |
| Theatre.js | Редактор анімації; studio під AGPL; публічний репо стоїть з 2024-04 | Apache-2.0 / AGPL-3.0 | 12.7k | ні |
| cables.gl | Нодовий редактор WebGL | MIT | 564 | так |
| Polygonjs | Нодовий; редактор платний | MIT (рушій) | 818 | так |
| Triplex | Візуальний редактор React Three Fiber | AGPL-3.0 | 1.3k | реліз 2026-01 |
| Needle Engine | Комерційна ліцензія, Pro €49/міс | — | — | так |
| Spline | `@splinetool/runtime` без ліцензії на npm (закритий) | — | — | — |

Звідки брати логіку (MIT): Three.js Editor (команди undo, збереження сцени), PlayCanvas Editor
(інспектор, стрілки, спільна робота), Zephyr3D (MCP для агента).

## Бібліотеки для Pen 3D

| Для чого | Бібліотека | Ліцензія |
|---|---|---|
| Малювання | three.js | MIT |
| Булеві операції | manifold / three-bvh-csg | Apache-2.0 / MIT |
| Вибір об'єкта | three-mesh-bvh | MIT |
| Камера | camera-controls | MIT |
| 3D-текст | troika-three-text | MIT |
| Ефекти | pmndrs/postprocessing | Zlib |
| Фізика | Rapier | Apache-2.0 |
| Спільна робота (якщо знадобиться понад синхронізацію Penpot) | Yjs | MIT |
| Стиснення glTF | glTF-Transform | MIT |

Не брати: studio Theatre.js, Triplex, ThreeFlow, Chili3D (AGPL — для продажу як сервісу треба відкрити
весь код), GSAP (ліцензія забороняє конструктори анімацій), Needle (комерційна).

## Генерація моделей

| Варіант | Ціна | Обмеження |
|---|---|---|
| Tripo / Meshy API | ~$0.10–0.30 за модель; Meshy Image to 3D з текстурою — 30 кредитів (Meshy-6) або 15 (старіші), retexture 10 (прайс API, 2026-10-13) | платно; комерція — на платних планах; див. [[2026-10-13-raspberry-3d-for-module-build]] |
| Rodin API | від ~$0.50 | дорожче |
| Hunyuan3D 2.1 у ComfyUI | безкоштовно | ліцензія виключає ЄС, Велику Британію, Південну Корею; на Mac через MPS повільно |
| TRELLIS.2 | безкоштовно, MIT | Linux і NVIDIA від 24 ГБ; текстури через nvdiffrast (NVIDIA, комерція — окремий дозвіл) |
| Poly Haven | безкоштовно, CC0 | готові моделі, не генерація |

Mac Богдана — M2 Max, 96 ГБ; ComfyUI працює на MPS.
