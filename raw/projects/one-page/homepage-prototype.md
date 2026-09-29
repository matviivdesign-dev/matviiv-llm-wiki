# Onepage homepage — прототип

> Прототип до ТЗ на головну сторінку. Джерело: https://onepage-toik1-65u51.onlypage.site/
> Знято 2026-08-05. Повний перенос, verbatim — не редагувати.
> HTML-снапшот: `homepage-prototype.source.html`. ТЗ: `homepage-tz.md`.
> `<title>`: «Home page». Sitemap порожній — сторінка одна.
> На всій сторінці **немає жодного `<img>`, `<picture>`, `<video>`, `<svg>`, `<canvas>`
> і жодного `background-image`**. Візуали позначені або текстом-плейсхолдером,
> або порожніми слотами (`data-op-ctrl`).

---

## Токени кита, з якими прототип зібрано

```
--color-kit-white  #FFFFFF
--color-kit-light  #EEF2F5
--color-kit-dark   #111111
--color-kit-black  #000000
--color-kit-key1   #3A55E7   (синій)
--color-kit-key2   #0099FF   (синій)

--font-kit-header-font    'Akt'   weight 800, letter-spacing -0.4px, line-height 1.3
--font-kit-text-font      'Akt'   weight 400/600, letter-spacing 0, line-height 1.5
--font-kit-base-font      16
--font-kit-scale          40      (size-max 50, contrast 2)
--font-kit-button-font-weight  600
```

---

## Порядок секцій (data-p) і фони

| # | Секція (class) | Фон |
|---|---|---|
| 1 | menu | — |
| 2 | hero | — |
| 3 | overview | light |
| 4 | meaningful-ai | white |
| 5 | who-it-is-for | light |
| 6 | convenience | **dark** |
| 7 | examples | white |
| 8 | support-and-reviews | light |
| 9 | reasons-to-switch | **dark** |
| 10 | changelog | **dark** |
| 11 | final-cta | white |
| 12 | footer | — |

---

## 1 · menu

Логотип: `onepage` → `/`

**Product**
- `/ai-builder` — **Onepage Agent** — Generate elements, sections and pages inside your website project.
- `/mcp` — **MCP** — Let Claude, Cursor, Codex and other compatible agents work in Onepage.

**Solutions**
- `/agencies` — **Agencies** — Build and operate client websites at scale.
- `/business` — **Business** — Keep your company website moving in-house.

**Resources**
- `/templates` — Templates
- `/customers` — Customer stories
- `/blog` — Blog
- `/changelog` — Changelog

Праворуч: `/pricing` Pricing · `/login` Log in · `/signup` **Start free**

---

## 2 · hero

**H1:** Platform to build and grow websites with AI.

Built for businesses and agencies that want their website to outrun the competition

CTA: `/signup` **Start for free** · `/ai-builder` See how it works

Trusted by 19,000+ businesses and agencies across the globe

> Плейсхолдер візуалу (текстом, не картинкою):
> **Product visual — editor with a live website project**

---

## 3 · overview

**H2:** A modern way to run your websites

Purpose-built for businesses and agencies that keep working on their sites, with an AI agent inside every project. All within one platform.

### Core
Everything needed to build, publish and run a website.
- AI website builder
- Code and no-code templates
- Domains, EU and US hosting, security
- SEO, GEO, analytics and tracking
- Projects, editor seats and handoff
- GDPR, consent and data privacy
- 500+ integrations and webhooks

### Onepage Agent
An agent that works inside your live project.
- Vibe coding inside a live project
- Elements, sections and whole pages
- Settings panels on everything it builds
- Version history and rollback
- Outside AI agents over MCP

### Forms & Funnels
Capture, qualify and route the leads
- Forms and quizzes
- Multi-step funnels
- Conditional logic and personalisation
- Lead validation and verification
- Partial submissions saved and recovered
- CRM, routing and follow-up
- Funnel analytics and attribution

**Рейтинг:** 4.8 / 5 — Average rating based on more than 2,000 reviews
Платформи (3 слоти, `data-op-ctrl="platforms"`): G2 · Capterra · Google reviews

---

## 4 · meaningful-ai

**H2:** Fast and enjoyable scale our online-presence with AI

Build with AI and keep every piece of it in your hands.

Три перемикачі (`<button>`, `data-op-ctrl="aiItems"`, є `aiDuration` — автопрокрутка):

