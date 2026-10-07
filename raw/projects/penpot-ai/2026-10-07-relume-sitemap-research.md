# penpot-ai — дослідження: як працює sitemap у Relume (2026-10-07)

Звіт субагента (веб-дослідження й читання публічного фронтенд-коду Relume) на запит Богдана «ось тут
добавляємо окрему сутність як sitemap … це окремий кнвас де збираєтсья пама сайту і воно має працювати як
Relume ai … Ти створюєш окрему логіку сторінок і логіку самих секцій у цій сторінці. До слід детально, як
працює Relume, і нам потрібна така сама логіка.» Текст звіту — дослівно, англійською. Стан Relume — на
2026-10-07; файли, які агент завантажував для пошуку, видалено.

---

I researched this from Relume's docs and changelog, two community threads, and Relume's public front-end code (minified JS/CSS bundles, fetched 2026-10-07). The code gave the exact menus, placeholders, data schema and layout numbers. The docs and changelog are partly out of date; where they disagree with the code, I say so. I downloaded the docs and bundles into `/tmp/relume-research` to search them, and wrote no project files.

**Two products share this sitemap.**
- **Site Builder** (now the "Export" product, URL `/app/project/<id>`, bundle [B1]) is the classic tool the help docs describe. It is the one that matches your description: the "Project" bar, the page card "…" menu, the empty-page text.
- **Relume Publish** (beta since Aug 2026, URL `/app/site/<id>`, bundle [B2]) is a newer fork of the same sitemap code. Its differences are listed in §7.

## 1. Data model (Site Builder, from the client schema [B1])

- **Project**:
  - `name?` and `brief` (the main sitemap prompt). If no name is set, the AI generates one.
  - `locale` (default `en-US`).
  - `preferredNumPages`, one of {1, 4, 5, 10, 15, 20}, default 4.
  - `homeSpaceName?`. When empty, the first sitemap bar shows **"Project"** — that is your "Project bar".
  - `homePage: Page` (default name "Home").
  - `spaces: Space[]`: extra, alternative sitemaps.
  - `globalSections: Map<id, Section>`, `commentThreads`, style-guide concepts, logo, Webflow style.
