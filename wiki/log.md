# Log

Append-only. Формат: `## [YYYY-MM-DD] ingest|query|lint | Назва`

## [2026-07-26] setup | Скафолд wiki

Створено структуру `raw/` + `wiki/`, схему в `CLAUDE.md`. Джерел ще немає.

## [2026-07-27] ingest | costter — опис проєкту, фічі, етап

Створено wiki/projects/costter/ (хаб + фічі) і raw/projects/costter/. Джерело —
аналіз кодобази ~/projects/costkeeper і робоча сесія 2026-07-27. Проект
перейменовано costkeeper → costter (зі слів Богдана; артефакти ще під старою
назвою). Оновлено index.md (Projects) і me.md (Активні проекти).

## [2026-08-05] ingest | one-page — ТЗ головної сторінки і прототип

Створено wiki/projects/one-page/ (хаб + розбір прототипу). Джерела в
raw/projects/one-page/: бриф Media Library зі скриншотом (2026-07-26), ТЗ головної з
16 референсами (знято 2026-08-03), прототип на 12 секцій (знято 2026-08-05) — обидва
з HTML-снапшотами. Ключове з розбору: у прототипі немає жодного зображення, а його
власна палітра (#111111 + сині #3A55E7/#0099FF) — рівно те, що ТЗ забороняє.
Зафіксовано рішення Богдана тримати проєкт у персональній wiki, не в ddd.
Оновлено index.md (Projects).

## [2026-08-06] query | Ефект партіклів — знайдено [[footer-logo-particle-interaction]] (patterns): повний розбір United Carriers, canvas-реалізація

## [2026-08-06] lint | footer-logo-particle-interaction: v1.1 — звірено з живим бандлом United Carriers, виправлено фізику (позиційна пружина, targetEase, кік 150), форму (кола) і механіку появи

## [2026-09-07] ingest | Pattern: ComfyUI — продукт-шоти на брендовому фоні (Fluxo tools)

Локальний пайплайн ComfyUI/FLUX (M2 Max, MPS; репо `~/projects/AI image`, стан коду до 2026-09-07): одна команда = один готовий кадр — сірий предмет на #FFC426 без тіні, зерно лише на предметі, авто-очистка галюцинованих написів/лого. Архітектура «один двигун, багато пресетів» (`engine.py` + `presets/*.json`, `gen.py` вбудовує UI-workflow у PNG, кастом-нода `FluxoTextMask` для OCR у графі). Граф: FLUX → OCR→LaMa → BiRefNet → GrowMask(-2) → contrast → noise → RGB→YUV(сірий) → композит #FFC426. Пастки: знебарвлення останнім, LaMa strength 230 не 255, маска з сирого кадру, uv замість pip, фікс типів звʼязків в експортері. ControlNet Union Pro 2.0 + depth/pose (comfyui_controlnet_aux) проти структурних багів — тести пройшли. Рішення Богдана: тримати в персональній wiki, не в ddd. Сторінка [[fluxo-comfyui-product-shots]] (patterns); оновлено index. Джерело — дев-сесія і стан коду, raw немає.

## [2026-09-12] ingest | Проєкт matviiv.design + конвеєр SEO-контенту + стаття №1

Брейншторм із Богданом про агентів для SEO-статей. Рішення: просуваємо matviiv.design (не ddd), статті англійською, головний режим — веб-дослідження, зверху обов'язково 5 питань Богдану і/або факти з коду; клієнтів не називаємо, цифри лише з первинних джерел. Зроблено скіл `~/.claude/skills/seo-content` і агент `seo-researcher-web`; пробний прогін по темі «AI і адаптивність» дав придатне досьє (ключ `AI responsive design 2026`, три прогалини під підхід Богдана, сім чужих цифр без джерела). Джерела перенесено з репо сайту у `raw/projects/matviiv-design/seo/ai-responsive-design/` (brief, web-research). Створено [[matviiv-design]], [[seo-content-pipeline]], [[ai-responsive-design]]; оновлено index, me. Решта агентів (code, drive, stories, writer, editor) — TBD, після відповідей на інтерв'ю.

## [2026-09-12] ingest | Чернетка v1 статті «AI і адаптивність» (en)

На прохання Богдана накидав чернетку без інтерв'ю: з веб-досьє і коду сайту (ADAPTIVE.md, скіл adaptive-design, grid.config.ts, adaptive-tailwind.js). ~1900 слів, структура за досьє. Голос Богдана позначено 7 плейсхолдерами [INTERVIEW], один [CODE] під before/after компонента, один [VERIFY] (дата Baseline container queries). Файл `wiki/projects/matviiv-design/articles/ai-responsive-design/draft.md`; сторінку статті оновлено.

## [2026-09-12] query | Валідація тези статті «AI і адаптивність»

Богдан попросив перевірити вступну тезу чернетки. Розібрано на 5 частин: 2 підтверджено (вендори; дефолти), 1 без джерел (швидкість — лише його досвід), 1 завузько («лише» — система може бути чужою), 1 неточно («купа» → насправді 3 дефолтні брейкпоінти, купа росте з латок). Експеримент n=1×3 умови на Sonnet: без системи Tailwind 3 bp, чистий CSS 3 bp + 6 clamp(), з ADAPTIVE.md 26 fluid-утиліт і 2 зміни колонок на межах зон; два баг-репорти без системи → +1 брейкпоінт, 0 плавної логіки. Джерело збережено в `raw/…/experiment-breakpoints/`, вердикт і уточнене формулювання — на сторінці [[ai-responsive-design]]. У чернетку ще не внесено.

## [2026-09-30] ingest | Проєкт matviiv-video — відеохостинг, AI, мультиакаунти, Matviiv Recorder

Велика дев-сесія 2026-09-29 → 30 у `~/projects/matviiv-video`: від «хочу не платити за Vimeo» до платформи на Next.js 16 + Cloudflare R2 (без БД) з автопосиланнями й режимами доступу, HLS-якостями, транскриптом/самері на Workers AI (Whisper + gpt-oss-120b), коментарями й реакціями, мультиакаунтами за запрошенням, адмін-дешбордом; прод на Vercel Pro (`matviivdesign`). Паралельно — власна програма запису Matviiv Recorder як відкритий AGPL-форк Cap (рішення Богдана: «десктопна апка відкрита, платформа не open source»), зібрана, підписана Developer ID, нотаризація в процесі. Джерело — запис сесії `raw/projects/matviiv-video/2026-09-29-build-session.md` (без секретів). Створено папку `wiki/projects/matviiv-video/`: [[matviiv-video]], [[matviiv-video-features]], [[matviiv-video-architecture]], [[matviiv-recorder]], [[matviiv-video-infrastructure]], [[matviiv-video-decisions]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]]; оновлено index, me. Відкрите: DNS, CORS, Roll ключів, нотаризація, назва платформи (Pokaz?), код не закомічений.

