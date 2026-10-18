---
type: hub
title: "Index"
created: 2026-07-26
updated: 2026-10-18
sources: []
tags: []
---
# Index

Каталог усіх сторінок wiki: лінк і один рядок суті, не довше 160 символів. Деталі — на сторінці. Оновлюється на кожен ingest.
Пошук по змісту — qmd (колекція `matviiv-wiki`), не цей файл.

## Хаб і службові

- [[me]] — хаб: хто я зараз, чим живу, активні проекти
- [[waiting]] — усе, що чекає на рішення чи відповідь Богдана, з датами виникнення
- [[questions]] — 10 контрольних питань до wiki і результати перевірок на Lint

## Answers

Збережені відповіді: огляди, порівняння, синтез. Нова відповідь — нова сторінка з датою.

- [[2026-10-14-module-build-product-evaluation]] — оцінка продукту module.build: feature completeness, UX, performance, collab, licensing, blockers, roadmap
- [[2026-10-15-codex-work-review]] — що зробив Codex у module.build-next (26 комітів, lint/CI), що це змінює для продукту, ризики
- [[2026-10-14-module-build-analysis]] — аналіз module.build: два треки, ≈85–90 % до переїзду, блокери не в коді, ризики й 5 кроків
- [[2026-10-14-module-build-user-capacity]] — ціль 1000: визначити профілі й SLO, провести capacity-тести; готовність не підтверджена
- [[2026-10-14-module-build-photo-performance]] — 10k фото / 60 FPS: можливість, веб-Figma та чи потрібен такий масштаб module
- [[2026-10-13-website-builder-for-module-build]] — єдина система Sitemap, Website й агента як Aura: web-модель, GrapesJS, сценарії та пілот
- [[2026-10-18-otie-chat-local-to-cloud]] — Otie: що йде в хмару, коли чат з Mac перемикають на хмару: 12 останніх повідомлень; згода — сам клік
- [[2026-10-15-otie-competitors]] — що нового в конкурентів Otie: живого перекладу в нотатках ніхто не випустив, загроза — Subtitles
- [[2026-10-16-vecturakit-grdb]] — VecturaKit і GRDB для Otie: GRDB брати, VecturaKit — лише ідею (macOS 15, без української)
- [[2026-10-15-otie-also-recognize]] — чи «Також розпізнавати» в Otie нормальна фіча: так як у Azure/AWS/Google, 5 ризиків, покращення
- [[2026-10-15-webflow-framer-builder]] — що з open source для збирання як Webflow / Framer: правки поверх Make з логікою Onlook, не GrapesJS
- [[2026-10-12-module-build-overview]] — загальний огляд module.build: два етапи, стан етапів плану, продаж, сервер, що чекає
- [[2026-10-13-progress-percent]] — скільки зроблено з плану переписування на 2026-10-13: ≈ 65–70 % до переїзду, ≈ 55 % з етапом 7
- [[2026-10-13-raspberry-3d-for-module-build]] — малина raspberry.luruke.com: як зроблена, 5 речей, яких бракує Pen 3D, 3 шляхи до предметів, Meshy з фото
- [[2026-10-12-oss-tools-for-wiki]] — open-source інструменти для бази знань: 13 пропозицій за пріоритетом, qmd і українська, чого не брати

## Areas

_Порожньо._

## Projects

### costter

- [[costter]] — фінансовий SaaS (ex-costkeeper): календар-трекер грошей, Monobank, кредити, аналітика; прод живий, цикл редизайну
- [[costter-features]] — перелік можливостей по модулях
- [[costter-ai-integration]] — варіанти AI для фінансового аналізу (API / self-hosted / WebLLM), економіка, рекомендації

### one-page

- [[one-page]] — Onepage GmbH: дизайн для конструктора сайтів; редизайн Media Library і головна сторінка
- [[one-page-prototype]] — розбір прототипу головної: 12 секцій, копірайт, слоти під візуали, палітра-пастка

### matviiv.design