1. **Сombine AI with no-code** — Generate the parts that should stand out and build the rest the no-code way
2. **Create your own settings** — What the AI builds arrives with the settings you asked for, so nobody needs the code.
3. **Beautiful from the first minute** — Start from designs already written in code and let AI make them yours.

Слот візуалу: `data-op-ctrl="showMedia"` (порожній)

### Bring your own AI over MCP
Connect Claude, Cursor or Codex and it works inside your live project, on the AI subscription you already pay for.
- It builds pages, sets the SEO, wires up the forms and publishes
- Included on every plan, and spends no Onepage credits

`/mcp` **What MCP can do →**
Слот візуалу: `data-op-ctrl="mcpImage"` (порожній)

---

## 5 · who-it-is-for

**H2:** Built for agencies scaling a portfolio and businesses outrunning their niche

Grow a client portfolio or grow your own presence, on one account.

Дві картки (`data-op-ctrl="audienceCards"`):

**For agencies** — H3: Build at AI speed. Deliver professionally
Produce client sites fast, hand over an editor the client can use, and keep the whole roster in one account as it grows.
- Design a client signs off on
- A handover that ends the small change requests
- Cost per site that comes down as you scale

`/agencies` **Onepage for agencies →**

**For business** — H3: Outpublish the competition
Stand up the full site your market expects, answer more of their questions than anyone else in the category, and turn the visits into conversations.
- The whole site your market expects, in an afternoon
- Found in Google and in AI answers
- Every enquiry lands where you can act on it

`/business` **Onepage for business →**

---

## 6 · convenience  *(фон dark)*

**H2:** Convenience you and your team will love

Run one site or a hundred with the same ease.

Шість елементів (`data-op-ctrl="convItems"`), кожен з порожнім слотом під візуал.
Є навігація каруселі: дві `<button>` з `prevLabel` / `nextLabel`.

1. **Projects. Organized.** — Folders, search, recents and saved templates keep every website in its place, however many you run.
2. **Migration & Protection tools** — Lock a page behind a password while it is in review, and keep old URLs alive with redirects when you migrate.
3. **Collaboration and roles** — Invite teammates and clients per project, with separate permissions for the site, the CRM and the domain.
4. **GDPR / DGSVO Consent handled** — A cookie banner with four modes and a scanner that crawls your live site to fill the cookie list entry by entry.
5. **Hand a project over** — Transfer a finished website to a client account or to another account of your own, and it keeps running.
6. **Global sections and mega menus** — Build the header, the footer and a full mega menu once, then change them everywhere from one place.

---

## 7 · examples

Надзаголовок: Built with Onepage
**H2:** Built with Onepage

`/customers` **Read customer stories →** · `/templates` **Browse templates →**

> Секція порожня — окрім заголовка й двох лінків у ній немає жодного елемента.
> Слотів під приклади сайтів у розмітці немає.

---

## 8 · support-and-reviews  *(фон light)*

Надзаголовок: Support and reviews
**H2:** Rare livechat support in the AI era

Reach a real person in the chat and get an answer, usually within minutes.

Три пункти (`data-op-ctrl="supPoints"`), кожен з порожнім слотом:
1. **Get answers via Live chat** — The chat reaches someone who can open your project and look at the actual problem.
2. **They fix it and explain it** — Customers describe the team building the solution in for them and walking through how they got there.
3. **Multi-lingual support** — Answers come from the people who build the platform, in German or in English.

Слот візуалу: `data-op-ctrl="supImage"` (порожній)

Платформи (`supPlatforms`):

| Платформа | Оцінка | Відгуків |
|---|---|---|
| Capterra | 4.9 / 5 | 75 |
| G2 | 4.8 / 5 | 71 |
| Trustpilot | 4.7 / 5 | 199 |
| OMR Reviews | 4.8 / 5 | 15 |

**16 відгуків** (`data-op-ctrl="supQuotes"`, `<blockquote>` + `<figcaption>`):

