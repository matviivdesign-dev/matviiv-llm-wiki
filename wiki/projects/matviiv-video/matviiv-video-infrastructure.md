---
type: project
title: "matviiv-video — інфраструктура й вартість"
created: 2026-09-30
updated: 2026-10-02
status: active
sources: []
tags: []
---
# matviiv-video — інфраструктура й вартість

Хаб: [[matviiv-video]]. Секрети тут не зберігаються — лише назви й місця.

## Cloudflare (акаунт matviiv.design@gmail.com)

- **R2**: bucket `matviiv-video`, підписка R2 оформлена (безкоштовні ліміти: 10 ГБ,
  1 млн Class A, 10 млн Class B на місяць). API-токен R2 — Object Read & Write, за
  скріном доступ на **всі** buckets акаунта (варто звузити при Roll). Токен не має прав
  на CORS bucket — CORS правиться вручну в дашборді.
- **Workers AI**: окремий токен (Account → Workers AI → Edit).
  Моделі: `@cf/openai/whisper-large-v3-turbo` ($0.000513/хв аудіо),
  `@cf/openai/gpt-oss-120b` ($0.35/M вхід, $0.75/M вихід, контекст 128k).
  Безкоштовно 10 000 neurons/день.

## Vercel

- Pro-акаунт Богдана, команда `matviivdesign` (у CLI за замовчуванням стоїть інша
  команда `ddd-agency` — завжди `--scope matviivdesign`), проєкт `matviiv-video`.
- Прод: https://matviiv-video.vercel.app; домен `video.matviiv.design` доданий, DNS
  не налаштований (див. [[matviiv-video-open-issues]]).
- Змінні (production): `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`,
  `R2_BUCKET`, `CLOUDFLARE_API_TOKEN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (згенерований
  окремо для проду; з 2026-10-01 потрібен лише для першого входу власника в Supabase),
  `SESSION_SECRET` (тепер лише для cookie запаролених посилань); з 2026-10-01 —
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`.
- Регіон функцій — **fra1** (`vercel.json`, з 2026-10-01); до того — iad1 (Вашингтон).
- **2026-10-02**: додано `SITE_URL=https://matviiv-video.vercel.app`; **`ADMIN_PASSWORD` видалено**
  (обхідний вхід прибрано з коду). Прод — збірка `fffkp9jxb`.
- Локально — `.env.local` (з тестовим паролем).
- Деплой: ~~`vercel deploy --prod` з локальної папки~~ — з 2026-10-01 push у `main` на GitHub.
- **2026-10-01**: репо підключено до Vercel через GitHub (`matviivdesign-dev/matviiv-video`,
  приватний). Продакшн-гілка у Vercel — `main` (там лише стартовий шаблон Next.js), уся
  робота — у `design-v5`. Остання збірка-preview у Vercel (`matviiv-video-3q6ra66bk`)
  завершилась помилкою — не розбиралась.

## GitHub (з 2026-10-01)

- `matviivdesign-dev/matviiv-video`, приватний; гілки `main` (прод), `supabase` (робоча,
  збігається з `main`), `design-v5` (досі за замовчуванням), `platform`.

## Supabase (з 2026-10-01)

- Організація `matviivdesign` (особистий акаунт), тариф **Free** (2 активні проєкти).
  Проєкт **matviiv-video**, ref `hxekslpmauqwvpstqbop`, eu-central-1. Щоб звільнити місце,
  **`mentorex` поставлено на паузу**; `utility-tracker` теж на паузі; активні — `matviiv.money`
  і `matviiv-video`.
- Auth: Site URL `https://matviiv-video.vercel.app` (змінити на `video.matviiv.design`, коли
  запрацює DNS), Redirect URLs — vercel.app, video.matviiv.design, localhost:3000; пароль ≥ 8;
  **підтвердження email вимкнено** (`mailer_autoconfirm`) до підключення SMTP. Шаблони листів
  на Free змінюються лише з власним SMTP.
- Ключі: publishable (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`), secret (`SUPABASE_SECRET_KEY`,
  лише сервер). Personal access token `SUPABASE_ACCESS_TOKEN` у `.env.local` — тимчасовий,
  для Management API (налаштування Auth, SMTP); після SMTP видалити.
- Supabase CLI на Mac залогінений в «ddd agency» — до цього проєкту доступу не має (403).
- **2026-10-02**: міграція `security_hardening` (права браузерних ролей, `hit_rate_limit`,
  `api_tokens.expires_at`); усі міграції — у репо `supabase/migrations/`. HIBP (злиті паролі)
  недоступний на Free (402).

## Домен matviiv.design

- DNS у хостинг-провайдера з неймсерверами `inhostedns` (не Cloudflare і не Vercel).
- Для `video.matviiv.design` потрібен `A video → 76.76.21.21`; зараз `video` вказує на
  91.206.200.23 (схоже на wildcard старого хостингу).

## Apple

- Apple Developer ($99/рік) на athen9721@gmail.com, Team ID `WD38T3837J`.
  Деталі підпису — [[matviiv-recorder]].

## Вартість

Оцінки, які звучали в сесії (за тарифами Cloudflare на 2026-09):

| Що | Скільки |
|---|---|
| Година запису: транскрипт + самері | ~$0.03–0.05 (часто $0 у межах 10k neurons/день) |
| Годинний дзвінок 4K (0.59 ГБ) + HLS (1.18 ГБ) | ~1.8 ГБ, ≈ $0.02/міс поза безкоштовними 10 ГБ |
| 1000 ГБ відео | ~$15/міс (з HLS ~$22–30) |
| Трафік на перегляд | $0 (R2 без egress) |
| AI-чат по відео (не зроблено) | ~$0.002–0.012 за питання залежно від підходу |
| Vercel Pro | $20/міс (уже було) |
| Apple Developer | $99/рік (уже було) |

Фактично за сесію: оцінка адмін-дешборду «$0.05 за місяць» — це AI за прайсом без
урахування безкоштовного денного ліміту; реальний рахунок Cloudflare, найімовірніше,
$0 (неперевірено — дивитись Workers AI → Usage).

## Домени під назву платформи (перевірено 2026-09-30)

Вільні: `pokaz.app` ($9.99, далі $15/рік), `getpokaz.com` ($11.25), `pokaz.video`,
`pokaz.io`, `pokaz.co`, `ekran.video`; `oko.video`, `myt.video` — преміум $108.90/рік.
Зайняті: усі перевірені для Crit і Kadr, `pokaz.com`, `ekran.com/.app/.io`.
Торгові марки не перевірялись. Нічого не куплено.
