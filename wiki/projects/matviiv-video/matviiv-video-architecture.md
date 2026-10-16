---
type: project
title: "matviiv-video — архітектура"
created: 2026-09-30
updated: 2026-10-02
status: active
sources:
  - raw/projects/matviiv-video/2026-09-29-ui-session.md
  - raw/projects/matviiv-video/2026-10-01-supabase-session.md
  - raw/projects/matviiv-video/2026-10-02-security-session.md
tags: []
---
# matviiv-video — архітектура

Хаб: [[matviiv-video]]. Репо: `~/projects/matviiv-video`.

## Стек

- Next.js 16.3 (App Router, Turbopack, Server Actions, `proxy.ts` замість middleware),
  React 19.2, TypeScript, Tailwind v4, pnpm.
- `@aws-sdk/client-s3` + `s3-request-presigner` + `lib-storage` для R2, `jose` для JWT,
  `hls.js`, `nanoid`, `ffmpeg-static` (бінарник для серверних функцій).
- ~~Без бази даних: усі метадані — JSON-файли в R2.~~ З 2026-10-01 (ніч) метадані й акаунти —
  у **Supabase** (Postgres + Auth), файли відео й AI-дані (`ai.json`, `edits.json`, таймлайн) — у R2.
  Розділ «База даних (Supabase)» нижче.
- Хостинг — Vercel (Fluid Compute), функції з `maxDuration = 800` там, де запускається AI;
  з 2026-10-01 регіон функцій **fra1** (`vercel.json`), поруч із Supabase.

## База даних (Supabase, з 2026-10-01)

Джерело: `raw/projects/matviiv-video/2026-10-01-supabase-session.md`.

- Проєкт `matviiv-video` (ref `hxekslpmauqwvpstqbop`, eu-central-1), організація `matviivdesign`, Free.
- Таблиці: `profiles`, `videos`, `shares`, `share_viewers`, `view_events`, `feedback`,
  `notifications`, `folders`, `api_tokens`, `platform_settings`.
- RLS на всіх таблицях — кожен бачить лише своє; у профілі сам користувач змінює лише ім'я
  й аватар. Новий користувач Auth → тригер створює профіль із лімітом з `platform_settings`.
- Унікальні перегляди — `record_view()` (атомарно, лише сервер).
- Код: `lib/supabase/server.ts` — `db()` (secret key, обходить RLS; кожен запит фільтрує за
  власником) і `authClient()` (сесія користувача); сигнатури `lib/store|account|feedback|…`
  збережені з часів R2. `pnpm migrate:supabase` — перенесення з R2.
- Блок «Дані в R2» нижче — історичний для метаданих: `meta.json`, `comments.json`,
  `views.json`, `users/*`, `account/*`, `settings/*`, `shares/*`, `notifications.json`,
  `folders.json` у R2 лишились, але застосунок їх більше не читає.

## Дані в R2 (bucket `matviiv-video`)

```
videos/{id}/meta.json        метадані відео (власник, назва, статуси, посилання, перегляди)
videos/{id}/original.{ext}   оригінал / склеєний MP4 з Instant-запису
videos/{id}/thumb.jpg        прев'ю
videos/{id}/hls/…            HLS: для Instant — сегменти fMP4 + плейлисти; для transcode — 3 якості
videos/{id}/ai.json          транскрипт (з часом кожного слова), самері, key points, розділи
videos/{id}/edits.json       правки редактора: вирізи, вирізані слова/паузи/звуки, ручні підрізання
videos/{id}/timeline.json|jpg  піки хвилі (25/с) і спрайт кадрів для таймлайну (кеш)
videos/{id}/edited.mp4       експорт змонтованого відео (meta.render — статус і для яких правок)
videos/{id}/comments.json    коментарі й реакції
videos/{id}/views.json       журнал переглядів (до 500 записів)
videos/{id}/desktop/…        інші файли від програми запису
shares/{token}.json          індекс: токен/slug посилання → id відео
users/users.json             користувачі (власник має id "owner")
users/invites.json           запрошення
users/{id}/…                 аватар, папки, сповіщення учасника
account/avatar.jpg, folders.json, notifications.json — власника (історичні місця)
account/api-tokens.json      токени десктопної програми (лише SHA-256), з userId
settings/platform.json       налаштування Admin → Settings
releases/latest.json + releases/{ver}/…dmg   збірки Matviiv Recorder
```

Відео без `ownerId` (створені до мультиакаунтів) належать власнику.

## Авторизація

З 2026-10-01 (ніч): **Supabase Auth** — email + пароль, відкрита реєстрація `/signup`, `/forgot`,
`/reset`, `/auth/confirm`; `proxy.ts` оновлює сесію Supabase для всіх сторінок (крім
`/api/upload`, `/api/stream`). Власник платформи — `profiles.role = owner`. Перший вхід
власника з `ADMIN_PASSWORD` переносить пароль у Supabase. Розблокування запаролених
посилань (`mv_unlock_*`, `SESSION_SECRET`) і bearer-токени рекордера лишились. Нижче — як
було до того.

- Сесія — JWT (HS256, `SESSION_SECRET`) у cookie `mv_session`, 30 днів, `{uid}`; старі
  сесії `{role:"admin"}` читаються як власник.
- Вхід: email + пароль (scrypt). Власник, доки не змінив пароль у застосунку, входить з
  `ADMIN_PASSWORD` свого середовища (local і prod мають різні паролі при спільному R2).
- `requireUser` / `requireOwner` у кожній сторінці й серверній дії; `proxy.ts` — лише
  оптимістичний редирект на `/login`.
- Відео чужого користувача читається як «not found»; стрім без токена посилання — лише
  власнику відео.
- Паролі посилань: cookie `mv_unlock_{token}` з версією пароля, SameSite=None (щоб
  працювало в embed).
