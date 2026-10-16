---
type: project
title: "Matviiv Recorder"
created: 2026-09-30
updated: 2026-10-02
status: active
sources:
  - raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md
  - raw/projects/matviiv-video/2026-10-01-supabase-session.md
  - raw/projects/matviiv-video/2026-10-02-security-session.md
tags: []
---
# Matviiv Recorder

Десктопна програма запису екрана для [[matviiv-video]]: відкритий (AGPLv3) форк
**Cap** (cap.so, github.com/CapSoftware/Cap), перебрендований і налаштований на
платформу Богдана. Репо: `~/projects/matviiv-recorder` (shallow clone Cap, змін не
закомічено, публічного репо ще немає).

## Чому форк Cap

- Варіанти, які розглядались: (A) запис у браузері (getDisplayMedia + MediaRecorder,
  HEVC у Chrome 136+), (B) звичайний Cap з кастомним сервером, (C) своя нативна
  програма (ScreenCaptureKit + VideoToolbox). Богдан обрав (C), але через форк Cap.
- «Незручно використовувати КЕП. Хочу свою» — Богдан.
- Рішення: програма відкрита, платформа закрита. Див. [[matviiv-video-decisions]].

## Ліцензія (як виконуємо)

- Cap: AGPLv3 для всього, крім крейтів `cap-camera*` і `scap-*` (MIT).
- Форк має бути AGPLv3 з відкритим кодом; сорси доступні кожному, хто скачав програму
  (посилання «Source code» у налаштуваннях програми і на `/download`); збережено
  LICENSE, додано NOTICE («modified version of Cap»); бренд Cap не використовуємо.
- Платформа лишається закритою, бо спілкується з програмою лише по HTTP API і не
  містить коду веб-частини Cap. Трактування — стандартне, не юридична консультація
  (Claude радив показати юристу перед комерційним продуктом).
- **Фактичний стан на 2026-10-01 — умова AGPL не виконана.** Богдан спитав, чи законно
  так, як зроблено (`raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md`). Перевірка: DMG 0.1.0 публічно на `/download`, а коду
  зміненої версії ніде нема — «Source code» у програмі веде на
  `github.com/matviivdesign-dev/matviiv-recorder` (404), на `/download` — на оригінальний
  Cap. Виправлення: публічний репо, нова версія з опублікованого коміту, посилання на
  `/download`. Рішення Богдана ще немає.

## Ребрендинг (зроблено)

- Назва «Matviiv Recorder», bundle ID `design.matviiv.recorder`, deep link
  `matviiv-recorder://`, нові WiX GUID.
- Сервер за замовчуванням — платформа (у білді зараз `https://matviiv-video.vercel.app`,
  бо DNS домену ще не налаштований); поле «Server URL» у Settings лишено.
- Вимкнено: оновлювач Cap (CrabNebula), ліцензійний сервер `l.cap.so`, апсели Cap Pro,
  посилання на pricing/Discord/changelog, збірку експериментальної GPUI-версії.
  Телеметрія (OpenPanel/Sentry) вмикається лише зі змінних збірки — їх немає.
- Іконка: темний закруглений квадрат, біле кільце, червона точка запису; іконка в
  рядку меню — монохромне кільце з точкою; логотипи в інтерфейсі замінено.
- Не зроблено (без компіляції було ризиковано): назви записів «Cap YYYY-…», частина
  заголовків вікон («Cap Camera», «Cap Settings»), внутрішні рядки логів.

## Збірка

- Rust 1.88 (`rust-toolchain.toml`), Bun, cmake, `bun run cap-setup` (FFmpeg dylibs,
  Spacedrive.framework, ONNX Runtime), `.env` з `VITE_SERVER_URL`.
- `bun run tauri:build`: перша повна збірка ~8,5 хв Rust + бандл; результат
  `Matviiv Recorder.app` (295 МБ) і DMG (~158 МБ), лише Apple Silicon.
