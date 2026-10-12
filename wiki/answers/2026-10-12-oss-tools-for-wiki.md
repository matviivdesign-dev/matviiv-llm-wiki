---
type: answer
title: "Open-source інструменти для персональної бази знань: що додати до wiki"
created: 2026-10-12
updated: 2026-10-12
sources: []
tags: [wiki, tooling, research]
---

# Open-source інструменти для персональної бази знань (відповідь 2026-10-12)

Питання Богдана: «досліди всі опенсорс інструменти щодо персональних баз даних і запропонуй що можна додати щоб
покращити її». Три паралельних веб-дослідження 2026-10-12 (редактори й плагіни; AI-шар; конвеєр захоплення
джерел), ~130 інструментів переглянуто, перевірені ліцензії й стан на 2025–2026. Оцінка — лише «що це додає до нашої
схеми: markdown + frontmatter + wikilinks, Claude пише, людина читає, qmd шукає». Джерела в raw/ немає: це веб-звіти
агентів, посилання в тексті.

## Висновок одним абзацем

Заміняти нічого не треба: Obsidian як читач, qmd як пошук і Claude Code як автор — найсильніша з доступних
комбінацій, а всі «AI-застосунки для нотаток» (khoj, AnythingLLM, Open WebUI, Onyx, mem0, Letta, Zep) будують
паралельне сховище правди і не пишуть назад у wiki. Додавати треба три речі, яких бракує: (1) **конвеєр захоплення
джерел** — статті, аудіо, щоденник з телефона не потрапляють у `raw/` взагалі; (2) **детерміновану перевірку** —
битi лінки, orphan-сторінки, схема frontmatter мають падати скриптом, а не ловитись оком; (3) **живі види** поверх
frontmatter в Obsidian, щоб індекс і таблиці не писались руками.

## Що додати (за пріоритетом)

| # | Що | Навіщо саме нам | Зусилля | Ліцензія / стан |
|---|---|---|---|---|
| 1 | **Obsidian Web Clipper** з шаблоном у `raw/articles/` (`{{date}}-{{title\|slug}}`, frontmatter url/author/published); працює і в Safari на iPhone | статті починають падати у `raw/` без сервера; vault уже і є репозиторій | низьке | MIT, офіційний, 1.7.0 (06.2026) · github.com/obsidianmd/obsidian-clipper |
| 2 | **Defuddle CLI** (`npx defuddle parse <url> --md`) для Claude Code; trafilatura як Python-запас | «збережи цю статтю» з чату без розширення, той самий екстрактор, що в кліпері | низьке | MIT · github.com/kepano/defuddle |
| 3 | **whisper.cpp** (`brew install whisper-cpp`) + launchd/fswatch на `~/Inbox/audio` → `raw/notes/`, `raw/podcasts/` | голосові нотатки й подкасти стають текстом самі; для української брати **large-v2** (WER 13,7 % проти 20,5 % у v3 і 22,8 % у turbo на Common Voice); WhisperKit / mlx-whisper перевірити на швидкість | низьке | MIT · github.com/ggml-org/whisper.cpp |
| 4 | **Working Copy** (iOS, не OSS) + два Shortcuts: додати диктовку у `raw/journal/<сьогодні>.md`, commit+push | єдиний надійний шлях iPhone → git у 2026; Obsidian Git на мобільному автор сам не радить | низьке–середнє | платний один раз |
| 5 | **Obsidian Bases** (ядро) + Dataview як запас | таблиці «активні проекти», «сторінки без оновлення 30 днів», «waiting» з frontmatter, який уже є; Dataview заморожений (0.5.70), Bases рідний | низьке | ядро Obsidian / MIT |
| 6 | **Lint-скрипт**: Obsidian CLI `unresolved` / `orphans` / `properties` (1.12+, 02.2026) або **lychee** `--include-wikilinks`; **remark-lint-frontmatter-schema** з JSON-схемою на папку | чек-лист Lint з `CLAUDE.md` стає перевіркою, що падає, а не сподіванням; запуск як PostToolUse hook або перед комітом | низьке–середнє | lychee Apache/MIT · remark ISC · Obsidian CLI пропрієтарний, потребує відкритого Obsidian |
| 7 | **Obsidian Git лише pull** | читач завжди бачить останній коміт Claude, історія й blame по рядку | низьке | MIT, 2.36 · github.com/Vinzent03/obsidian-git |
| 8 | **yt-dlp + podcast-dl** одним скриптом | субтитри, коли є; аудіо в папку для whisper, коли нема; список RSS → подкасти течуть самі | низьке | Unlicense / MIT |
| 9 | **Docling** для PDF → `raw/books/`; Calibre 9.11 експорт підсвіток HTML → Defuddle | книжки й PDF; Docling — MIT, працює на CPU, найкраща якість у огляді 2026 (0,88 проти 0,59 у MarkItDown) | низьке | MIT · github.com/docling-project/docling |
| 10 | **Поля-леджер у `decisions/` і `themes/`**: `valid_from`, `superseded_by`, `confidence`, `source` (ідея з claude-obsidian і Graphiti) | суперечність «що кажу — що показують джерела» стає grep-able властивістю, а не прозою | низьке | власна конвенція |
| 11 | **Retrieval-еталон**: 15 пар «питання → очікувана сторінка» в `questions.md`, прогін через qmd після ingest (ідея ub3dqy/llm-wiki) | ніхто такого не постачає; це єдиний спосіб помітити, коли зміна моделі чи токенізатора зіпсує український пошук | низьке | власний скрипт |
| 12 | **Quartz v5** як статичний сайт з `wiki/` | читати з телефона й ділитись без Obsidian; найкраще підтримуваний варіант публікації | середнє | MIT · github.com/jackyzha0/quartz |
| 13 | **Claudian** — Claude Code у бічній панелі Obsidian з vault як cwd | читати і питати в одному вікні, ті самі правила `CLAUDE.md` | низьке | MIT (перевірити LICENSE), молодий · github.com/YishenTu/claudian |

