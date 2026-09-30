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

## Поширення

- DMG у R2 `releases/0.1.0/Matviiv-Recorder-0.1.0-apple-silicon.dmg`,
  `releases/latest.json`, сторінка `/download`.
- Перша бета (`0.1.0-beta.1`) була непідписана → у Богдана на скачаному DMG macOS
  показала «Matviiv Recorder is damaged». Замінено підписаною 0.1.0.

## Далі

- HEVC: у Cap є `crates/enc-ffmpeg/src/video/hevc.rs` з `hevc_videotoolbox`, на macOS
  не підключений; точки підключення — експорт (`crates/export/src/mp4.rs`), Instant
  (`segmented_stream.rs`), Studio raw (`enc-avfoundation/src/mp4.rs`).
- Публічний репо `matviivdesign-dev/matviiv-recorder` (посилання вже вшите в програму).
- Оновлювач Tauri з власним ключем і `latest.json` на платформі; Intel-збірка; Windows.
