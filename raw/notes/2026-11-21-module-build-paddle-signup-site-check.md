# module.build: реєстрація в Paddle і перевірка сайту — 2026-11-21

Контекст: розмова в Claude Code вночі 2026-11-21, після налаштування Google Analytics на module.build. Богдан спитав,
яку платіжну систему радив асистент. Потім він показував скриншоти форми реєстрації продавця й питав, що обрати.
Записано на прохання «зафіксуй це у wiki».

## Слова Богдана

- «яку ти плтіжну систему пропонував мені?»
- Скриншоти форми, без слів. Поля:
  - Business type: Individual або Private.
  - What's your annual revenue?: від Not yet live до $10M+.
  - Website address і App store link.
  - Business details, part 2 of 2: країна Ukraine, вулиця, місто, індекс.
- На пропозицію асистента перевірити, чого Paddle вимагає від сайту: «перевір».
- «зафіксуй це у wiki».

## Що асистент нагадав про оплату (порада з 2026-11-09, не рішення)

- Іноземці платять через Paddle: він продавець від свого імені (merchant of record), комісія 5% + 50¢.
- Українці платять через plata by mono (1,3%).
- Перші клієнти можуть платити за рахунком від ФОП.
- Stripe не відкриває рахунки українським бізнесам.

## Що асистент порадив у формі

Назва сервісу у формі не видна. Що це Paddle, видно з полів і з контексту розмови; Богдан цього не підтверджував.

- **Business type: Individual.** У Paddle це sole trader, тобто ФОП. Private означає приватну компанію (ТОВ, Ltd).
  Для Individual бізнес не перевіряють, лише особу: паспорт і селфі.
- **Annual revenue: Not yet live.** Продажів module.build ще немає. Дохід ФОП від інших робіт сюди не рахувати.
- **Website address:** `module.build`. **App store link** лишити порожнім: Mac-застосунок роздається з сайту.
- **Адреса:** як у виписці ФОП, латиницею, та сама, що в банку для виплат. Paddle звіряє дані між собою.

Що саме Богдан обрав і чи завершив реєстрацію, невідомо.

## Що Paddle вимагає від сайту (domain approval), перевірено 2026-11-21

За статтею Paddle «What is domain approval»:

- зрозумілий опис продукту і що отримує покупець;
- ціни або сторінка цін, а поки її немає — скриншот;
- Terms and Conditions, Refund Policy і Privacy Policy, «clearly accessible via navigation»;
- у Terms назва компанії або бренд, для ФОП бажано юридичне ім'я;
- сайт працює по HTTPS;
- кожен домен чи піддомен, з якого відкривається оплата, схвалюють окремо.

Більшість заявок схвалюють автоматично. Ручна перевірка займає орієнтовно 5–7 робочих днів. Типові причини відмови:

- продукт порушує Acceptable Use Policy;
- сайт позначено як ризиковий;
- Paddle попросив більше інформації й не отримав відповіді.

Про сайти зі списком очікування стаття нічого не каже. Правил щодо змісту Refund Policy вона не дає.

## Що є на module.build (перевірено 2026-11-21: код `main` c761735f і живий сайт)

| Вимога | Стан |
|---|---|
| HTTPS | є |
| Опис продукту | є, лендинг |
| Ціни | немає ніде |
| Terms | є, `/terms`, оновлено 20.11; про оплату, підписку, повернення й Paddle нічого |
| Юридичне ім'я в Terms | є, «Bogdan Matviiv» |
| Refund Policy | немає |
| Privacy Policy | є, `/privacy` |
| Посилання з сайту | у підвалі Privacy Policy, Terms of Use, Cookie settings, Contact |
| Контакт | hello@module.build |

Подробиці:

- У `Landing-Platform.ts` є списки `footCols` (з Pricing, Privacy, Terms) і `nav` (з Pricing, Docs, Blog). Вони
  визначені, але на сторінці не виводяться.
- `module.build/privacy`, `/terms`, `/pricing` і `/refund` переадресовують на app.module.build. Застосунок на будь-яку
  адресу відповідає 200, але маршрути має лише `/privacy` і `/terms`.
- Розділи Terms (`packages/app/src/routes/Legal.tsx`): Accounts, Your content, GitHub, Vercel and AI, Acceptable use,
  The service, Ending, Changes. У розділі Accounts написано «Accounts are made by invitation».

## Ризики, які назвав асистент

- Сайт поки лише збирає список очікування. Paddle хоче живий продукт з цінами, тож може попросити тестовий доступ до
  застосунку.
- Terms кажуть «акаунти лише за запрошенням». Для продажу це треба змінити. Заодно дописати, що клієнт купує доступ,
  а не права на продукт: інакше дохід можуть вважати роялті, і він випаде з єдиного податку 5% (див. 2026-11-09).
- Якщо оплата буде в застосунку, app.module.build треба подати на схвалення окремо від module.build.

## Що потрібно від Богдана

1. Ціни. Є лише ідея з 2026-11-09 (Full Edit $9, Dev $7, Collab $5); що дає кожен тір, не домовлено.
2. Строк повернення грошей. Paddle його не задає; зазвичай пишуть 14 або 30 днів без умов.

Тоді асистент готує сторінку цін, Refund Policy і розділ про оплату в Terms, у тому ж вигляді, що Privacy і Terms.
Без слова Богдана на сайт нічого не йде.

## Не перевірено

- Чи Paddle відмовляє сайтам зі списком очікування: у довідці про це нічого.
- Пункти зі стислого переказу обрізаної сторінки Paddle «Go-live checklist»: переадресація на загальну сторінку
  позначається як проблема, контакт має бути за два кліки.
- Чи суворо Paddle дивиться на застереження в правилах повернення. Одна історія розробника на dev.to про відмову через
  такі застереження — лише окремий випадок.

## Джерела

- https://www.paddle.com/help/start/account-verification/what-is-domain-approval
- https://www.paddle.com/help/start/account-verification/why-has-my-domain-been-rejected
- https://developer.paddle.com/build/onboarding/set-up-checklist
- https://paddle.com/support/approved-domains-faqs/
- https://developer.paddle.com/api-reference/accounts (поле business type: individual, private, public)
- https://www.paddle.com/help/start/account-verification/what-is-business-verification
- https://www.paddle.com/help/start/account-verification/what-is-identity-verification