## Що перевірено про qmd і українську

- У нас уже стоїть `QMD_EMBED_MODEL=Qwen3-Embedding-0.6B` і реранкер Qwen3-Reranker-0.6B (перевірено 2026-10-12 у
  `~/.cache/qmd/models/`). За умовчанням qmd ставить embeddinggemma-300M, «English-optimized» — до нас не стосується.
- Єдине пряме свідчення про українську (UNLP 2026, arxiv 2605.10296): Qwen3-Embedding-0.6B без донавчання — 0,937/0,951
  проти 0,943/0,959 у 8B; донавчання 0.6B майже не допомогло, донавчання реранкера зашкодило. Висновок: лишити як є.
- Слабка нога — BM25: FTS5 `unicode61` не стемить українську (`кар'єра` ≠ `кар'єри`). Компенсація — `vec` і `hyde`
  підзапити українською; лематизація у qmd без форка не вкладається.

## Що люди додали до патерну Karpathy (51 репозиторій за темою `karpathy-llm-wiki`)

- **claude-obsidian** (MIT, 15,5k ★): транзакції з хешем плану перед застосуванням, леджер джерел і тверджень
  (authority / freshness / contradiction / confidence), Bases замість Dataview.
- **llm-wiki-agent** (MIT, 3,6k ★): позначення суперечностей на ingest, `graph.html` з Louvain-кластерами, ребра
  EXTRACTED / INFERRED.
- **ub3dqy/llm-wiki** (MIT): найдетермінованіший — GitHub Actions з `lint.py --structural-only`, шість hooks Claude
  Code (SessionStart вкидає індекс, PreCompact / SessionEnd скидають транскрипт), `retrieval_benchmark.py`, файлові
  локи для паралельних сесій, без ембедингів до ~2000 сторінок.
- **theaioperator**: нічні агенти, автоматичне узгодження суперечностей, щоденний diff-лог і **24-годинна затримка**
  перед тим, як правка стає постійною. Збої: `<think>`-блоки в нотатках, словники рядком у frontmatter. Урок:
  оборотність важливіша за частоту. У нас це вже дає гілка `ingest/*`: lint пропонує, Богдан зливає.
- Ніхто не опублікував набору контрольних питань — наш `questions.md` тут попереду.

## Чого не брати і чому

- Logseq (DB-версія, markdown лише дзеркало read-only), Dendron (maintenance only), Joplin / Trilium / AFFiNE /
  AppFlowy / Anytype (власні бази, markdown лише експорт), Reor (архівовано 03.2026), Smart Connections (більше не
  open source), Kanban / Juggl / Periodic Notes (застигли), Templater / QuickAdd / Text Generator (вирішують проблему
  «людина пише», якої в нас немає), mcp-obsidian (застарів), remark-wiki-link (мертвий з 2023), Karakeep / Readeck /
  Wallabag / n8n (сервери, що дублюють кліпер; n8n — fair-code, не OSI), Firecrawl / ArchiveBox (важкі, для краулінгу).
- Basic Memory — лише якщо потрібні його `schema_infer / validate / diff`; інакше воно хоче володіти структурою сторінок.
- SilverBullet (MIT, веб-читач над тією самою папкою `.md`) і Foam (MIT, граф і беклінки у VS Code) — єдині
  альтернативи Obsidian, що читають наш vault як є; тримати в полі зору.

## Мінімальний конвеєр, з якого починати

Кліпер → Defuddle → whisper.cpp з папкою-вотчером → Working Copy + Shortcuts. Чотири кроки, без жодного сервера,
після них статті, голос і щоденник падають у `raw/` як `YYYY-MM-DD-slug.md`. Усе інше — після місяця використання.