## [2026-09-30] ingest | matviiv-video — стан нотаризації Matviiv Recorder

Нотаризація №2 (`814c3835-…`) досі «In Progress» (~18 год від подачі 2026-09-29 18:20 UTC). Богдан перевірив акаунт розробника: банерів немає, License Agreement прийнята 2026-09-13, Developer Agreement — 2026-09-12; акаунт новий (~2,5 тижні), це перша подача — найімовірніша причина затримки (неперевірено). Наступний крок — після 21:20 Київ 2026-09-30 писати в Apple Developer Support. Оновлено [[matviiv-recorder]], [[matviiv-video-open-issues]].

## [2026-10-01] ingest | matviiv-video — UI-сесія: доступ, перегляди, сповіщення, білий редизайн

Паралельна до основної build-сесії сесія Claude (2026-09-29 → 10-01) у `~/projects/matviiv-video`, записана на прохання Богдана. Джерело — `raw/projects/matviiv-video/2026-09-29-ui-session.md`. Зроблено: діагностика «відео не вантажиться» (CORS bucket лише для localhost; Богдан виправив у дашборді), noindex через `X-Robots-Tag`, OG-прев'ю як у Vimeo, фільтр Recorded/Uploaded, унікальні перегляди за хешем IP без ботів, сповіщення-дзвіночок, білий редизайн за канвою (бібліотека з пошуком/сортуванням, папки, кошик, власний плеєр, Viewers з містом/пристроєм), скелетони; правки Богдана після редизайну (Summary назад у вкладку, реакції в центрі плеєра, тіні, відступи). Виправлено атрибуцію: бібліотеку/папки/кошик/сповіщення в [[matviiv-video-features]] раніше було записано як «паралельну сесію» без джерела. З 2026-10-01 частину цього UI замінила «Design v5». Оновлено [[matviiv-video-features]], [[matviiv-video-architecture]], [[matviiv-video-decisions]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]].