- Для збірки довелося звільнити диск: Mac був заповнений на 99% (17 ГБ вільно).
  Видалено кеші Xcode DerivedData, вміст симуляторів iOS, кеші npm/pnpm/bun,
  `node_modules` у 16 неактивних проєктах → ~37 ГБ вільно.
- Прибрано `vite-plugin-top-level-await` (ламався зі swc 1.16), ціль `safari15`.

## Підпис і нотаризація

- Акаунт Apple Developer — на athen9721@gmail.com, Team ID `WD38T3837J`.
- Сертифікат «Developer ID Application: Bogdan Matviiv (WD38T3837J)» створено в Xcode
  (спершу помилково створився «Mac Installer Distribution» — не потрібен, лишився).
- App-specific password «Matviiv Recorder» збережено в Keychain як профіль
  `matviiv-notary` (`xcrun notarytool store-credentials`).
- Збірка з `APPLE_SIGNING_IDENTITY`, Hardened Runtime.
- Нотаризація №1 — Invalid: непідписаний `libonnxruntime.dylib` у ресурсах. Виправлено
  підписом у `apps/desktop/scripts/prodBeforeBundle.js`.
- Нотаризація №2 (`814c3835-b16d-4545-ae40-d892840ab83e`), подана 2026-09-29 18:20 UTC
  (21:20 Київ). Станом на 2026-09-30 12:30 UTC — досі «In Progress» (~18 год), помилок
  Apple не повертав.
- Перевірка акаунта 2026-09-30 (developer.apple.com/account, скрін Богдана): банерів
  немає; Apple Developer Program License Agreement видана 2026-08-18, прийнята
  2026-09-13; Apple Developer Agreement прийнята 2026-09-12. Тобто акаунт розробника
  новий (~2,5 тижні), а це перша подача — найімовірніша причина затримки
  (додаткова перевірка нового акаунта; неперевірено, офіційно Apple не пояснює).
- Після Accepted: `xcrun stapler staple`, перевірка `spctl`, заміна DMG. Файл на
  `/download` почне проходити Gatekeeper онлайн і без stapling.
- **2026-10-01**: перевірка опублікованого `…apple-silicon.dmg` — підпис Developer ID,
  Gatekeeper «Notarized Developer ID», але квиток **не вшито**. Claude вшив
  (`stapler staple`) і перезалив у R2 тим самим шляхом; оригінал лишено як
  `…apple-silicon.dmg.unstapled`. Офіційного App Review для `.dmg` поза App Store немає —
  лише ця автоматична нотаризація (питання Богдана «apple перегляне мою програму?»).
- **Профілі notarytool**: 2026-10-01 Claude перевірив лише профіль `matviiv`, не знайшов
  і помилково вирішив, що облікові дані не збережені (а профіль `matviiv-notary` був).
  Богдан створив ще один, `matviiv` (той самий Apple ID розробника); тепер у Keychain
  два профілі на один акаунт.

## Поширення

- DMG у R2 `releases/0.1.0/Matviiv-Recorder-0.1.0-apple-silicon.dmg`,
  `releases/latest.json`, сторінка `/download`.
- **Intel (2026-10-01)**: `releases/0.1.0/Matviiv-Recorder-0.1.0-intel.dmg` (167 МБ, усі
  чотири бінарники x86_64), зібрано локально на Apple Silicon з того самого коду, що й
  0.1.0 arm (робоче дерево не мінялося після 2026-09-29 21:20). Нотаризація
  `3228292f-…` — Accepted за кілька хвилин, квиток вшито. У `latest.json` додано
  `mac-intel`; попередня версія — `releases/latest.before-intel.json`.
- Як збирали Intel: `RUST_TARGET_TRIPLE=x86_64-apple-darwin`, `setup.js` під x86_64
  (нативні залежності в спільній `target/native-deps`, тож arm64-копії відкладались і
  поверталися), сайдкари, GPUI (toolchain 1.95.0 доставився сам), `tauri build --target
  x86_64-apple-darwin --config src-tauri/tauri.prod.conf.json`. Скрипти — у scratchpad
  сесії, у репо не потрапили. Intel-бібліотеки лишились у `target/*.x86_64`.
