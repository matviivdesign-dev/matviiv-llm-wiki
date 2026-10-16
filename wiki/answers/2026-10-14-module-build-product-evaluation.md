---
type: answer
title: "module.build — оцінка продукту (2026-10-14)"
created: 2026-10-14
updated: 2026-10-14
sources:
  - wiki/projects/module-build/module-build.md
  - wiki/projects/module-build/module-build-rewrite-plan.md
  - wiki/projects/module-build/module-build-next.md
  - wiki/projects/module-build/module-build-open-issues.md
  - wiki/projects/module-build/module-build-decisions.md
  - wiki/waiting.md
  - wiki/answers/2026-10-14-module-build-user-capacity.md
  - wiki/answers/2026-10-14-module-build-photo-performance.md
  - wiki/answers/2026-10-13-progress-percent.md
tags: [module-build, product-evaluation]
---

Питання: «оціни продукт» module.build (2026-10-14). Зібрано з хабу, плану, open-issues, decisions, waiting,
капасіті/фото-перформанс відповідей. Попередній аналіз проекту — [[2026-10-14-module-build-analysis]].

## Екзекютив-збірка

| Критерій | Оцінка | Пояснення |
|---|---|---|
| **Feature completeness vs Penpot** | ~65 % (план), ~0 % (матриця 157 команд) | Етапи 0–5 закриті, але етап 7 (повна матриця) не стартував; «подібність» не верифікована на файлах дизайнерів |
| **UX / UI parity** | Заявлено pixel-parity, не перевірено | 19 файлів — pixel-parity з Penpot; на машині автора не перевірено: Components, Variables, Styles, прототипи, тема/мови, імпорт, експорт, Figma, Animate |
| **Performance (рендеринг)** | Досліджено, не оптимізовано | 10k фото / 60 FPS — технічно можливо (WebGPU/WebGL), але loader тягне всі оригінали, нема viewport-aware loading; бенчмарків нема |
| **Collaboration / realtime** | Core працює, production не перевірено | Hocuspocus 4.7.0 + shim на приватний API; 8 synthetic clients на 10k фігур — correctness, не SLO; шардинг/фейловер відсутні |
| **Extensibility (plugins/modules)** | Модульна архітектура є, plugin API — питання | Реєстр модулів і вимикач у меню (4 пілотні); «Чи потрібен plugin API для сторонніх» — відкрите питання 5 етапу 5 |
| **Deployment / ops** | Етап 6 не почато | Сервер Hetzner, домен, бекапи, міграція — рішення «Hetzner, ключ на сервері» є, розгортання нема; нічні бекапи старого не працюють |
| **Licensing / commercial** | MPL-2.0 може, але prep не зроблено | Публічний репо відкладено; патчі Penpot не опубліковані; LICENSE/NOTICE/THIRD-PARTY-NOTICES відсутні; API ключ у браузері; «підписка» — сіра зона |
| **Technical debt** | Контрольований, але наявний | Pinned Hocuspocus + приватний API; npm audit 18 advisories (6 high); render-wasm 97k Rust рядків (не переписують); локальні репо без remote |

## Детальні виміри

### 1. Функціональна повнота (vs Penpot)
- **Зроблено (план етапів 0–5):** скелет, ядро редагування, чат, власні модулі (Animate, Sitemap, Flow, Pen 3D), довгий хвіст (прототипи, експорт/редагування зображень, імпорт .penpot, коментарі, версії, пошук, тема/мови, шрифти) — *планово закрите, але не перевірено на реальних файлах*.
- **Не зроблено:** етап 6 (переїзд команди — сервер, бекапи, міграція), етап 7 (матриця 157 команд × 54 пункти меню, 457 e2e Penpot як приймальні).
- **Відсутній «Daily driver» список:** з 2026-10-11 не отримано «щоденний список» + 3 найскладніші файли від дизайнерів — без цього парітет неверифікований.

### 2. UX / UI
- **Позитив:**Claude-інтеграція як first-class user моделі (типізовані інструменти, не DOM), що дає унікальний UX для AI-редагування.
- **Ризик:** багато UI компонентів не перевірено автором на власній машині (Components, Variables, Styles, Drag-drop, Figma paste, Animate timeline). Це не баги коду — це прогалини перевірки продукту.

### 3. Performance
- **Рендеринг:** GPU-based (canvas/WebGL), WebGPU шлях не оцінено; loader не робить адаптивне завантаження (тягне всі оригінали).
- **Capacity:** архітектурно — один сервер для малої команди (~10), 8 synthetic clients на 10k фігур; production DB/WAN/браузери не тестувалися; шардинг документів відсутній.
- **10k фото:** технічно можливо, але потребує viewport-aware loading, похідних розмірів, memory budget — не реалізовано; не погоджена продуктова вимога.

