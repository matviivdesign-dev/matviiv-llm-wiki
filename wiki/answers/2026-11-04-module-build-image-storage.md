---
type: answer
title: "module.build: оптимізація зберігання зображень"
created: 2026-11-04
updated: 2026-11-04
sources:
  - raw/projects/penpot-ai/2026-11-04-figma-image-storage-sources.md
  - raw/projects/penpot-ai/2026-11-04-module-build-image-storage-research.md
  - raw/projects/penpot-ai/2026-11-04-module-build-offsite-backup-plan.md
tags: [module-build, media, storage, performance]
---
# module.build — зберігання зображень

Богдан: «як можемо збереження зображень покраити та оптимізувати».
Для [[module-build]], після [[2026-11-03-module-build-server-economics]]; історичний контекст — [[2026-10-14-module-build-photo-performance]].
[Свіжі вимірювання й код probe](../../raw/projects/penpot-ai/2026-11-04-module-build-image-storage-research.md).
Production06b5cec читали04.11; жодних змін коду, медіа чи конфігурації.

## Виміряний резерв

| Показник assets | Результат |
|---|---:|
| Файлів, включно з4шрифтами |400|
| Сумарний розмір вмісту |403,55MB|
| Унікальних за SHA-256 |202|
| Додаткових однакових копій |198 у62групах|
| Повторні байти |148,28MB —36,74%|
| Вміст після ідеальної дедуплікації |255,27MB|

Це потенційне скорочення payload, не вже звільнений диск: inode/block sharing не виміряно, variants/metadata додають витрати.
Дублікати можуть бути потрібні різним файлам/версіям/командам. Потрібно зберегти всі assetID та права, об'єднавши лише фізичний вміст.
PNG становлять355,08MB (~88%); JPEG47,64MB. Найбільший файл20,57MB. Це не доказ конкретної економії перекодування.

## Пріоритети

1. **Оригінал один раз.** Серверний hash і незмінний blob, окремі логічні assets/права. Однакові завантаження можуть
   посилатися на спільні байти; старі assetID не видаляються. Міграція з перевіркою/rollback, атомарним записом та конкурентними upload.
   Простих hard links недостатньо: нинішній saveAsset може перезаписувати ID. Спільні байти не дають спільного доступу.
2. **Готові менші версії для перегляду.** Наприклад256/512/1024/2048px за потребою; оригінал для експорту й потрібного масштабу.
   Зараз LOD уже є, але спочатку завантажуються/декодуються повні байти. Derivatives скоротять цей шлях.
   Вони додають storage, тому потрібні lazy generation, bounded cache й очищення відтворюваних прев'ю.
3. **Формат за призначенням.** WebP для display-фото; lossless для точної графіки, коли потрібно. Не перезаписувати всі PNG lossy-версіями.
   Зберегти прозорість, орієнтацію, колір і оригінал. [Sharp підтримує ці режими](https://sharp.pixelplumbing.com/api-output/),
   але default metadata/colour policy треба задати явно; [resize без збільшення](https://sharp.pixelplumbing.com/api-resize/).
4. **Бекапи й контроль обсягу.** Спершу перевірений зовнішній restore і скорочення локальних копій за попереднім планом.
   Далі deduplicated backups, окремий облік unique bytes/командних квот/derivatives/приросту.
5. **Очищення з урахуванням історії.** Поточний код уже має daily sweep із30day age filter та пошуком посилань у БД.
   Покращення — індекс посилань, якщо scan стане дорогим; збереження versions/trash/pending/offline refs, захист від гонок.
   Видалення з полотна не означає, що оригінал більше не потрібен. Preview eviction окремо від deletion originals.
6. **Зовнішнє object storage згодом.** При зростанні винести робочі оригінали/variants у приватне S3-сумісне сховище;
   це звільняє VPS, а не зменшує всі байти. Storage Box у попередньому плані — для backup, не браузерний media origin.

На2vCPU почати з одного фонового конвертера з лімітами pixels/bytes/queue, а не паралельного перекодування всього архіву.
Приватний ETag/304 уже є; variants мають зберегти перевірку доступу. Перевірки: повторне/конкурентне завантаження,
доступ між командами, export originals, history restore, migration rollback; виміряти cold/warm network і RAM на реальних документах.

**Перший крок саме для медіа — дедуплікація збережених байтів; наступний — серверні прев'ю.**
37% — виміряний потенціал поточної вибірки, не гарантія майбутньої економії або user-capacity.
План збережено; нічого не впроваджено чи розгорнуто. Історія — [[module-build-log]], патерн — [[old-checks-find-bugs]].

## Як це влаштовано у Figma — перевірено04.11

Богдан: «як фігма працює з зображеннями. як вони їх зберігають?».
[Джерела й межі висновків](../../raw/projects/penpot-ai/2026-11-04-figma-image-storage-sources.md).

- **Окреме object storage:** [Governance+](https://help.figma.com/hc/en-us/articles/31825370509591-Governance-for-Figma)
  прямо вказує AWS S3 для uploaded images/videos і file checkpoints.
- **Посилання за вмістом:** [Image API](https://developers.figma.com/docs/plugins/api/Image/) визначає hash вмісту;
  байти завантажуються окремо від документа. [ImagePaint](https://developers.figma.com/docs/plugins/api/Paint/)
  містить imageHash і параметри crop/scale/filters. Кілька фігур можуть використовувати один ресурс із різними параметрами.
- **Різні роздільності:** [Image loading](https://help.figma.com/hc/en-us/articles/360052988373-Image-loading-and-performance)
  підтверджує high/low variants, якісні зображення у viewport, нижчу якість поза ним і high-res перед експортом.
- **Обмеження імпорту:** [Add images](https://help.figma.com/hc/en-us/articles/360040028034-Add-images-and-videos-to-designs)
  описує пропорційне зменшення великих assets до4096px по довшій стороні, з можливою втратою metadata.
  Отже, high-res у Figma не гарантує початкової роздільності завантаженого оригіналу.

Public API показує логічне повторне використання; глобальну фізичну дедуплікацію між командами/регіонами,
точний набір розмірів/кодеків і retention ці джерела не встановлюють. Не називати наш256/512/1024/2048 plan точним Figma pipeline.
Для module варто взяти розділення документа/байтів і готові display variants, а зберігання незмінного оригіналу для експорту
залишити окремим продуктовим рішенням. Нової реалізації чи зміни даних немає.
