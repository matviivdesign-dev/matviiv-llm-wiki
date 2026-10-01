# matviiv-video — технічні пастки

Хаб: [[matviiv-video]]. Те, на чому спотикались під час побудови, і як обійшли —
перевикористовується в інших проєктах з S3/R2, Next 16, Tauri і нотаризацією.

## S3 / R2

- **AWS SDK v3 і presigned PUT → 400.** Нові версії SDK за замовчуванням додають у
  presigned URL `x-amz-checksum-crc32` від порожнього тіла. Лікування:
  `new S3Client({ requestChecksumCalculation: "WHEN_REQUIRED", responseChecksumValidation: "WHEN_REQUIRED" })`.
- **CORS для multipart з браузера**: обов'язково `ExposeHeaders: ["ETag"]`, інакше
  браузер не бачить ETag частин.
- **Content-MD5 у presigned частинах**: коли клієнт шле `Content-MD5`, треба підписати
  його (`ContentMD5` у команді + `signableHeaders`).
- **Локальний S3 для тестів**: MinIO більше не роздає бінарники (410); SeaweedFS
  (`weed server -s3`) працює, але на заповненому на 99% диску том не стартує — потрібен
  `-volume.minFreeSpace`.
- **Спільний bucket для local і prod** — будь-яка «міграція при першому запуску» з
  локального dev пише в прод-дані. Так тестовий пароль мало не став паролем власника
  на проді. Правило: нічого, що залежить від env, не матеріалізувати в спільне сховище.

- **Відео не вантажиться в іншому браузері, а в «своєму» працює**: CORS bucket дозволяв
  лише localhost. hls.js тягне сегменти fetch'ем — без `Access-Control-Allow-Origin` для
  продового origin усе блокується. Перевірка: `curl -H "Origin: …"` на presigned URL сегмента.

## Next.js 16 / React 19

- `middleware.ts` → `proxy.ts`; `params`/`searchParams` — Promise; route types
  (`PageProps<"/…">`, `RouteContext`) потребують `next typegen`.
- React Compiler lint: не можна `Date.now()` у рендері, не можна мутувати значення з
  хуків (seek відео — через ref у провайдері контексту), не можна читати ref у рендері
  (`useEffectEvent`).
- Розширення браузера (Cap) дописують атрибути в `<html>` → hydration warning;
  `suppressHydrationWarning` на `<html>`.
- `after()` для довгих задач після відповіді + `maxDuration` на сегменті, з якого
  викликається server action. У `after()` зі Server Component не можна викликати
  `headers()` — читати заголовки до нього (так зроблено з IP для переглядів).
- `og:image` з `opengraph-image.tsx` потребує абсолютного URL: `metadataBase` з host
  запиту, щоб прев'ю працювало з будь-якого домену.
- Кнопка PiP через `typeof document` → hydration mismatch; браузерні можливості читати
  через `useSyncExternalStore` з серверним `false`.
- `TextTrack.mode` — лише імперативно; lint `react-hooks/immutability` вимагає disable.
- `useSearchParams` у клієнтському сайдбарі layout'а; дані сайдбару — в окремому
  async-компоненті під `Suspense`, щоб сторінка не чекала лічильників.

## Верстка

- **Колонка з `overflow-y-auto` обрізає тінь** дочірніх карток (overflow обрізає по обох
  осях). Лікування: padding колонки + такий самий від'ємний margin.
- **Flex-колонка фіксованої висоти зі скролом стискає дітей** — картка плеєра з
  `overflow-hidden` схлопнулась до 0. Лікування: `[&>*]:shrink-0`.
- **Grid без явних колонок** на вузьких екранах роздувається до min-content дитини →
  горизонтальний скрол. Лікування: `grid-cols-[minmax(0,1fr)]`.
- Кнопки плеєра ховати за шириною плеєра (`@container`), а не екрана: поруч із сайдбаром
  плеєр вужчий за вікно.
- QA ширин без зміни вікна: same-origin `iframe` потрібної ширини + вимір
  `scrollWidth`/`getBoundingClientRect` у ньому.

## Vercel

- **Symlink у пакеті функції → «invalid deployment package»**: Turbopack для
  `serverExternalPackages` створює symlink у `.next/node_modules`. Лікування: не
  імпортувати `ffmpeg-static`, знаходити бінарник за шляхом, у
  `outputFileTracingIncludes` вказати реальний шлях у `node_modules/.pnpm/…`.
- `.vercelignore` з `.env*`, щоб CLI-деплой не вивантажував локальні ключі.

## Відео

- Chrome у фоновій вкладці не декодує відео — зчитування тривалості/кадру в браузері
  з таймаутом і паралельно із завантаженням. Вкладки Chrome-розширення Claude завжди
  «hidden» (і таймери hls.js гальмуються) — відтворення перевіряти headless Chrome через
  CDP з `--autoplay-policy=no-user-gesture-required`.
