# 2026-11-02 — module.build: Privacy/Terms і підпис Mac-апки

Продовження `raw/notes/2026-11-02-module-build-integrations-deploy.md`, ніч на 2026-11-02 (~02:45–03:20).

## Що сказав Богдан

- «як мені тепер vercel інтегрувати?» → форма Vercel Integration вимагає EULA і Privacy Policy URL, у module.build їх
  не було (будь-який шлях віддавав застосунок).
- «створи ці сторінки і добав під авторизацією знизу політики конфіденційності та умов використання».
- Власник у текстах — «Bogdan Matviiv»; пошта — `hello@module.build` (скриньки ще нема, треба створити).
- «як мені зареєструвати додаток у apple» → «Вступити в Apple Developer Program — це вже все є».
- Пароль програми створив сам, `notarytool store-credentials module-build` — «Credentials saved to Keychain».
- «зараз паралельна сесія все зробить і тоді викочуємо» — реліз і деплой чекають іншої сесії.

## Що зроблено

- `feat/legal-pages` (`6242a58`, від `523c236`): `/privacy` і `/terms` англійською, у вигляді картки входу, лінки під
  формою входу (укр. «Політика конфіденційності», «Умови використання»). Тексти склав Claude, юрист не дивився.
- Для форми Vercel підготовлено лого 512 px і зображення 1920×1080 (зі значка й link-preview застосунку).
- У Keychain уже був «Developer ID Application: Bogdan Matviiv (WD38T3837J)», дійсний до 2027-02-01.
- `feat/desktop-signing` (`abc1c07`, від `8428521`): Mac-апка підписується цим Developer ID, hardened runtime з
  винятками для Electron і Bun-бінарника ADE, нотаризація через профіль Keychain `module-build`. Пробна збірка 1.2.3:
  `spctl` — accepted, Notarized Developer ID; ADE під hardened runtime запускається. Саму апку не запускали.
- Не злито, не задеплоєно, реліз 1.2.4 не випущено — чекає паралельної сесії й «так».
