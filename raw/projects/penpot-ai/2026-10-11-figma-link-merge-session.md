# Сесія 2026-10-11: статус, порожній екран, злиття Figma link (частина 1), стан плагіна Figma

## Запуск і статус

- Богдан: «запусти локально module і опиши статус». Після перезавантаження Мака Colima, контейнери Penpot і міст 9002
  вже працювали самі. `main` = `4f5fd16`, чистий; локальний `main` на 135 комітів попереду `origin/main` (push не
  робився). Незлита гілка — лише `feat/figma-link`.
- Нічні копії: остання — 2026-10-09 19:26; задача launchd `design.matviiv.module-build-backup` стоїть на 03:30 (у wiki
  було 03:00), а лог `~/Library/Logs/module-build-backup.log` відсутній — задача жодного разу не спрацювала. Причина не
  встановлена (неперевірено: Мак вимкнений чи спить о 03:30).
- Богдан: «чомусь устий екран» (скриншот — порожня темна сторінка на `http://127.0.0.1:9001`). Причина: Claude відкрив
  живий Penpot за `127.0.0.1`, а його public URI — `http://localhost:9001`; запити до API йшли на `localhost` з
  іншого origin, CORS їх блокував, застосунок не стартував («Something wrong has happened»). На `localhost:9001` усе
  працює. Відкрито правильну адресу.

## Що злито

- Богдан: «ти всі гілки злив і відтестив?» — Claude: з 23 гілок незлита одна, `feat/figma-link`; повний прогін
  2026-10-10 покрив усе, що в `main`, крім GPU, швидкодії, справжнього Claude/ComfyUI і тестів не на `lib.mjs`.
- Богдан: «злий і другу лінку і досліди що там з плагінок мігми».
- `feat/figma-link` перенесено на свіжий `main` (129 комітів уперед). Конфлікт у `src/figma-paste.js`: `main` перевів
  вставку на `penpot()`, `oneStep()` і `testHooks`, гілка розділила вставку на читання й `land()` і додала
  `importFigma`; розв'язано — структура гілки на помічниках `main`. Новий коміт `173ab3a` (був `e15d451`).
- `npm ci` у робочій теці `~/penpot-figma-paste`, збірка; staging :9061 (`scripts/frontend-figma.sh`).
- Тести: `figma-link` 15/15, `figma-paste` 63/63, `modules` 21/21. Повний набір не запускався (лише дотичні).
- `git merge --ff-only` у `~/module.build`, збірка з основного checkout — `f29c2e7`. Staging :9061 зупинено.

## Стан плагіна Figma (дослідження)

- Плагін у `~/module.build/figma-plugin/`: тепер називається «module.build», дві команди — «Copy to module.build» і
  «Link to module.build»; `devAllowedDomains: ws://localhost:9003`.
- Встановлена у Figma копія — `~/Downloads/copy-to-module-build/`: стара версія, лише «Copy to module.build» (без
  `menu` і без `devAllowedDomains`). Її не оновлено.
- Copy працює (тести на даних зі справжнього файлу Figma; Богдан запускав у Figma desktop 2026-10-09).
- Link не під'єднаний: `bridge/server.mjs` не запускає `figma-link.mjs` (порт 9003), Claude не має інструментів
  `figma_status` / `figma_import` / `figma_screenshot`, панель не викликає `importFigma`. Тобто вікно «Link to
  module.build» у Figma зараз нікуди не під'єднається. Це «частина 2».
- `figma-plugin/README.md` застарів: заголовок «Copy to module.build», про Link нічого.
- Відкрите з попередніх днів: підтвердження Богданом кутового градієнта після `c83e916`; приклад «⌘C/⌘V погано
  переносить макет»; компоненти й варіанти стають бордами, прототипи не переносяться.
- Push не робився.