- **Чорна рамка на прев'ю й у відео з Cap** — не баг платформи: Cap записував вікно з
  заокругленими кутами на чорному фоні. `cropdetect` її не бачить. Записувати Display або
  міняти фон/відступи в Cap.
- HLS зі сторонніми URL: переписувати треба і рядки сегментів, і `URI="…"` у тегах
  `EXT-X-MAP`/`EXT-X-MEDIA`.
- Фіксований бітрейт для 4K запису екрана роздуває файл у ~10 разів (0.59 → ~6 ГБ);
  CRF + maxrate від бітрейту джерела — HLS ≈ 2× оригіналу.
- Склеювання fMP4-сегментів у MP4 без /tmp: ffmpeg з HLS-плейлистом на presigned URL →
  `-movflags frag_keyframe+empty_moov` → stdout → multipart upload.

## AI

- gpt-oss-120b плутав секунди (`[3600]`) і ставив усі розділи в перші 20 хв годинного
  запису. Лікування: таймкоди `h:mm:ss`, тривалість у промпті, повтор якщо розділи не
  доходять до половини. Бюджет `max_tokens` більший — модель витрачає частину на
  reasoning.
- **Whisper на Workers AI з 2026-09-30 відкидає MP3**, а ~50% будь-яких запитів падають з
  «Failed to decode audio file» незалежно від формату (FLAC і WAV однаково, з VAD і без —
  заміряно 8 запусків). Лікування: FLAC 16 кГц моно шматками по 3 хв
  (`-reset_timestamps 1`) і до 12 повторів на шматок, чергуючи FLAC/WAV.
- **Whisper викидає «е», «ем», «м-м»** («чистий» текст). `initial_prompt`, повний таких
  слів («Е-е, ну, м-м, так. Ем…»), змушує їх записувати. «Е-е» приходить двома словами
  («Е» + «-е») — склеювати.
- **Межі слів у Whisper неточні на 0.2–0.5 с** («Тому» 11.55 при реальному звуці з 12.08;
  «хороше» розтягнуте на 1.7 с разом із тишею). Різ по них лишає шматки звуку. Лікування:
  кожну межу вирізу зсувати (±0.25 с) у найтихіший кадр хвилі (піки 25/с), плюс ручне
  підрізання на таймлайні. Хвилю при монтажі малювати від початку смужки, а не мапити
  обидва кінці — інакше смужка на межі охоплює весь вирізаний шматок і дає пік.

## Дизайн v5 / UI (2026-10-01)

- Канвас, що малюється лише для видимої ділянки й стоїть на `left: scrollLeft`, без
  `overflow-hidden` у батька розширює область прокрутки на величину прокрутки — після
  зуму таймлайн «застрягав» зсунутим.
- `fit = width / total` має віднімати власні відступи прокрутного контейнера, інакше
  навіть на 100% лишається кілька пікселів прокрутки.
- Липка плашка, що згортається: компенсувати втрачену висоту нижнім відступом, щоб
  сторінка не стрибала.
- Фонова вкладка Chrome (автоматизація) не малює кадрів: CSS-переходи «застигають», а
  програмний `scrollTo` не шле подію `scroll` — це артефакт тесту, не баг.
- Тест публічних сторінок без логіну накручує справжні перегляди на проді.

## Cap / Tauri / нотаризація

- Cap-протокол: `verification.artifact` лежить усередині `verification`; для
  сегментів — SHA-256 фінального `manifest.json`; відповідь має відлунювати artifact.
- Поле кастомного сервера в Cap — «Cap Server URL» у розділі «Self-host» внизу General.
- `vite-plugin-top-level-await` + `@swc/core` 1.16 → «missing field `type`»; для WebView
  macOS 12.3+ плагін не потрібен (`build.target: "safari15"`).
- Tauri не підписує `bundle.resources` → нотаризація Invalid на
  `libonnxruntime.dylib`. Підписувати в `beforeBundleCommand`.
- Непідписаний DMG, скачаний браузером, macOS називає «damaged»; підписаний
  ненотаризований — «не вдалося перевірити» з Open Anyway.
- Перша нотаризація нового акаунта може висіти годинами «In Progress».
- App-specific password Apple показує один раз — якщо не скопіював, лише видалити й
  створити новий.
- `store-credentials` з паролем від Apple ID → HTTP 401; потрібен саме app-specific
  password. У звичайному терміналі `<твій Apple ID>` zsh читає як перенаправлення вводу.
- DMG, залитий повз workflow, може бути нотаризований, але без вшитого квитка —
  перевіряти `stapler validate` перед публікацією.
- Підпис десятків dylib поспіль: `timestamp.apple.com` час від часу не відповідає
  («A timestamp was expected but was not found») — допомагає повтор `codesign`.
- Крос-збірка під Intel: `cap-muxer` не лінкується з arm64 FFmpeg — спершу `setup.js` з
  `RUST_TARGET_TRIPLE`, щоб скачати x86_64 native-deps.
