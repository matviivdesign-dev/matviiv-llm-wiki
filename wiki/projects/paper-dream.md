---
type: project
title: "paper-dream"
created: 2026-10-29
updated: 2026-10-30
status: paused
sources:
  - raw/projects/paper-dream/2026-10-29-nocturnaldream-teardown-and-paper-dream.md
  - raw/projects/paper-dream/2026-10-30-dream-vercel-github.md
  - raw/projects/paper-dream/2026-10-30-dream-vercel-git-connect.md
tags: [three.js, webgpu, tsl, personal]
---
# paper-dream — паперовий сон

Односторінковий сайт-експеримент `~/projects/paper-dream` (з 2026-10-30 пакет, проєкт у Vercel і репозиторій звуться `dream`;
папка на диску лишилась): колесо миші веде камеру по колу крізь чотири процедурні сцени
(озеро з птахом, кришталева куля, нічна вулиця, маяк над морем), і все надруковано чорнилом на папері. three.js 0.179.1
WebGPU + TSL, Vite, dev-сервер localhost:5192. Виріс із розбору nocturnaldream.com 2026-10-29 і техніки `scene-flow` у
`~/technique-lab`. Джерело — [capture сесії](../../raw/projects/paper-dream/2026-10-29-nocturnaldream-teardown-and-paper-dream.md).
Батьківська сторінка — [[me]]; продовження як окремий проект — [[vakhta]].

## Мета

Повторити ідею nocturnaldream.com (одне число від колеса веде камеру крізь сцени, друк чорнилом на папері) власним
кодом, щоб мати рушій для некомерційного проекту на Awwwards. Мета досягнута 2026-10-29: рушій перейшов у [[vakhta]].

## Звідки: розбори чужих сайтів

- **nocturnaldream.com** (український автор, номінант Awwwards): рукописні ES-модулі без бандлера, three r169 WebGPU
  через importmap, TSL; один згладжений скаляр від колеса веде всі сцени (озеро, куля, щілина, вулиця, місто, планета,
  атом, клітина, і коло через око ворони); перша сцена рендериться в текстуру й заломлюється кулею з двома заломленнями;
  «папір і чорнило» — спільна модель ink-матеріалу, нормалі Вороного, одна товщина лінії, пост з DOF, bloom, зерном;
  прогрів шейдерів під лоадером; моделі лише ворона, стіл, листя, решта процедурна.
- **daoism.systems** (Lynksen): SvelteKit + three r184 WebGPU/TSL, пост із bloom, аберацією і викривленням GPU-рідиною;
  переходи як «хмара» з буфером зворотного зв'язку і маскою; піраміди через VAT; Theatre.js, Lenis, GSAP, Howler;
  3.2 МБ JS, ≈ 6.5 МБ KTX2 у слайдері; дисплейний шрифт у версії TRIAL. Повний розбір —
  [артефакт](https://claude.ai/artifact/FxPovpqorPbZgTwsoZ6nWs).

Правило лабораторії, яке діяло: «Беремо ідею, не код» — жодного коду, шейдера чи асета з сайтів.

## Зараз (2026-10-30)

- 2026-10-30: перейменовано на `dream` (коміт `3970422`) і опубліковано на прохання Богдана — production
  https://dream-smoky-five.vercel.app у його команді Vercel `matviivdesign` (`dream.vercel.app` зайнято) і приватний
  репозиторій https://github.com/matviivdesign-dev/dream, `main` запушено. Того ж дня репозиторій приєднано до проєкту
  (`vercel git connect`): пуш у `main` деплоїть production, інші гілки — прев'ю. Деталі —
  [capture](../../raw/projects/paper-dream/2026-10-30-dream-vercel-github.md),
  [git connect](../../raw/projects/paper-dream/2026-10-30-dream-vercel-git-connect.md).

- Один коміт `aa4811b` (2026-10-29): чотири сцени по колу, сюжетні переходи (камера пірнає в місяць, і він стає лампою
  маяка; промінь паркує калюжу світла на воді, у ній видно озеро), палітри на сцену, друк із волокном паперу і
  зсувом акцентної фарби, рейка з назвами сцен і `?scene=N`, тач-режим, звук із рожевого шуму, 4 тести flow.
- Безшовні переходи перевірено виміром яскравості 420 кадрів із канви: провалів нема. Скріншоти розширення Chrome
  для WebGPU-канви брехливі (тло без канви або притемнений кадр) — міряти з канви в rAF.
- Без фіксу: перші 15–30 с після завантаження смикання по 150–200 мс усередині `renderer.render`.
- Техніка `scene-flow` у `~/technique-lab/techniques/scene-flow/` (статус ready) — та сама логіка без палітр і сайту;
  лабораторія без жодного коміту (2026-10-29).

## Наступний крок

Нема: робота пішла у [[vakhta]]. Повернутись сюди, лише якщо знадобиться окреме демо рушія або стаття making-of
(Awwwards дає Developer Award за розбори — див. ресерч у джерелі).

## Сторінки проекту

- [[vakhta]] — проект, що успадкував рушій
- https://dream-smoky-five.vercel.app — живий сайт (Vercel, команда `matviivdesign`, з 2026-10-30)
- https://github.com/matviivdesign-dev/dream — приватний репозиторій (з 2026-10-30)
- `~/projects/paper-dream/README.md`, `~/technique-lab/techniques/scene-flow/README.md` — документація в репозиторіях

Питання до Богдана — у [[waiting]].