- [[matviiv-design]] — особистий сайт-портфоліо (Next.js 16, en/uk, п'ять анкорів, акцент-шейдер); у розробці, стартує SEO-контент
- [[seo-content-pipeline]] — конвеєр SEO-статей: скіл seo-content, агенти researcher / writer / editor, рішення по мові й кластерах
- [[ai-responsive-design]] — стаття №1 «AI і адаптивність»: ключ, прогалини видачі, структура, питання інтерв'ю

### matviiv-video

- [[matviiv-video]] — відеохостинг замість Vimeo (Next.js 16 + R2 + Supabase + Workers AI, Vercel): доступи, HLS, транскрипт, дизайн v5
- [[matviiv-video-features]] — повний перелік функцій по модулях
- [[matviiv-video-editor]] — редактор за текстом (Studio): віртуальні вирізи, таймлайн, паузи за хвилею, експорт
- [[matviiv-video-design-v5]] — редизайн робочого простору за макетом Claude Design (гілка `design-v5`)
- [[matviiv-video-architecture]] — стек: Supabase (RLS) + R2, Supabase Auth, Cap-сумісний API, конвеєри Instant / AI / HLS
- [[matviiv-recorder]] — програма запису екрана: AGPL-форк Cap, ребрендинг, підпис, нотаризація; AGPL поки не виконано
- [[matviiv-video-infrastructure]] — Cloudflare, Vercel, домени, змінні, вартість
- [[matviiv-video-decisions]] — ключові рішення з причинами й відкинутими альтернативами
- [[matviiv-video-security]] — модель доступу, захисти після аудиту 2026-10-02, залишкові ризики
- [[matviiv-video-gotchas]] — технічні пастки: S3 checksum, Vercel symlink, Next 16, Cap-протокол, нотаризація
- [[matviiv-video-open-issues]] — що лишилось: перший вхід у Supabase, Resend/SMTP, Google-вхід, DNS, CORS, HEVC

### otie

- [[otie]] — macOS-застосунок для живого перекладу системного звуку (Swift, MLX, 100 мов, EN→UK), власний код
- [[otie-promo-video]] — промо-ролик на 30 с з англійською озвучкою: сцени, Kokoro + GSAP + Playwright/ffmpeg, пастки
- [[otie-log]] — журнал сесій Otie, найновіше зверху
- [[otie-languages]] — мови розпізнавання й пари перекладу: «Також розпізнавати», вибір мови фрази, заміри на уроках
- [[otie-performance]] — швидкодія: вкладки без перебудови (95 → 49 мс), орб на Core Animation (40–50 % → 0.1 % CPU)
- [[otie-release]] — реліз 1.0: аудити 15, 16 і 18 жовтня, оновлення через Sparkle, що закрито, що в беклозі, що чекає рішень
- [[otie-search]] — індекс сесій на GRDB, пошук за змістом (Qwen3-Embedding), чат по всій бібліотеці з посиланнями на миті
- [[otie-app-store]] — Otie в Mac App Store: аудит, пісочниця в обох збірках, згода на хмару, що лишилось
- [[otie-notifications]] — сповіщення Otie: картка в куті вікна або системні macOS, 11 тем, вимикачі в Налаштуваннях

### module.build

- [[module-build-active-access]] — guards, локальні чернетки, restore Undo і контрольні копії перед злиттям; retry та межі
- [[module-build-access-boundary]] — реалізовано: fresh sessions, HTTP/WS admission, file/chat isolation; 15 real access tests і межі
- [[module-build-safe-batches]] — реалізовано: невалідний пакет без запису, надійне undo; 391 тест + 2 PG і browser; межі атомарності
- [[module-build-application-edits]] — спільний UI/AI apply без renderer; frozen поведінка й undo; failed batches посилено окремим зрізом
- [[module-build-executable-architecture]] — stale retry зберігає нові peer edits/deletion після lost receipt; 547 тестів + 46 PG
- [[module-build-durable-save]] — реалізовано: DB receipt, чесний saved-status, retry; 356 тестів + 2 PostgreSQL-тести й browser check
- [[module-build-schema-separation]] — реалізовано: model без canvas, 14 → 2 exceptions; 361 тест + 2 PG, старі документи й API сумісні
- [[2026-10-13-executable-architecture]] — рішення про AI-розробку через перевірювані правила та тести
- [[2026-10-15-module-build-reliability-scope]] — роботу Codex з надійності лишити, далі не розвивати до сервера й користувачів
- [[2026-10-15-module-build-port-to-100]] — перенос з Penpot до 100 % до переїзду: хвости й звірка з кодом Penpot зараз, етап 6 після
- [[2026-10-15-recapture-fixture-on-intended-change]] — еталон характеризаційного тесту знімається наново лише при свідомій зміні поведінки, з позначкою
- [[2026-10-15-parity-target-is-old-module]] — еталон переносу 1 в 1 — старий module.build з його латкою; спірне перевіряти пробою живого модуля.
- [[module-build]] — хаб: дизайн-редактор з Claude-чатом як у Pencil; поточний стан двох застосунків і наступний крок
- [[module-build-log]] — журнал сесій 2026-10-03 → зараз, найновіше зверху (колишні розділи «Статус» хаба)
- [[module-build-rewrite-plan]] — план переписування у власний застосунок (2026-10-11): етапи 0–7, їхній стан, ризики, ліцензії
- [[module-build-next]] — новий застосунок `~/module.build-next`: як влаштовано, що працює, числа, як запустити, чого немає
- [[module-build-parity]] — паритет зі старим модулем: звірки 761 і 2034 пунктів; пакети 1–13 зроблено, 14–28 після повторної звірки
- [[module-build-decisions]] — рішення з причинами, 2026-10-03 → 10-09: вбудовування, провайдери, WebGL, рендер, Animate, 3D, тема
- [[module-build-open-issues]] — старий застосунок: ризики, знайдене аудитами й не виправлене, обмеження, ідеї
- [[module-build-architecture]] — старий застосунок: nginx-інжект, SES-пісочниця, міст Claude Code, розкладка, WebGL-хук, модулі
- [[module-build-architecture-audit]] — аудит 2026-10-09: 11 головних ризиків, проблеми по шарах, що виправлено
- [[module-build-features]] — старий застосунок: повний перелік функцій чату й переробленого інтерфейсу
- [[module-build-setup]] — Docker/Colima, compose, nginx, launchd, команди; оцінка сервера й вартість утримання (2026-10-07)
- [[module-build-testing]] — headless-тести на `lib.mjs`, прогін на WebGL, черга тестів, що реально перевірено
- [[module-build-gotchas]] — пастки й виправлення: Colima, кирилиця, SES, WebGL, кеш, проксі плагін-API, Sitemap
- [[module-build-renderer]] — WebGL-полотно і власна збірка render-wasm: хук, виміри, регресії, як перезібрати
- [[module-build-editor-panels]] — макети панелей і дашборду з Claude Design (2026-10-09…10), злито в `main` 2026-10-10
- [[module-build-figma-import]] — перенос з Figma: Penpot Exporter, ⌘C/⌘V з буфера, плагін «Copy to module.build», «module.build link»
- [[module-build-selling]] — чи можна продавати: так (MPL-2.0) за чотирьох умов — назва, відкриті патчі, Claude за правилами, ліцензії
- [[module-build-animate]] — режим Animate: анімації з меню, ключові кадри як в After Effects, таймлайн, експорт відео
- [[module-build-sitemap]] — Sitemap-сторінки з логікою Relume: дерево сторінок, секції, глобальні блоки, генерація Claude
- [[module-build-flow]] — Nodes-файли: ноди для картинок як у Weavy, React Flow + ComfyUI (FLUX.2), дослідження open source
- [[module-build-pen3d]] — Pen 3D: 3D-редактор як Spline окремим типом файлу, сцени як шари в макетах, генерація, якість рендера
- [[module-build-make]] — Make-файли: робочий React-застосунок, який будує агент, як у Figma Make; превʼю в пісочниці
- [[module-build-3d-research]] — дослідження 2026-10-07: open-source редактори 3D, бібліотеки, генерація моделей
- [[module-build-linkedin]] — пости для LinkedIn: бортовий журнал розробника, 7 записів 2026-10-03 → 09

## Analysis

Технічний аналіз зовнішніх проєктів.

- [[era-residence]] — premium real estate на Webflow (Estepona): GSAP, Lenis, Barba.js, 93 w-embed, кастомний слайдер
- [[sondaven]] — resort hotel з WebGL 3D-сценами (Яремче): Slater.app, 185 w-embed, 120-фреймова hero-анімація, день/ніч

## Patterns

Технічні рішення для перевикористання.

- [[webgl-video-compositing-pixelation]] — «живі картини»: композитинг зображень і відео з pixelation через WebGL (з Son Daven)
- [[footer-logo-particle-interaction]] — інтерактивний логотип з партіклів, що реагують на мишу (з United Carriers)
- [[fluxo-comfyui-product-shots]] — продукт-шоти в ComfyUI/FLUX: сірий предмет на #FFC426, авто-очистка тексту, ControlNet (2026-09-07)

## People

_Порожньо._

## Themes

- [[parallel-claude-sessions]] — кілька агентів (Claude, Codex) паралельно над module.build в одних каталогах: спільні checkout, правила, плутанина
- [[as-penpot-in-comment-not-in-code]] — «як у Penpot» у коментарі бувало наближенням; звірка з кодом Penpot знаходить розбіжності
- [[old-checks-find-bugs]] — перенос старих перевірок модулів щоразу знаходить справжні баги нового застосунку (Sitemap, Pen 3D, дошка)
- [[green-tests-miss-what-a-hunt-finds]] — у Otie зелені тести сім разів за три дні пропустили те, що знайшли агенти, аудит чи перевірка наживо
- [[claude-design-mockups-to-code]] — макет із Claude Design → код: логіка з макета, вигляд з продукту, місце показу уточнюється вдруге

## Decisions

- [[2026-10-16-otie-app-store-sandbox]] — Otie: Mac App Store, пісочниця в обох збірках, ШІ на Mac, хмара лише зі згодою

## Journal

_Порожньо._

## Sources

_Порожньо._