- **Space** (an alternative sitemap): `name`, `description` (that sitemap's own prompt), `localeOverride?`, `preferredNumPages`, `subPages: Page[]`. Its first sub-page is treated as that sitemap's home. New ones are named `Sitemap N`, with one page "Home".
- **Page**:
  - `name`, `description` (this is the **page prompt**), `sections: SectionRef[]`, `subPages: Page[]` (recursive tree), `commentThreads`.
  - `pageType: "page" | "path"`. "path" is a **Page group**: a folder-like nav item with no sections.
  - There is **no slug, URL or notes field**.
  - I found **no depth limit** in the client. The AI itself only produces Home → page → child page (see §2).
- **SectionRef** is one of two things:
  - `{type:"inline", value: Section}`, or
  - `{type:"reference", id}`, which points to a **global section**. If the target is gone, it renders as "Missing global section" in red.
- **Section**:
  - `name`, `description` (together they are the "section prompt" [D2]).
  - `color?`, one of grey, brown, orange, yellow, green, blue, purple, pink, red. Colour is only for visual organisation [D1][C1].
  - `element.current?` = the component instance: `source.slug` (e.g. `section_header1`) plus text, icon and slot overrides.
  - AI metadata: `aiReason`, `textBlocksCount`, `currentShuffleIndex`, `isComponentOutOfSync`.
- **Navbar and Footer** are ordinary sections stored as **global sections**. The AI adds them to every generated page, Navbar first and Footer last.

## 2. AI generation flow

**What the user enters** (sitemap bar → right edit panel) [B1][D1][C4]:
- **Description** (required). Placeholder: "Describe the company in a sentence or two to generate a sitemap...". Maximum 5,000 characters. A "Try example" link cycles through three sample briefs (Cloudify, Rebank, Gretta).
- **Number of pages**: 1, 2-5, 5-10, 10-15, 15-20, 20+. These are stored as 1, 4, 5, 10, 15, 20.
- **Language**: a searchable list of 20+ languages. It sets the language of both the sitemap and the later wireframe copy [D1].
- Each extra sitemap has its own prompt. This replaced the old single "Company description" in Feb 2024 [C4].

**The button** reads "Generate sitemap" (in Wireframe view it reads "Generate wireframe"). Below it: "This will override all page sections and copy". If manual work already exists, a confirmation dialog appears: "This will override everything".

**What the generation code does** (named LLM prompts [B1]):
1. If the project has no name, prompt `brief-to-project-title-1` generates one. Then `family-style-2` picks style tags.
2. The global **Navbar** is added to the root page.
3. Prompt `brief-to-homepage-3` receives the brief, page count, locale and a CSV of approved section categories. It streams two parts:
   - (1) a comma-separated page list in which `Parent > Child` creates child pages. This is why AI output is at most Home → page → child.
   - (2) pipe rows `page|category id|section name|description` for the Home sections.
   - Rows whose category is not on the approved list are dropped. It retries up to 3 times.
4. The global **Footer** is added to the root page.
5. Every other page is generated in parallel (up to 12 at once) with `page-completion-3`. Its inputs are the brief, all page names, the Home sections as context, and each page as `Name (additional instructions: <page prompt>)`. Every page gets Navbar + content sections + Footer.
   - Pages that come back empty are retried twice.
   - While a page waits, it shows 3 pulsing placeholder bars, and a toast reads "Generating N of M pages…" with a stop button.
   - When done: "Boom! Sitemap complete" with confetti, then a thumbs up/down feedback prompt.
6. The whole run is a **single undo entry**.

**Docs vs current code:** the docs say Relume generates Home first and you then press "continue generating pages" [D1]. Relume support confirmed in June 2025 that this flow was removed and the whole sitemap now generates in one go [F1].

**Regenerating:**
- **Whole sitemap**: run the prompt panel again.
- **"Generate new sitemap"**: adds a sibling sitemap so you can compare versions. "Move to top" makes it the primary one [D1].
- **One page**: the page panel has Name (max 100) and Description, which is the page prompt (max 5,000). Placeholder: "Add a unique description to regenerate the page with a new layout and copy...". The button "Generate page" asks first: "This will override all page sections, copy and comments."
- **"Generate new page"**: adds a page and opens its panel.
- **Empty page**: an overlay offers "+ Section" and "✦ Generate content".
- **Single section**: there is no AI regenerate in the sitemap; sections are edited by hand. Per-section AI only exists in the wireframe step: Shuffle, Replace component, Generate copy, Ask AI.
- AI calls refuse placeholder-like input: "Page requires a title to generate", "Please write a short, descriptive section title". Names like "Page 3" or very short names count as invalid.

**Limits:**
- From the client paywall text: the Free plan allows 1 project and wireframes for 1 page; Starter allows 5 pages; Pro is unlimited [B1].
- Publish instead meters monthly AI usage, with 1x, 5x or 20x tiers [D8].

## 3. Manual editing on the canvas (Site Builder)

**Sitemap bar.** Shows a sitemap icon, the inline-editable name (placeholder "Untitled Sitemap") and a "…" button. Right-click opens the same menu:
- **Ask AI ▸** Edit sitemap prompt · Generate new sitemap · Generate new page
- Duplicate · Delete (with confirmation)
- Move to top · Move up · Move down

Duplicating the main sitemap creates "Copy of Project". A **"+"** centred on a thin horizontal line under the last sitemap adds a new one at the end. A sitemap switcher in the bottom-right lists all sitemaps (drag to reorder, scroll-wheel to cycle).

**Page card header.**
- Icon (home, page, or page-group), name edited inline (placeholder "Untitled page"; Enter commits), and a "…" button. Right-click opens the same menu.
- Menu items, in order:
  - **Ask AI ▸** (Generate page if the page is empty, otherwise Edit page prompt) · Edit sitemap prompt · Generate new sitemap · Generate new page
  - Duplicate ⌘D · Delete ⌫ · Copy ⌘C · Cut ⌘X · Paste ⌘V
  - Add page ⌘↵ · Add section
  - Save as template and Copy Page Screenshot (both behind feature flags)
  - Set as home page (disabled on Home: "This page is already the home page")
  - Change to page group (not offered on a sitemap's root page)
  - Find page in wireframe
- A page group's menu has only the edit items and "Change to page".

**What those actions do:**
- **Add page**: on a child page, inserts a sibling right after it; on the root, appends the last child. New pages are named `Page N+1`.
- **Duplicate**: copies the page **without its sub-pages**, as the next sibling.
- **Delete**: removes the page **and its sub-pages**, with a confirmation if it has comments. Deleting Home resets it to an empty "Home". If a sitemap ends up empty, the sitemap itself is removed.
- **Set as home page**: the promoted page's sections move into Home, and the old Home becomes the first child, named "Old Home".

**"+" buttons around pages.** On hover, "+" buttons appear 16px to the left and right of the page header; they insert a sibling before or after. Under a page with no children there is an 80px-tall zone whose "+" adds the first child. I found no "+" between sections inside the tree.

**Dragging pages.**
- Dropping on a card inserts before it (left half) or after it (right half), in that card's row.
- Dropping in the zone under a childless page makes the page its first child.
- You cannot drop a page into its own subtree. Home cannot be dragged.
- Option/Alt-drag makes a copy [C2].
- While dragging, a translucent placeholder the size of the card shows the target.

**Sections.**
- Card: the name (placeholder **"Section name"**) and, below it, the description (placeholder "Describe this section"). The description shows only once a name exists and the card is selected or already has text.
- Keys in the name field: Enter jumps to the description; Backspace on an empty name deletes the section.
- Keys in the description: Enter (without Shift) creates a new section below and focuses it; Shift+Enter is a new line.
- On hover, a small purple **"+"** sits at the bottom-centre edge of the card (green for global sections) and opens the Add panel. The panel lists section types with a short description and an illustration (Hero Header, Features List, CTA, FAQ…). Navbar and Footer are added there as global sections.
- On hover or selection, a purple frame appears (#6248ff, 1px on hover, 1.5px when selected) with the **drag handle** to its left: a small button with the vertical-drag icon, 12px from the card, vertically centred, grab cursor. For global sections both are green (#16B364).
- Section menu:
  - Ask AI ▸ (as for pages)
  - Duplicate · Delete · Copy · Cut · Paste
  - Add section above · Add section below ⌘↵
  - Create global section / Unlink instance
  - Change color ▸ (Default, Grey … Red)
  - Find component
- Dragging sections: the drop position is above or below a card, decided by the card's vertical midpoint. Sections can move between pages. Option-drag copies.
- Keys on a selected section: ↑/↓ move it, ⌘↵ adds one below.

**Not found in the code:** multi-select, collapsing/expanding pages, and any "swap" action in the sitemap (component swapping exists only in wireframes).

**Keyboard shortcuts dialog** [B1]: ⌘C/X/V/D, ⌫, ⌘Z / ⇧⌘Z, Enter = select child, \ = select parent, ⌘+ / ⌘− or Z+click / ⌥Z+click to zoom, ⌘1 = zoom to fit, ⌘0 = 100%, ⌥S / ⌥W switch Sitemap/Wireframe view, ⌥8 edit panel, ⌥A add panel, ⌥C comments, C = comment, Esc/V = leave comment mode.

**Pan and zoom** follow Figma: hold Space and drag to pan, ⌘+scroll or pinch to zoom, Shift+scroll to scroll sideways, plus an "Invert zoom direction" preference [D4][C2].

**Comments and sharing.** Anyone with the link can comment on the sitemap without a paid account. Comments are pinned to a page or section and are deleted when it is [D2][C3]. Share levels: No access / Can view / Can comment [C3].

## 4. Tree layout (exact CSS [B1])

- **Page card**: 250px wide, radius 8px; header and section list stacked with an 8px gap.
- **Header**: minimum height 36px, padding 2px 2px 2px 12px, background #e4e2df (hover #d8d5d1, selected #e0daff), with the name in a column and the menu button in a second column.
- **Page group header**: transparent with a 1px black border, and no section list.
- **Section list**: white with radius 8px and 4px vertical padding. An empty list is at least 88px tall.
- **Section card**: margin 4px 8px, padding 10px 8px, radius 6px. Border is 1px in its colour and the fill is that colour mixed 15% into white. Uncoloured sections get a #161616 border. Hover or selection turns the border #6248ff.
- **Children** sit in one horizontal flex row under their parent; the tree applies the same rule at every depth. Each card has an insert zone of at least 32px on each side, so siblings end up at least about 64px apart.
- **Connectors**:
  - A 1px × 32px line goes down from the parent.
  - Each child has a 32px-tall connector above it: a horizontal line along the top and a vertical drop to the card.
  - The first child's corner is rounded 16px top-left; the last child's is rounded top-right (each piece 33px wide, inset 16px). The line is hidden beyond the first and last child, and a single child gets a straight line.
- **Sitemaps**: each tree starts 80px under its bar and is centred. The bar is 40px tall, radius 8px, and extends 24px beyond the tree on both sides.
- **Size**: the canvas is at least the viewport width and simply grows wider with more pages. There is no wrapping and no collapsing.
- **Empty page text**: "Click the sitemap bar above to generate a full sitemap with AI" appears only on an empty **root** page. Hovering it shows the "+ Section" / "Generate content" overlay.

## 5. After the sitemap (context only)

- Each sitemap section is linked to exactly one wireframe section; deleting either deletes the other [D2].
- The name and description are what the AI uses to pick a component. The component itself lives in `element.source.slug`. In sitemap-only mode no component is assigned yet; it is added in Wireframe view. A separate prompt maps each section to an approved category and then to a component [B1].
- Wireframing 2.0 and Copywriting 1.5 (powered by Claude) shipped in September 2025 [C9].
- After that come the Style Guide and Design views, then export:
  - Figma plugin, Webflow app (global sections become Webflow components [D6]), React/HTML.
  - Plain sitemap exports: TXT ("Page: **X**", " - Section: description", "Sub-pages: …"), CSV (Page | Section | Section Description), and Excel with pricing per section, per global, and for Navbar/Footer [D5].
  - Page groups are flattened out of the TXT/CSV exports.

## 6. Version history, templates, import

- **Version history** shipped June 2025 [C7]; the client has a "Version History" panel [B1].
- **Saved components and page templates** (cross-project) shipped August 2025 [C8].
- **Import from URL**:
  - Crawls the site's sitemap.xml, up to 50 pages [D3][C5].
  - In the code, URL path segments become nested pages; folders without their own page become page groups; names come from the slug.
  - Each page prompt is set to the page title + meta description + "Note: the above information has been pulled from the page title and meta description."
  - After import, sections are generated for every page automatically.

## 7. Relume Publish differences [B2][D7][C10]

- **One tree only**: no alternative sitemaps (spaces).
- **Pages** gain `id`, `slug` (made from the name), `meta {title, description}`, `ai {purpose, priority}`, `isHome`, `collection {id}` (CMS template pages), and explicit `navbar` and `footer` slots. Navbar and Footer are pinned top and bottom with dashed separators and cannot have sections added above/below them. New pages are named "New Page".
- **Sections** keep `name`, colour (blue, pink, yellow, orange, red, green, purple) and `ai.purpose`. The card is a single 32px row that shows **only the name**. It shows a green icon for global sections and a purple CMS icon with a count for collection-bound ones.
- **Page menu**: Duplicate · Delete (disabled on Home: "Cannot delete home page") · Copy · Paste | Set as home page | Page settings.
- **Page group menu**: Duplicate · Delete | Add page | Turn into Page.
- **Section menu**: Duplicate · Delete · Copy · Cut · Paste | Add section above/below | Create global section / Unlink instance.
- **Empty page buttons**: "Section" and "Ask AI". Generation is driven by the Brief and an AI agent panel.
- **Layout**: page cards are 248px wide; connectors highlight when a page is selected.

## Not verified

- When the 50%-opacity "suggested" pages and sections appear (the code renders them, but I could not find the trigger).
- The exact canvas background colour (probably #f1f0ee).
- Server-side prompt text and the full list of approved section categories.
- Whether manual nesting has any server-side depth cap.
- That the 50-page import limit still applies (the doc is dated May 2024).
- The bundle URLs are hashed and change with every deploy.

Sources:
- [D1] https://www.relume.ai/resources/docs/building-a-sitemap-with-ai
- [D2] https://www.relume.ai/resources/docs/how-to-create-and-edit-wireframes-in-the-relume-site-builder
- [D3] https://www.relume.ai/resources/docs/import-an-existing-site-into-the-relume-site-builder
- [D4] https://www.relume.ai/resources/faqs/how-to-zoom-in-out-or-pan-around-canvas
- [D5] https://www.relume.ai/resources/docs/using-the-relume-site-builder-for-pricing-projects
- [D6] https://www.relume.ai/resources/docs/using-the-relume-site-builder-import-webflow-app
- [D7] https://www.relume.ai/resources/publish/doc/getting-started-with-relume-publish
- [D8] https://www.relume.ai/resources/publish/doc/managing-your-ai-usage-and-tiers
- [C1] https://www.relume.io/whats-new/july-component-day
- [C2] https://www.relume.io/whats-new/september-component-day
- [C3] https://www.relume.io/whats-new/december-component-day
- [C4] https://www.relume.io/whats-new/february-component-day
- [C5] https://www.relume.io/whats-new/may-2024-component-day
- https://www.relume.io/whats-new/august-2024-component-day (Page Groups)
- [C7] https://www.relume.io/whats-new/june-2025-release
- [C8] https://www.relume.io/whats-new/august-2025-release
- [C9] https://www.relume.io/whats-new/september-2025-release
- [C10] https://www.relume.io/whats-new/relume-publish-has-landed-in-beta
- [F1] https://community.relume.io/x/issues/rit39ijvvigk/generate-sitemap-for-new-projects-home-page-first
- https://community.relume.io/x/general/m978clpx7wd8/guidance-needed-for-recreating-dropdown-menu-struc (page groups as dropdown nav)
- [B1] https://www.relume.ai/app/js/main.5dbbe00c9729fbf13c44.js
- [B2] https://www.relume.ai/app/_editor/js/index.46ff4016.js and https://www.relume.ai/app/_editor/a/index.0d1c2d87.css