## [2026-10-01] ingest | matviiv-video — дизайн v5, релізи рекордера, GitHub, рішення про базу

Вечірня сесія 2026-10-01 у `~/projects/matviiv-video` (гілка `design-v5`, коміти `a96fb6c`, `8f1cbf9`). Інтерфейс переведено на дизайн v5: публічна сторінка відео, аналітика (рішення 2026-09-29 «прибрати аналітику» переглянуто на прохання Богдана), сповіщення, завантаження з панелями, вікно share (link/embed, allow comments), меню акаунта, док із підказками; AI-розділи лише від 3 хв. Код уперше на GitHub (приватний `matviivdesign-dev/matviiv-video`) і підключений до Vercel — але прод-гілка там `main` зі стартовим шаблоном. Matviiv Recorder: вшито квиток у 0.1.0 arm, зібрано й нотаризовано Intel-версію, обидві на `/download`. Рішення Богдана: база даних — Supabase в особистому акаунті, окремий проєкт, модель «команда + доступ до відео», Supabase Auth; проєкт ще не створено (потрібен вхід у Supabase MCP). Помилка Claude: не помітив наявний профіль notarytool `matviiv-notary` — Богдан створив дубль. Джерело — `raw/projects/matviiv-video/2026-10-01-design-v5-session.md`. Оновлено [[matviiv-video]], [[matviiv-video-features]], [[matviiv-video-decisions]], [[matviiv-recorder]], [[matviiv-video-infrastructure]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]], index.

## [2026-10-01] ingest | matviiv-video — редактор за текстом і перший дизайн v5

Сесія 2026-09-30 → 10-01: з запиту «фічу як web.descript.com» виріс редактор за текстом — віртуальні вирізи (`edits.json`), таймлайн з кадрами й хвилею, кліпи з ручками підрізання, автопідгонка меж вирізу в тишу (Whisper помиляється на 0.2–0.5 с), паузи й «звуки без слів» за хвилею, AI-підказки вирізів, експорт файлу з фейдами й Enhance voice (`pnpm render` для довгих). Whisper на Workers AI з 2026-09-30 відкидає MP3 і випадково падає ~50% — перехід на FLAC + 12 повторів; підказка змушує писати «е», «ем». Перший коміт платформи (`platform`), потім редизайн за макетом Claude Design у гілці `design-v5` (робочий простір, light Studio, нова сторінка відео). Джерело — `raw/projects/matviiv-video/2026-09-30-editor-and-redesign-session.md` (сам файл і сторінки [[matviiv-video-editor]], [[matviiv-video-design-v5]] потрапили в коміт `f35f83b` паралельної сесії через `git add -A`). Оновлено [[matviiv-video]], [[matviiv-video-features]], [[matviiv-video-architecture]], [[matviiv-video-decisions]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]], index.

## [2026-10-01] ingest | matviiv-video — main і прод, Supabase з відкритою реєстрацією, швидкість, Recorder 0.1.1

Нічна сесія 2026-10-01. Усі гілки злито в `main`, дизайн v5 задеплоєно. Створено Supabase-проєкт `matviiv-video` (організація `matviivdesign`, Free; `mentorex` поставлено на паузу заради ліміту 2 проєктів): 10 таблиць з RLS, Supabase Auth, відкрита реєстрація, ізольовані акаунти (рішення Богдана замість «команда + доступ»), запрошення прибрано; дані перенесено з R2; ізоляцію перевірено SQL-тестами й запитами сторінок. Підтвердження email тимчасово вимкнено — немає SMTP («давай поки без Resend»). Швидкість: функції Vercel із iad1 у fra1, менше запитів, стабільні URL картинок, клієнтський кеш і prefetch — 0,5–1 с → 250–320 мс. Таймлайн Studio тепер будується у фоні. Recorder 0.1.1 (лише Instant): форк закомічено в локальну гілку `matviiv`, arm нотаризовано й залито, Intel збирався. Новий макет дизайну імплементувала сесія `matviiv-video-41` (`67fd746`), не задеплоєно. Джерело — `raw/projects/matviiv-video/2026-10-01-supabase-session.md`. Оновлено [[matviiv-video]], [[matviiv-video-architecture]], [[matviiv-video-decisions]], [[matviiv-video-infrastructure]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]], [[matviiv-video-features]], [[matviiv-recorder]], index.

