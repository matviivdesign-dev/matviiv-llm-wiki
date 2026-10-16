# module.build — картка плагінів і розділювачі сторінок на живому (2026-10-09, вечір)

Продовження `2026-10-09-menu-plugins-dividers-session.md`. Без секретів.

- Сесія 68: «arch/* is merged and deployed. main is 96e8c59 … Penpot frontend cache: free, at patch 8b755ca4f50d …
  Rebase feat/plugins-card and your other branches onto main now.» Разом з `arch/*` на живий пішло й прибране
  «Power up your plan».
- Картка плагінів: перебазовано на `main`, повна збірка, staging — `plugins-card` 10/10, канарка `internals`,
  `bar-tips`, `pen3d-layers` 40/40. Злито в `main` (`d6f7a1f`), збірка з основної копії `e8796f0`. На `:9001`
  `plugins-card` 10/10.
- Розділювачі: зміну Penpot застосовано в кеші, `build.sh diff` (латка тепер `5a94198d378a`), `build.sh` — 0
  попереджень. На staging знайдено: наш стиль рядків Pages підсвічував розділювач при наведенні — виправлено
  (`S.pageSeparator`). `page-dividers` 12/12, `pages-head` 20, `board` 25, `pen3d` 38 (перевірка меню «+» тепер
  чекає Divider), `sitemap` 35, `internals`, `page-switch`. Злито в `main` (`bae7624`, `353f6b6`), збірка
  `1f72dac`. На `:9001`: `page-dividers` 12/12, `plugins-card` 10/10, `pages-head` 20/20, `fresh-js` 10/10.
- `main` = `1f72dac`, без push. Робочі копії `~/mb-plugins-card`, `~/mb-page-dividers` прибрано.
- Відкрите: «Help & info» (прибирати?) — без відповіді; список встановлених плагінів у картці не перевірено на
  справжньому плагіні.