### 4. Collaboration / Realtime
- **Архітектура:** Yjs + Hocuspocus (WS) + PostgreSQL persistence; executable architecture трек (save/checkpoint/retry/recovery) — 547 тестів correctness.
- **Блокування production:** conflict policy / NFR / RPO / RTO не обрані; 4 кандидати оптимізації reconnect відхилено (немає прискорення); причина історичної регресії не встановлена.
- **Масштабування:** Redis extension Hocuspocus є, але потребує ownership/розподілу документів, failover, порядку restore — не розпочато.

### 5. Extensibility
- **Модулі:** реєстр + toggle у File → Modules (після reload); 4 пілотні модулі. Архітектура підтримує продаж модулів окремо (деcisions 2026-10-09).
- **Plugin API:** питання відкрите; вирішення впливе на етап 7 і ecosystem readiness.

### 6. Deployment / Ops
- **Етап 6 = 0 %.** Жодного production-середовища для команди. Найбільший single point — дані лише на Mac автора (локальні репо, немає remote, бекапи не працюють).
- **Міграція:** старий Penpot на :9001 не мігрується автоматично; план міграції відсутній у waiting.

### 7. Licensing / Commercial
- **MPL-2.0 дозволяє продаж**, але: публічний репо з патчами відкладено; юридичні файли відсутні; API ключі у клієнті; subscription mode — невизначено.
- **Ризик бренду:** назва «module.build» ок, але старий код має «penpot» у назвах/марках.

## Порівняння з конкурентами (якісні)

| Фактор | module.build | Figma | Penpot (open) | tldraw / Excalidraw |
|---|---|---|---|---|
| **Realtime collab** | Yjs/Hocuspocus, 1 server | Proprietary, масштабовано | Yjs/Hocuspocus, self-host | Yjs / 당근, community |
| **AI integration** | First-class (Claude tools) | Plugins / DevMode | Немає нативної | Plugins |
| **Rendering** | GPU canvas, WebGPU path | WebGPU/WebGL, viewport | Canvas (Penpot) | Canvas / SVG |
| **Extensibility** | Modules registry, plugin API? | Plugins, REST API | Plugins, API | Plugins |
| **Self-host** | Так (план) | Ні | Так | Так |
| **License** | MPL-2.0 (план) | Proprietary | MPL-2.0 | MIT / Apache |
| **Maturity** | Pre-alpha (команда не переїхала) | Production 10+ років | Production, self-host | Production (editor libs) |

**Унікальна пропозиція(module.build):** дизайн-редактор, де AI — не плагін, а first-class користувач моделі (typed tools, не DOM scraping). Це диференціатор, але потребує продуктового пакетування.

## Топ-5 продуктових блокерів (не технічних)

1. **Етап 6 не стартував** — без сервера продукт не існує для команди/ринку.
2. **Паритет не верифіковано** — 15+ критичних UI областей не перевірено на файлах автора/дизайнерів.
3. **Licensing prep = 0** — публічний репо, юридичні файли, API keys handling — все відкладено.
4. **NFR / SLO відсутні** — немає цільових метрик capacity, latency, availability; архітектурний трек йде без production targets.
5. **Single point of failure** — код/дані лише на одному Mac, немає remote/бекапів.

## Рекомендації по пріоритету

| Пріоритет | Дія | Чому |
|---|---|---|
| **P0** | Розгорнути етап 6 (Hetzner + domain + бекапи + публічний репо з MPL prep) | Робить продукт спільним і продажним; знімає ризик втрати даних |
| **P0** | Один прохід перевірки 15 пунктів waiting на власній машині | Дає перший чесний показник парітету; закриває ~15 waiting items |
| **P1** | Визначити мінімальні NFR (active editors/doc, latency p95, RPO/RTO) або свідомо пазувати архітектурний трек | Архітектурні зрізи витрачають час без production targets |
| **P1** | Розчистити waiting на 3 стоси: pre-move / post-move / wontfix | 42 позиції паралізують фокус; cheatsheet потрібен |
| **P2** | Capacity test 10/25/50 активних сесій на реальному сервері з PostgreSQL | Перетворює «~10» на виміряне число; обґрунтовує архітектуру масштабування |
| **P2** | Рішення по plugin API (так/ні/пізніше) | Впливає на етап 7, ecosystem, продаж модулів |

## Висновок

**Продукт module.build — сильний технічний прототип з унікальною AI-архітектурою, але pre-alpha як продукт.**

- **Сили:** сучасний стек, AI-first модель, модульність, доказова культура (тести, negative controls), швидкий темп feature delivery.
- **Слабкості:** відсутнє production-оточення, неверифікований парітет, відсутні NFR/licensing prep, дані без бекапів.
- **Шлях до MVP для команди:** етап 6 + verification sweep + NFR definition ≈ 2–4 тижні фокусу (якщо сервер розгорнути цієї доби).
- **Шлях до комерційного продукту:** + licensing prep + capacity testing + plugin API decision + етап 7 (матриця) ≈ 3–6 місяців.

**Найвищий ROI зараз — не код, а рішення:** сервер (так/ні/коли), NFR (встановити/відкласти), публічний репо (коли), verification sweep (запланувати). Решта — execution.