## [2026-10-01] ingest | matviiv-video — вхід/реєстрація «Matviiv Auth», таймлайн, режими рекордера, адмін-акаунт

Нічна сесія 2026-10-01 (паралельно з Supabase-сесією). Платформа: вхід і реєстрація — одна анімована картка за макетом Claude Design «Matviiv Auth» (без повтору пароля, Google схований, сторінок умов нема); аватар у шапці публічного відео лише для того, хто увійшов; таймлайн студії — тягнути мишкою, колесо вбік, масштаб повзунком замість «21800%»; окремий адмін-акаунт `matviiv.design+admin@gmail.com`, основний став member. Рекордер: лише Instant, сторінка після входу без логотипа Cap, `/dashboard` → `/admin`. На питання Богдана «чи законно» — **умова AGPL не виконана**: DMG публічний, коду форку ніде нема (посилання в програмі — 404); рішення про публічний репо за Богданом. Ризик: коміт таймлайну `86370c4` є на проді, але не в `main`. Помилка Claude: довго відповідав англійською на українські повідомлення — Богдан двічі просив українською. Джерело — `raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md`. Оновлено [[matviiv-video]], [[matviiv-video-features]], [[matviiv-recorder]], [[matviiv-video-decisions]], [[matviiv-video-open-issues]], [[matviiv-video-gotchas]], index.

## [2026-10-02] ingest | matviiv-video — аудит безпеки й виправлення, Recorder 0.1.1 на /download, адмін-доступ

Продовження нічної сесії. Matviiv Recorder 0.1.1 опубліковано (Intel нотаризовано, обидва DMG, `latest.json` → 0.1.1). Новий дизайн v5 імплементувала сесія `matviiv-video-41` (у цій немає MCP `claude_design`). Адмін-акаунт без пароля — одноразове посилання скидання через admin API, Богдан задав пароль. Аудит безпеки (3 агенти + перевірки інфраструктури): 2 критичні (масове присвоєння в `completeUpload` → захоплення чужого відео; права браузерних ролей Supabase → рядок з чужим файлом), високі (ліміт місця за словами клієнта, платні AI/ffmpeg без обмежень, жодних rate limit, засвічені ключі, обхідний вхід `ADMIN_PASSWORD`), середні й низькі. Виправлено все в коді й налаштуваннях: міграція прав і лічильника лімітів, реальні розміри з R2, бюджет транскрипції, підтвердження входу рекордера, бан вимкнених, захищене скидання пароля, CSP і заголовки, `SITE_URL`, міграції в репо; коміт `957ebee`, прод `fffkp9jxb`, перевірено SQL-тестами, запитами й headless Chrome. За Богданом — перевипуск ключів, Resend, Turnstile, AGPL. Джерело — `raw/projects/matviiv-video/2026-10-02-security-session.md`. Створено [[matviiv-video-security]]; оновлено [[matviiv-video]], [[matviiv-recorder]], [[matviiv-video-architecture]], [[matviiv-video-decisions]], [[matviiv-video-infrastructure]], [[matviiv-video-features]], [[matviiv-video-gotchas]], [[matviiv-video-open-issues]], index.

## [2026-10-03] ingest | penpot-ai — локальний Penpot і вбудований AI-чат

Сесія 2026-10-03 у `~/penpot`. Penpot 2.18 розгорнуто локально (Docker на Colima: 4 CPU / 6 ГБ, диск 40 ГБ після «No space left» у Postgres). Відповіді про сервер для ~10 дизайнерів (€15–60/міс, оцінка), відмінності від Figma, дизайн-токени. AI-чат у стилі Pencil: спершу плагін, потім — на вимогу Богдана «на рівні інтерфейсу, не через плагін» — вбудована панель (nginx `sub_filter` + `ɵcontext` + SES-пісочниця). Два провайдери: підписка Claude Code через локальний міст (`claude -p` + MCP, launchd) і API-ключ. Режими ⚡ з критиком, варіанти ⊞ з курсорами агентів, історія чатів, нотатки Note/Context/Prompt, віддалений браузер з імпортом, вкладки Agent/Slides, компактний UI з плаваючими панелями, шорткати на кирилиці, плавна зміна ширини (0 px). 13 headless-тестів проходять; реальний виклик через підписку (Haiku) працює, через API-ключ — не перевірено. Ризик: `~/penpot` не під git. Джерело — `raw/projects/penpot-ai/2026-10-03-build-session.md`. Створено папку `wiki/projects/penpot-ai/`: [[penpot-ai]], [[penpot-ai-setup]], [[penpot-ai-architecture]], [[penpot-ai-features]], [[penpot-ai-decisions]], [[penpot-ai-gotchas]], [[penpot-ai-testing]], [[penpot-ai-open-issues]]; оновлено index, me.

