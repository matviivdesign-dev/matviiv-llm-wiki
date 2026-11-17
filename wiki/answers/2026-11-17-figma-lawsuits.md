---
type: answer
title: "З ким судилась Figma і за що"
created: 2026-11-17
updated: 2026-11-17
sources: []
tags: [module-build, competitors, legal]
---
# З ким судилась Figma і за що

Огляд позовів Figma і проти Figma з вебджерел (посилання нижче), до [[module-build]] і [[2026-11-17-design-tool-engines]].
Стан справ — на 2026-11-17 за знайденими публікаціями; судових систем (PACER) не перевіряв.

## Питання дослівно

«Шукай, з ким Figma садилася і за що.»

## Figma — позивач

| Хто | Коли | За що | Чим скінчилось |
|---|---|---|---|
| Motiff (Сінгапур) і китайські Yuanfudao HK, Kanyun | США, 2024-09-16; Сінгапур паралельно | за підпискою отримали доступ до Figma й «reverse engineered its copyrighted code»: порушення договору й авторського права на **код**; у Сінгапурі ще торгова марка | мирова з 2025-07-23: редактор не продається поза материковим Китаєм, Motiff платить судові витрати Figma |
| Lovable (Швеція) | 2025-04, лист cease-and-desist, не позов | назва функції «Dev Mode» — торгова марка Figma | чим скінчилось — не знайшов |

## Figma — відповідач

| Хто | Коли | За що | Стан |
|---|---|---|---|
| Колективний позов, Каліфорнія | 2025-11-21 | навчала ШІ на дизайнах користувачів без згоди; Figma заперечує | одного позивача суд відправив в арбітраж (умови сервісу); загалом не вирішено |
| Gamehancement LLC, Делавер | 2025-10-20 | патент (один) | невідомо |
| SynchroFi LLC, Делавер | 2026-07-01 | патент US 7 613 919 | невідомо |

Не позови: юрфірма Lowey Dannenberg з 2026-03 «розслідує» Figma щодо IPO; активіст-інвестор Findell вимагає
розслідування, чи Anthropic використала конфіденційне Figma перед Claude Design.

## Що з цього для module.build

- Motiff покарали за **код**, отриманий розбором продукту Figma, а не за вигляд. Вигляд module.build — власні
  макети Богдана, ближче до pen.dev (2026-11-17, його слова).
- Figma захищає **назви** функцій (Dev Mode). У module.build є назва «Make» (файл Make, режим Make), у Figma — продукт
  Figma Make. Чи це торгова марка Figma — не перевіряв; питання в [[waiting]].

## Які назви Figma захищає (2026-11-17)

Питання: «які назви ми не можемо використати? в назві інструментів і т д». Зі сторінки Figma Brand Usage Guidelines:

- Знаки: Figma, Figma Design, Figma Make, Figma Weave, Dev Mode, Figma Motion, Figma Specs, FigJam, Figma Slides,
  Figma Draw, Figma Sites, Figma Buzz, Figma agent, Friends of Figma.
- Заборонено: «Figma» чи частину назви («Fig») у назві компанії, продукту, домену; змінювати знаки чи вбудовувати їх
  частини у свої; натякати на зв'язок із Figma; імітувати вигляд їхніх знаків чи сайтів.
- Окремі слова (Make, Motion, Slides) Figma називає з префіксом «Figma»; але «Dev Mode» без префікса вона захищала.

Назви в module.build-next (`origin/main` `eeb6dced`, 2026-11-17): «Make» (New Make file, Make page, мітка Make) — той
самий термін і та сама суть, що Figma Make; «Motion» — назва розділу в панелі 3D; Agent, Design, Board, Presentation —
загальні слова. Dev Mode, FigJam, «Fig…» не використовуються. Це не юридичний висновок.

## Джерела

- [Figma і Motiff: мирова (Business Wire)](https://www.businesswire.com/news/home/20250812657509/en/Figma-and-Motiff-Reach-Global-Settlement-in-Intellectual-Property-Protection-Lawsuits), [Bloomberg Law: Source Code Copyright Suit](https://news.bloomberglaw.com/ip-law/figma-motiff-near-settlement-of-copyright-suit-over-source-code)
- [TechCrunch: Figma і Lovable, Dev Mode](https://techcrunch.com/2025/04/15/figma-sent-a-cease-and-desist-letter-to-lovable-over-the-term-dev-mode)
- [Bloomberg Law: класовий позов про ШІ](https://news.bloomberglaw.com/litigation/figma-trained-ai-on-user-data-without-consent-class-action-says), [арбітраж](https://news.bloomberglaw.com/litigation/startup-founder-must-arbitrate-ai-training-claims-against-figma)
- [Gamehancement v. Figma](https://ipverse.greyb.com/litigations/gamehancement-llc-v-figma-inc--1-25-cv-01277), [SynchroFi v. Figma](https://dockets.justia.com/docket/delaware/dedce/1:2026cv00782/93700)
- [Figma Brand Usage Guidelines](https://www.figma.com/using-the-figma-brand/)
- [Lowey Dannenberg: Figma IPO](https://lowey.com/cases/230109/), [Findell](https://www.streetinsider.com/General+News/Activist+Findell+seeks+changes+at+%E2%80%99Adobe+slayer%E2%80%99+Figma/26562428.html)