- Десктопна програма: bearer-токен `mvr_…` (36 символів), виданий через
  `/api/desktop/session/request`, прив'язаний до користувача.

## Відтворення

- Файли йдуть з R2 напряму за presigned URL (6 год), трафік через Vercel не проходить.
- HLS-плейлисти віддає `/api/stream/{videoId}/…m3u8?s={token}`: перевіряє доступ і
  переписує URI сегментів (включно з `EXT-X-MAP` / `EXT-X-MEDIA`) на presigned URL.

## Конвеєри

- **Браузерне завантаження**: server actions `startUpload` → `signParts` →
  `completeUpload` (+ `after()` для AI) → прев'ю PUT.
- **Cap-сумісний API для програми** (~12 маршрутів): `/api/desktop/session/request`,
  `plan` (завжди `upgraded:true`), `organizations`, `user/profile`,
  `org-custom-domain`, `video/create`, `video/progress`, `video/delete`;
  `/api/upload/multipart/{initiate,presign-part,complete}`, `upload/signed`,
  `upload/signed/batch`, `upload/recording-complete`; `/api/changelog/*`.
  Підтримано `Content-MD5` у presigned частинах (Cap вмикає MD5 для кастомного сервера).
- **Instant mode**: сегменти `segments/{video,audio}/init.mp4|segment_NNN.m4s` →
  `hls/`; фінальний `manifest.json` → сервер звіряє SHA-256 з `verification.artifact`,
  пише `master/video/audio.m3u8`, відповідає `verified`; у `after()` ffmpeg склеює
  сегменти в fMP4 `original.mp4` (стрім у R2 без /tmp), робить прев'ю, запускає AI.
- **AI** (`lib/ai.ts`; з 2026-09-30 — FLAC шматки по 3 хв, `initial_prompt` з вагальними
  словами, до 12 повторів FLAC/WAV; там же `suggestCuts` і `describe` для редактора).
  Історично: ffmpeg з presigned URL → mono 16 kHz mp3 шматки по 10 хв →
  Whisper (vad_filter) → gpt-oss-120b з таймкодами `h:mm:ss`, повтор якщо розділи не
  доходять до половини запису.
- **Transcode** (`scripts/video.mjs`, локально на Mac): `pnpm transcode <id|--pending>`,
  `pnpm upload <file>`; драбина якості джерело/1080/720, CRF 23 з maxrate від бітрейту
  джерела.

## Редактор (2026-09-30)

- Сервер: `lib/edits.ts` (правки), `lib/timeline.ts` (кадри й хвиля ffmpeg),
  `lib/audio-regions.ts` (паузи й «звуки без слів» за хвилею), `lib/timemap.ts` (час
  оригіналу ↔ змонтований), `lib/render.ts` (експорт trim+concat, фейди, enhance;
  `viewerEdit`/`viewerTranscript` — що бачать глядачі).
- Клієнт: `edit-state.tsx` (стан, автозбереження, undo), `timeline.tsx`, `cuts.tsx`
  (перестрибування вирізів у плеєрі), у v5 — `ws/studio*.tsx`.
- `pnpm render <id> [--no-enhance]` у `scripts/video.mjs` — експорт довгих відео на Mac.
- Деталі — [[matviiv-video-editor]].

## Паралельна робота

У репо одночасно працювали дві сесії Claude. Друга (2026-09-29 → 10-01, джерело
`raw/projects/matviiv-video/2026-09-29-ui-session.md`) зробила: CORS-діагностику, noindex, OG-прев'ю, фільтр
Recorded/Uploaded, унікальні перегляди, сповіщення, білий редизайн за канвою (Library з
пошуком і сортуванням, Folders, Trash, журнал переглядів з містом/пристроєм, власний
плеєр, бічна панель Comments/Transcript/Viewers), скелетони. Конфліктів не було, але обидві
правили `sidebar.tsx`, `actions.ts`, `store.ts`.

З 2026-10-01 основна сесія закомітила «Design v5» (коміти `7f38252`…`8f1cbf9`): верхня
панель замість сайдбару, нова бібліотека й студія; `sidebar.tsx` другої сесії видалено.
Від другої сесії в коді лишились `X-Robots-Tag`, `opengraph-image`, журнал переглядів,
кошик, папки, `untimed`-коментарі, плеєр, `Reactions`, скелетони (стан на 2026-10-01).

## Безпека (з 2026-10-02)

Джерело: `raw/projects/matviiv-video/2026-10-02-security-session.md`. Повністю — [[matviiv-video-security]].

- Браузерні ролі Supabase без прав на таблиці; сервер — secret key + перевірка власника;
  `saveVideo` оновлює лише рядок того ж власника.
- `lib/ratelimit.ts` — `allow(key, max, windowSec, cost)` поверх `public.hit_rate_limit()`
  (таблиця `private.rate_limits`, фіксоване вікно; при збої пропускає); `keyed()` — HMAC для
  ключів з IP/email; `clientIp()`.
- `lib/recovery.ts` — cookie `mv_recovery` (15 хв) після листа скидання; без нього `/reset` недоступний.
- `lib/site.ts` — `siteUrl()` (`SITE_URL`) для посилань у листах, спільний `safeNext`.
- `probeDuration()` у `lib/ai.ts` — реальна тривалість через ffmpeg для бюджету AI й ліміту експорту.
- Вхід рекордера: GET `/api/desktop/session/request` — сторінка підтвердження, POST (same-origin) —
  токен; `authorized()` приймає лише bearer-токен.
- Заголовки в `next.config.ts`: CSP (R2 для медіа), `frame-ancestors 'none'` скрізь, крім `/embed/*`.
- Міграції бази — `supabase/migrations/`.
