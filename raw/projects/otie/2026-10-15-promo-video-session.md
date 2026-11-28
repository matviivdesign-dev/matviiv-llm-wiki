# Otie — сесія 2026-10-15: промо-ролик на 30 секунд з англійською озвучкою

Сесія Claude Code, запущена з `~/matviiv-llm-wiki`, 2026-10-15, близько 15:00–15:50. Записав Claude на прохання
Богдана («зафіксуй у wiki у проеті otie»). Без секретів.

## Що просив Богдан (дослівно, по черзі)

1. «а ти можеш зробити відеоролик?» Claude відповів, що можна: анімація з коду, запис екрана, слайд-шоу, монтаж.
   Реалістичне генеративне відео не вийде, озвучка тільки синтезована.
2. «а можеш на 30 секунд зібрати про прект otie»
3. «з озвучкою»
4. «не українську овучку а англійську». Прийшло, коли українську озвучку вже було згенеровано. Її відкинули.
5. Після готового файлу: «відкрий відео», «відкрий папку де оті» → «відео», «супер. зафіксуй у wiki у проеті otie».

## Що таке Otie (з репо, стан на 2026-10-15)

- Репо `~/projects/live-translator`, origin `github.com/matviivdesign-dev/live-translator`. Це форк
  `umutcetinkaya/live-translator`, де оригінальну Python-реалізацію повністю замінено нативним Swift-застосунком.
- README: «Live translation of system audio on macOS — 100 target languages, EN→UK by default». Застосунок захоплює
  системний звук (за бажання ще й мікрофон), розпізнає мову локально (Parakeet V3, Whisper large-v3-turbo або Apple
  Speech) і перекладає локальною MLX-моделлю чи через Gemini. Після дзвінка розрізняє голоси, дає назвати їх на слух,
  пише конспект усього дзвінка, відповідає в чаті на питання про сесію.
- Перейменування на Otie — коміт `0b3804c` (2026-09-28). Останній коміт `00620b6` (2026-10-03). 2026-10-15 у
  робочій копії є незакомічені правки (`DEVNOTES.md`, `Localizable.xcstrings`, `Onboarding.swift`, `PanelView.swift`,
  `SessionWindow.swift`…).
- Лендінг у `site/` (Next.js 16, en/uk) досі підписаний «Live Translator», а не Otie. Тексти і макет панелі для
  ролика взято звідти.
- Нотатки по фічах лежать в Obsidian: `~/obsidian v.3/matviiv-bogdan/Projects/Otie/` (Живий переклад, STT,
  діаризація, приватність, сесії та папки, технічний борг тощо).

## Результат

- Файл: `~/Desktop/otie-30s.mp4`. 30,0 с, 1920×1080, 30 fps, H.264 + AAC, 5,5 МБ.
- Текст озвучки (жіночий голос Kokoro `af_heart`, американська англійська):
  1. «Meet Otie — a live translator for your Mac.»
  2. «It listens to system audio — calls, webinars, podcasts — and translates as people speak, line by line.»
  3. «Speech recognition and translation run right on your Mac. Your audio never leaves it.»
  4. «A hundred languages. No meeting bot, no account.»
  5. «After the call, Otie tells the voices apart, writes a summary, and answers your questions about it.»
  6. «Otie. Understand everything your Mac hears.»
- Шість сцен, кожна стартує на своєму слові озвучки:
  1. орб з очима і напис «Otie»;
  2. «It listens to your Mac»: чипи Calls / Webinars / Podcasts і скляна панель-телепромптер, де англійська фраза
     друкується й перекладається українською;
  3. «Runs right on your Mac»: схема «системний звук → розпізнавання → переклад» у рамці «This Mac», плашка
     «0 bytes of audio uploaded»;
  4. лічильник 100 мов, стрічки з назвами мов, «No meeting bot», «No account»;
  5. «After the call»: картки з іменами мовців, конспектом і відповіддю чату з таймкодами;
  6. орб, «Otie», «Understand everything your Mac hears», «FREE · APPLE SILICON · MACOS 14+».
- Вигляд узятий з лендінгу: кольорове кільце (conic gradient), скляна панель, системний шрифт SF Pro.
  Кільце і хвиля навколо орба пульсують у такт голосу.

## Як зроблено (усе локально)

- Голос: Kokoro-82M через `kokoro-onnx`. Українські голоси Piper (lada, mykyta, tetiana) і macOS `say -v Lesya`
  встигли згенерувати до зміни на англійську, але їх не використали.
- Пастка: вбудований espeak у `kokoro-onnx` шукає дані за шляхом CI-машини (`/Users/runner/.../phontab`).
  Виправлено встановленням `brew install espeak-ng` і явними `lib_path` та `data_path`.
- Назва: написане «Otie» синтезатор читає як «Odie», так його й розпізнав Whisper. В озвучку пішло «Oh-tee», тобто
  «Оу-ті».
- Синхронізація: `mlx-whisper` (кешована `whisper-large-v3-turbo`) дав таймкоди кожного слова, і сцени стартують
  від них.
- Картинка: одна HTML-сторінка з GSAP-таймлайном, який перемотується на кожен кадр. Playwright-core із системним
  Chrome знімає 900 кадрів, ffmpeg склеює їх з голосом. Повний рендер займає близько 2,5 хв.
- Перевірки: кадри на стиках сцен (знайдено й прибрано накладання сцен 3→4 і 5→6 та примарне коло хвилі на першому
  стику). Whisper по готовому mp4 розпізнав усі шість фраз правильно. На слух звук Claude не перевіряв.
- Вихідники (`video.html`, скрипти, голоси) лишились у тимчасовій папці сесії
  `/private/tmp/claude-501/.../scratchpad/otie-video/` і можуть зникнути.

## Що лишилось відкритим

- Як правильно вимовляється «Otie». У ролику звучить «Оу-ті».
- «FREE» у фінальних титрах взято з лендінгу («Безкоштовно · Apple Silicon»). Чи це рішення по продукту, невідомо.
- Де використовувати ролик. Claude пропонував інший голос, вертикальну версію 9:16, субтитри, музичний фон.
  Відповіді не було.
