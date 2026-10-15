---
type: theme
title: Розбір чужих преміум-сайтів, щоб забрати прийоми
created: 2026-10-15
updated: 2026-10-15
sources:
  - raw/notes/2026-10-15-huyml-reverse-engineering.md
  - raw/notes/2026-10-15-lenval-reverse-engineering.md
  - raw/articles/2026-10-13-raspberry-luruke-com.md
tags: [reverse-engineering, webflow, framer, webgl]
---

Я регулярно прошу розібрати, як зроблений чужий нагороджений сайт: нерухомість і готелі на Webflow, портфоліо на Framer, 3D-демо.
- До 2026-10: [[era-residence]] і [[sondaven]] (без raw-джерел).
- 2026-10-13: малина [[2026-10-13-raspberry-3d-for-module-build]].
- 2026-10-15: [[2026-10-15-huyml-reverse-engineering]] і [[2026-10-15-lenval-reverse-engineering]].

## Що повторюється

- **Конструктор — лише оболонка.** Ефекти в усіх розібраних сайтах — власний код поверх Webflow чи Framer:
  - Lenval не використовує Webflow Interactions зовсім;
  - huyml тримає 20+ власних компонентів Framer.
- **Один і той самий стек на Webflow:** GSAP + Lenis + Barba ([[era-residence]], [[sondaven]], Lenval). Власний JS у двох із них лежить у Slater ([[sondaven]], Lenval).
- **Відео або кадри на скролі.** Тричі різним способом:
  - 120 WebP-кадрів ([[sondaven]]);
  - WebCodecs-декодер власного формату (Lenval);
  - шейдерна стрічка на віртуальному скролі (huyml).
- **WebGL для головного ефекту** — шейдери на three.js: [[sondaven]], huyml, Lenval, малина.
- **Код читається.** Source maps Framer (huyml) і незібраний JS через Slater (Lenval) відкривають прийоми майже повністю. Нагороджені сайти не ховають код.

## Приклади з джерел

- 2026-10-13 — малина: що бракує Pen 3D, щоб робити таке ([[2026-10-13-raspberry-3d-for-module-build]]).
- 2026-10-15 — huyml.co: 3D-стрічка карток на Framer, CMS читається з прихованого DOM.
- 2026-10-15 — lenvalproperties.com: ActiveFrame (WebCodecs), ескіз на геометрії, курсор-рідина.
- 2026-10-15 — для реверсу підключено REA ([[2026-10-15-rea-install]]).

## Що з цього випливає

- Розбори дають прийоми для [[module-build]] (як конструктор перетворює розкладку на CSS, 3D) і, мабуть, для агентських сайтів.
- **Де їм місце.** CLAUDE.md радить історичні `analysis/` переносити в `~/ddd-llm-wiki`. Але 2026-10-15 Богдан сам сказав записати нові розбори сюди: «у matviiv. wiki запиши».
- Раніші розбори ([[era-residence]], [[sondaven]]) не мають raw-джерел, і в [[sondaven]] знайшлась неточність про Slater (2026-10-15).
- У джерелах не видно, щоб прийоми з розборів уже пішли в мої проекти.