1. What really makes it shine is the support. Quick, helpful, and actually human. You're not stuck in some chatbot loop. — **Rene Loskan**, Trustpilot
2. The team not only found a solution quickly, they built it in for me and explained how they got there. I could keep working immediately. — **Spiridon M.**, Founder, Capterra
3. When you know how complicated websites can be, the AI add-ons actually make you feel like you're living in the future. — **Maximilian J.**, Agency Owner, G2
4. I especially want to highlight the support, super reliable and extremely fast. Through the chat, you get immediate, competent help. Top service! — **Jon Erik B.**, AI-Automation Expert, G2
5. I had written an email with a question. And I thought, well, hopefully they'll reply tomorrow. And then, less than half an hour later, there was already a response. — **Halina F.**, Webdesignerin, G2
6. Onepage is hands down the most intuitive and powerful CMS I've worked with. It allows me to build fast, visually stunning websites without any unnecessary complexity. — **Benedikt S.**, Agency Owner, G2
7. Thanks to your impressive AI assistant, I achieved my short-term goal in record time. I have never experienced such a perfectly developed AI anywhere else before. — **Iris K.**, Inhaberin, G2
8. The chat was a real dialogue and showed that they had gotten to the bottom of my problem. Like a team, we worked on the solution and figured out where the error lay. — **Herbert B.**, Copywriter, G2
9. I am migrating all my sites over to OnePage. I get the same power, the same stunning design, and they've normalized a host of features that would take hours to get right. — **Dominic d.**, Marketer and Designer, G2
10. It really shows that OnePage cares about people, not just money. — **Mara Kehrbaum**, Trustpilot
11. We can now provide our customers a whole-in-one landing page and have no longer the need to use a different tool for the funnels. — **Dustin M.**, Founder, Capterra
12. The support not only responded super quickly but also explained to me in an understandable way what the problem was and how it would be fixed. — **Michael L.**, CEO, G2
13. Switching from WordPress to Onepage.io was a great decision because Onepage.io works so well and the initial setup was extremely easy. — **Hendrik B.**, G2
14. The platform allows us to quickly create high-performing landing pages and funnels for our clients, without complicated technical hurdles. — **Lukas P.**, Entrepreneur, G2
15. Onepage is lightning fast, extremely user-friendly, and allows you to achieve professional results in just a few minutes. — **Simon M.**, Chiropraktiker, G2
16. An easy to use service to build fast your landing pages or a small site. Lots of well-designed templates. And their blazing-fast support, extremely responsive. — **Roman Osidach**, Trustpilot

Кнопка: **Show all reviews** (`supHideLabel` / `supShowLabel`)

---

## 9 · reasons-to-switch  *(фон dark)*

**H2:** 3 reasons to switch to Onepage today

Start where it helps you most.

Три причини (`data-op-ctrl="whyReasonList"`), кожна з надзаголовком-аудиторією:

1. *For businesses* — **Outbuild your category** — Put up a site far bigger than the one you have, keep it easy to look after, and make it look like nothing else in your market.
2. *For agencies* — **Repeat your best work** — Your best result becomes the next client's build, AI works alongside your team, and costs grow slower than the business.
3. *For AI enthusiasts* — **Get your product its first customers** — Your build gets a working site with everything already set up around it, and the week goes into finding customers.

---

## 10 · changelog  *(фон dark)*

**H2:** Changelog

Чотири записи (`data-op-ctrl="clItems"`):

1. `/mcp` — **MCP for external agents** — Connect Claude, Cursor or Codex over OAuth and let it build and edit inside your project. — *July 2026*
2. `/ai-builder` — **Onepage Agent, generally available** — The agent generates elements, sections and whole pages, each one arriving with its own settings panel. — *2026*
3. **llms.txt support** — Every site serves llms.txt alongside sitemap.xml and robots.txt, generated from published content. — *2026*
4. **Funnel verification fields** — Funnels verify email addresses and phone numbers, and filter disposable addresses before they become leads. — *2026*

`/changelog` **View all →**

---

## 11 · final-cta

**H2:** Build it with AI. Run it on Onepage

CTA: `/signup` **Start for free** · `/demo` Talk to sales

Три пункти (`ctaPoints`):
- No card to start
- MCP included on every plan
- EU or US hosting, your choice

---

## 12 · footer

Логотип `onepage` → `/`
Таглайн: A modern way to run your websites.

**Product:** `/ai-builder` Onepage Agent · `/mcp` MCP · `/templates` Templates · `/pricing` Pricing
**Solutions:** `/agencies` Agencies · `/business` Business
**Get in touch:** `/contact` Contact · `/demo` Book a demo
**Resources:** `/blog` Blog · `/customers` Customer stories · `/changelog` Changelog
**Company:** `/about` About · `/press` Press & Brand · `/careers` Careers · `/affiliate` Affiliate
**Legal:** `/impressum` Impressum · `/privacy` Privacy · `/terms` Terms

© 2018 - 2026 Onepage GmbH. All rights reserved. Hosted in the EU and the US.

Внизу — великий вордмарк `onepage` (`data-op-ctrl="showWordmark"`).