## [2026-10-03] ingest | penpot-ai — приватний репозиторій, превʼю слайдів 16:9

Код `~/penpot` покладено в приватний репо `matviivdesign-dev/penpot-ai` (особистий акаунт Богдана, не організація ddd-agency), гілка `main`. `PENPOT_SECRET_KEY` винесено в `.env` (не в репо; `docker compose config` без змін). Превʼю слайдів — фіксовані картки 16:9 за скриншотом Богдана. Оновлено [[penpot-ai]], [[penpot-ai-features]], [[penpot-ai-open-issues]].

## [2026-10-03] ingest | penpot-ai — швидші превʼю слайдів

Богдан: «чому так довго грузяться превю». Причина: кожен експорт ~2,5 с через сервіс експорту Penpot, по одному, і всі заново при кожному відкритті вкладки. Тепер 3 паралельно, видимі першими, лише змінені дошки, кеш. Коміти `8e481d3`, `43b48f3` у `matviivdesign-dev/penpot-ai`. Оновлено [[penpot-ai-gotchas]].

## [2026-10-03] ingest | penpot-ai — відступ панелі інструментів 8 px

Богдан: відступ між лівою панеллю й панеллю інструментів завеликий (було 24 px, до кнопки 32) — тепер 8 px, як від краю вікна до панелі; з лінійками — 8 px від лінійки (раніше капсула частково налазила на неї). Коміт `penpot-ai` у репо. Оновлено [[penpot-ai-features]].

## [2026-10-03] ingest | penpot-ai — однакові вкладки й анімація перемикання

Богдан: частина вкладок має темний фон, частина ні — зробити консистентно й додати анімацію. Penpot малює свої невибрані вкладки чорними; тепер усі прозорі, одна спільна підсвітка ковзає під вибрану, підпис плавно розкривається. Тест `test/tabs.mjs`. Оновлено [[penpot-ai-features]].

## [2026-10-03] ingest | penpot-ai — вкладки більше не стрибають

Богдан: після анімації іконки вкладок «пригають». Причина — розсинхрон на 1–2 кадри між перемиканням у Penpot і в нашому коді при анімованій ширині підписів. Тепер вкладки переїжджають FLIP-анімацією, підпис проявляється. Оновлено [[penpot-ai-gotchas]].

## [2026-10-03] ingest | penpot-ai — стрілка для варіантів інструментів

Богдан: під інструментами з вкладеними варіантами (прямокутник, path) додати стрілку вниз, щоб відкривати плашку кліком, а не чекати на наведення. Зроблено через рідне миттєве відкриття Penpot; закриття повторним кліком не скидає інструмент і не перевідкривається наведенням. Оновлено [[penpot-ai-features]], [[penpot-ai-gotchas]].

## [2026-10-03] ingest | penpot-ai — меню й шапка більше не обрізаються

Богдан: зміна компоновки панелей не повинна ховати, обрізати чи зсувати функції Penpot (скриншоти: меню файлу обрізане; аватарки справа вилазять за панель). Причини — `overflow: hidden` і `z-index: 10` на картках панелей, обмеження Penpot `max-width: 4.5rem` на блоці людей. Виправлено, додано тест-аудит `test/popups.mjs`. Оновлено [[penpot-ai-gotchas]].

## [2026-10-03] ingest | penpot-ai — нова розкладка: панелі в сітці Penpot

Богдан: «переробити повністю координати… потрібно змінити підхід» (скриншот: лейаут роз'їхався, палітра стиснута). Плаваючий режим (полотно під панелями) замінено: панелі стоять у рідній сітці Penpot, картка з відступом малюється всередині (прозора рамка кольору полотна). Прибрано перемикання режимів і компенсацію вигляду. Новий тест `test/coords.mjs` (усе ок у 4 станах); стара версія його провалює. Полагоджено застарілі тести browser (змінився example.com), menu, resize-smooth, toolbar-gap. Коміт `4d784b9`. Оновлено [[penpot-ai-decisions]], [[penpot-ai-architecture]], [[penpot-ai-gotchas]].
