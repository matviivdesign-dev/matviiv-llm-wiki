# Index

Каталог усіх сторінок wiki. Оновлюється на кожен ingest.

- [[me]] — хаб: хто я зараз, чим живу

## Areas

_Порожньо._

## Projects

- [[costter]] — фінансовий SaaS-застосунок (ex-costkeeper): календар-трекер грошей з Monobank-синком, кредитною механікою й аналітикою; прод на costkeeper.app, йде цикл редизайну
- [[costter-features]] — costter: детальний перелік можливостей по модулях (трекер, рахунки/кредити, аналітика, Monobank, сповіщення, інструменти, платформи)
- [[costter-ai-integration]] — costter: варіанти підключення AI для фінансового аналізу (API vs self-hosted vs WebLLM), економіка, рекомендації
- [[one-page]] — Onepage GmbH: дизайн для платформи-конструктора сайтів; дві задачі — редизайн Media Library і головна сторінка
- [[one-page-prototype]] — one-page: розбір прототипу головної (12 секцій, копірайт, слоти під візуали, палітра-пастка)

- [[matviiv-design]] — особистий сайт-портфоліо (Next.js 16, en/uk, система п'яти анкорів, акцент-шейдер); у розробці, стартує SEO-контент
- [[seo-content-pipeline]] — matviiv.design: конвеєр SEO-статей — скіл seo-content, агенти seo-researcher-*/writer/editor, рішення по мові, кластерах, джерелах
- [[ai-responsive-design]] — matviiv.design: стаття №1 «AI і адаптивність» — ключ `AI responsive design 2026`, прогалини видачі, структура, питання інтерв'ю

- [[matviiv-video]] — власний відеохостинг замість Vimeo (Next.js 16 + R2 + Supabase + Workers AI, прод на Vercel fra1): посилання з доступами, HLS, транскрипт/самері, коментарі, відкрита реєстрація з ізольованими акаунтами, адмін-дешборд в окремому акаунті, вхід за макетом «Matviiv Auth», дизайн v5
- [[matviiv-video-features]] — matviiv-video: повний перелік функцій по модулях
- [[matviiv-video-editor]] — matviiv-video: редактор за текстом (Studio) — віртуальні вирізи, таймлайн, паузи й вагання за хвилею, експорт файлу
- [[matviiv-video-design-v5]] — matviiv-video: редизайн робочого простору за макетом Claude Design (гілка `design-v5`)
- [[matviiv-video-architecture]] — matviiv-video: стек, база Supabase (RLS) + файли в R2, Supabase Auth, Cap-сумісний API, конвеєри Instant/AI/HLS
- [[matviiv-recorder]] — десктопна програма запису екрана: відкритий AGPL-форк Cap, ребрендинг, збірка, підпис і нотаризація; 0.1.1 — лише Instant; AGPL поки не виконано (коду форку ніде нема)
- [[matviiv-video-infrastructure]] — matviiv-video: Cloudflare, Vercel, домени, змінні, вартість, перевірені домени під назву
- [[matviiv-video-decisions]] — matviiv-video: ключові рішення з причинами й відкинутими альтернативами
- [[matviiv-video-security]] — matviiv-video: модель доступу, захисти після аудиту 2026-10-02, залишкові ризики
- [[matviiv-video-gotchas]] — matviiv-video: технічні пастки (S3 checksum, Vercel symlink, Next 16, Cap-протокол, нотаризація)
- [[matviiv-video-open-issues]] — matviiv-video: що лишилось (перший вхід у Supabase, Resend/SMTP, Google-вхід, DNS, CORS, Roll ключів, HEVC) і ідеї

- [[penpot-ai]] — локальний Penpot 2.18 (Docker/Colima) з вбудованим AI-чатом у стилі Pencil (підписка Claude Code через міст або API-ключ, режими ⚡, варіанти ⊞, нотатки, браузер, Slides) і UI під Pencil/Figma: картки поверх полотна, шапки як у Figma, масштаб-капсула, лінійки як у Figma, History у вкладках, полотно #101315; код у приватному `matviivdesign-dev/penpot-ai`; 2026-10-04: аудит багів, стікери як у FigJam на дошках, дашборд як у Figma (Recent, проєкти папками); завантаження зі скелетоном без спалахів, сторінка Fonts (картка на шрифт), плавний зум як у XD, аудит швидкодії; з вечора 2026-10-04 полотно малює WebGL-рендерер, з 2026-10-05 — наша збірка рендера Penpot (скрол і зум без піксельних шматків і довгих кадрів)
- [[penpot-ai-setup]] — penpot-ai: Docker/Colima, compose (порти лише на цьому Mac, сервіс `penpot-ai-store`), nginx-інжект, launchd-міст, команди; оцінка сервера для ~10 дизайнерів
- [[penpot-ai-architecture]] — penpot-ai: вбудовування через nginx + `ɵcontext`, SES-пісочниця, два провайдери, міст `claude -p` + MCP, віддалений Chromium; розкладка «геометрію Penpot не чіпаємо» (картки в сітці, шим висот, полотно під картками); boot.js і скелетон, плавний зум, сторінка Fonts, css-tighten, події замість опитування; WebGL-полотно (хук між Penpot і рендером)
- [[penpot-ai-features]] — penpot-ai: повний перелік функцій чату й переробленого інтерфейсу (зокрема завантаження без спалахів, плавний зум, сторінка Fonts, WebGL-полотно на все вікно)
- [[penpot-ai-decisions]] — penpot-ai: рішення (вбудовування замість плагіна, два провайдери, віддалений браузер, картки в сітці замість плаваючих панелей, лінійки як у Figma, History у вкладках, скелетон замість лоадера, Fonts — картка на шрифт, WebGL основним з 2026-10-04, власна збірка рендера замість латок, викладати перше перевірене виправлення одразу)
- [[penpot-ai-gotchas]] — penpot-ai: пастки й виправлення (Colima, кирилиця й шорткати, експорти, обрізані меню, `100vh` у панелях, координати лінійок і скролбара на різних масштабах, drag під панель; правила швидкодії, SES і дати, властивість профілю `renderer`, WebGL у headless; кеш браузера на `render-wasm.js`, баги Penpot у WebGL-режимі, чому скрол і зум були поганими, як міряти рендер)
- [[penpot-ai-testing]] — penpot-ai: headless-тести на спільному `lib.mjs` (падають на помилках, прибирають за собою, `run-all`), зокрема стікери, дашборд, скелетон, Fonts, плавний зум; прогін на WebGL (`WASM=1 GPU=1`), `renderer.mjs` для нашої збірки рендера; що реально перевірено, зокрема аудит багів і порівняння рендера з оригіналом
- [[penpot-ai-open-issues]] — penpot-ai: ризики (глибока залежність від DOM Penpot), питання, що чекають Богдана, відкрите по WebGL-полотну й рендеру (аудит багів попереду, тіні/розмиття, «привид» не відтворено), що лишилось після аудиту, обмеження стікерів і дашборду, відомі обмеження UI, неперевірене, ідеї якості, сервер для команди
- [[penpot-ai-figma-import]] — penpot-ai: перенос з Figma реальний через офіційний плагін Penpot Exporter (v0.25); що переноситься добре/частково/ні, порядок, токени, що може додати AI-чат; сумісність з 2.18 не перевірена
- [[penpot-ai-renderer]] — penpot-ai: WebGL-полотно і власна збірка рендера Penpot (Rust + Skia у WebAssembly): як хук стоїть між Penpot і рендером, таблиця «було → стало» з вимірами, перемикачі для порівняння, як перезібрати, запасний рендер Penpot

## Analysis

Технічний аналіз зовнішніх проєктів.

- [[era-residence]] — premium real estate сайт на Webflow (Estepona, Spain): GSAP, Lenis, Barba.js, 93 w-embed, кастомний слайдер
- [[sondaven]] — ultra-premium resort hotel сайт з WebGL 3D-сценами (Яремче, Україна): Slater.app, 185 w-embed, 120-фреймова hero-анімація, день/ніч автоматика

## Patterns

Колекція технічних рішень для перевикористання.

- [[webgl-video-compositing-pixelation]] — "живі картини": композитинг зображень і відео з pixelation-ефектом через власний WebGL-рендерер (з Son Daven)
- [[footer-logo-particle-interaction]] — інтерактивний логотип з партіклів, які реагують на мишу (з United Carriers)
- [[fluxo-comfyui-product-shots]] — продукт-шоти в ComfyUI/FLUX: сірий предмет на #FFC426 без тіні, авто-очистка тексту (OCR+LaMa), engine+presets, ControlNet depth/pose (ingest 2026-09-07)

## People

_Порожньо._

## Themes

_Порожньо._

## Decisions

_Порожньо._

## Journal

_Порожньо._

## Sources

_Порожньо._