- Перша бета (`0.1.0-beta.1`) була непідписана → у Богдана на скачаному DMG macOS
  показала «Matviiv Recorder is damaged». Замінено підписаною 0.1.0.

## 0.1.1 (2026-10-01, ніч)

Джерело: `raw/projects/matviiv-video/2026-10-01-supabase-session.md`.

- Зміни (зроблені іншою сесією, закомічені цією): лише режим **Instant** (Studio і Screenshot
  вимкнено), прибрано апсели Cap Pro, бейдж плану, changelog, «Plan & license»; кнопка
  акаунта → `/admin` (а платформа ще й редиректить `/dashboard` → `/admin` для старих збірок);
  рядки «Cap» → «Matviiv Recorder»; сторінка «you're signed in» у стилі платформи.
- Форк **закомічено** локально: гілка `matviiv` (`b7ef70f` ребрендинг, `9e8bdde` версія,
  `d9e97e8` lockfile); `origin` — досі апстрім Cap, push не робили.
- Apple Silicon — нотаризовано (Accepted), квиток вшито, залито в R2. Intel — збиралась на
  момент запису. `/download` ще віддає 0.1.0.
- **Опубліковано 2026-10-02** (`raw/projects/matviiv-video/2026-10-02-security-session.md`): Intel нотаризовано (`f85d89b9…`,
  Accepted, усі 4 бінарники x86_64), обидва DMG у `releases/0.1.1/`, `latest.json` → 0.1.1
  (попередній — `releases/latest.0.1.0.json`). `/download` показує 0.1.1.
- **Вхід у програму змінився** (безпека): після «Sign in» відкривається сторінка
  «Connect Matviiv Recorder?» — токен видається лише після «Connect». Токени діють 180 днів і
  відкликаються при зміні пароля. Встановленій програмі треба увійти заново.
- Збірка з оболонки Claude: додати `~/.cargo/bin` у PATH; підпис dylib може впасти на
  `timestamp.apple.com` — повторювати.

## Правки сесії `raw/projects/matviiv-video/2026-10-01-auth-timeline-session.md`

Ці зміни зробила сесія 2026-10-01 (ніч), закомітила інша (див. 0.1.1 вище).
- Режими: один список `AVAILABLE_MODES = ["instant"]` (`apps/desktop/src/utils/queries.ts`);
  перемикач, вікно вибору, меню оверлею — лише Instant; збережений Studio/Screenshot →
  Instant; діалог без входу більше не пропонує «Switch to Studio mode»; у Shortcuts
  прибрано скріншоти й «Cycle recording mode». Не зроблено: онбординг (тур із трьома
  режимами), гарячі клавіші в Rust, сам редактор Studio лишився в коді.
- Сторінка після входу (`callback.template.ts`): Богдан побачив логотип Cap на
  `127.0.0.1` і вирішив, що програма «перекидає на cap» — це локальна сторінка
  OAuth-слухача. Переписано в стилі платформи.
- Налаштування: клік по акаунту вів на `/dashboard` (шлях Cap, на платформі нема) →
  `/admin`; посилання «Open Matviiv Video».
- `tsc` у репо рекордера дає 406 помилок у незмінених файлах — перевірка типів там не
  працює; лишається biome і збірка.

## Далі

- HEVC: у Cap є `crates/enc-ffmpeg/src/video/hevc.rs` з `hevc_videotoolbox`, на macOS
  не підключений; точки підключення — експорт (`crates/export/src/mp4.rs`), Instant
  (`segmented_stream.rs`), Studio raw (`enc-avfoundation/src/mp4.rs`).
- Публічний репо `matviivdesign-dev/matviiv-recorder` (посилання вже вшите в програму).
- Оновлювач Tauri з власним ключем і `latest.json` на платформі; Windows.
- ~~Локальний репо: 118 незакомічених змін~~ — з 2026-10-01 закомічено в гілку `matviiv`;
  `origin` — досі апстрім Cap (`CapSoftware/Cap`), власного GitHub-репо немає.
