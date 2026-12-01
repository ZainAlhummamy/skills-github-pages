# Wathiqa product section — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Wathiqa (وثيقة), Genoa Systems' Arabic electronic archive, to the site as a third product: 16 new pages
(overview, six features, FAQ, in Arabic and English) wired into the menu, footer, home, about, contact, JSON-LD and
`llms.txt`.

**Architecture:** The product templates (`src/pages/[lang]/[product]/…`) already render any `Product`. Task 2 moves the
two-product ternaries out of templates and `seo.ts` into per-product data, proven by a byte-identical build of every
existing page. Task 3 adds `src/content/wathiqa.ts`; Tasks 4 and 5 wire it in and add its images. Every content rule
of the spec becomes a check in `scripts/check-site.mjs`, written before the code it guards.

**Tech Stack:** Astro 7 static site, TypeScript content modules, `scripts/check-site.mjs` (post-build checks; the
project's test suite), Playwright (pre-installed, for layout checks), `ffmpeg`, `sharp`.

**Spec:** `genoa-website/docs/superpowers/specs/2026-12-01-wathiqa-product-design.md` (facts F1–F13, owner decisions
O1–O10, anti-goals §3). Read it before any task.

All paths below are relative to `genoa-website/`. "Build" means `npm run build` (Astro build, then check-site).

## Global Constraints

- State only facts F1–F13; every inference goes into `CLAIMS-TO-VERIFY.md` under a "Wathiqa" heading.
- Never on any page, JSON-LD or `llms*.txt`: «بصمة», "fingerprint", "Windows Hello", face login (O6, O8).
- Wathiqa is Genoa Systems' product only: no Academic Accountant by-line, mention, `mentions`, or `creator` on Wathiqa pages or its node (O3).
- `companyIntro` in `src/config/site.ts` is not edited (O4).
- Network features are part of every Network licence, never "add-on" or "optional" (O9); both editions are available now (O10).
- No customers, pilots, results, prices, OCR accuracy or performance figures, superlatives («أفضل»), or third-party product names except Windows in requirements.
- Arabic text calls the product «وثيقة», never Latin "Wathiqa"; numbers are Western digits with no spaces inside a number (`mainPhone` rule).
- Existing Genoa and Genoa Gov pages keep their URLs, titles and H1s.
- The promo video is never committed; frames go to the session scratchpad.
- Build passes with no new warnings; `npx astro check` reports 0 errors.

## Review Focus

1. Header with a sixth link at 1024–1440 px: must collapse into the menu or fit on one row, never overflow (Task 4, layout test).
2. Latin words and numbers inside Arabic sentences (PDF/A, 30, 500, 600,000) reordering in RTL: Arabic copy uses «وثيقة», unspaced digits (Task 3, guard on `/ar/wathiqa/` text).
3. Phone width 320 px: new home section and Wathiqa pages without horizontal scroll (Task 6, layout test).
4. Demo form with Wathiqa chosen: the WhatsApp message names «وثيقة» (Task 4, form test).
5. The referrals feature's Network label must appear wherever the feature is listed: overview cards, home section, `llms-full.txt` (Task 3, guard).

---

### Task 1: Baseline

**Files:** none changed.

- [ ] **Step 1: Install and build the current branch**

Run: `npm ci && npm run build`
Expected: ends with `All SEO checks passed.`

- [ ] **Step 2: Save the baseline output**

Run: `rm -rf $SCRATCH/dist-baseline && cp -r dist $SCRATCH/dist-baseline` (`$SCRATCH` = the session scratchpad).
Expected: `$SCRATCH/dist-baseline/ar/companies/index.html` exists.

### Task 2: Per-product data instead of two-product ternaries (no visible change)

**Files:**
- Modify: `src/content/types.ts` (`Product`, `Feature`)
- Modify: `src/content/companies.ts`, `src/content/government.ts` (fill the new fields with today's values)
- Modify: `src/content/index.ts` (add `accountingProducts`)
- Modify: `src/lib/seo.ts` (`ids.product`, `softwareNode`)
- Modify: `src/lib/routes.ts` (`productPath` takes `ProductId`)
- Modify: `src/pages/[lang]/[product]/index.astro`, `faq.astro` (`getStaticPaths` from `productList`), `src/pages/[lang]/index.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/pages/placeholders/[name].svg.ts`

**Interfaces — Produces:**
```ts
// types.ts, added to Product
family: 'accounting' | 'archive';          // 'accounting': Genoa, Genoa Gov (Academic Accountant's products)
label: L;                                  // eyebrow, card tag, footer heading: today's t('companies'|'government')
nav: L<{ name: string; sub: string }>;     // header link: today's 'Genoa' / t('navCompaniesSub') etc.
heroShots: { front: string; back: string };
crossSell: { to: ProductId; heading: L };  // today's crossSell text and otherId
accent: string;                            // placeholder SVG accent: '#1746a2' / '#0b6e63'
schema: { idSlug: string; alternateName: L<string[]>; subCategory: L; audience: L; operatingSystem?: string };
// types.ts, added to Feature
network?: boolean;                         // Network edition feature (badge + note)
// index.ts
export const accountingProducts: Product[]; // productList.filter((p) => p.family === 'accounting')
```
`ids.product(p)` returns `${site.url}/#software-${products[p].schema.idSlug}` (`genoa`, `genoa-gov`).
`softwareNode` reads `schema.*`; `creator` is `{ '@id': ids.academicAccountant }` when `family === 'accounting'`, else
`{ '@id': ids.org }`; `operatingSystem` is set only when present. The overview template shows `AaByline` and passes
`mentions: [ids.academicAccountant]` only for `family === 'accounting'`. The home page's cards, comparison and
"screens" buttons use `accountingProducts`; header, footer, about, feature routes and placeholders use `productList`.

- [ ] **Step 1: Make the changes above, moving each literal from its template into the product data unchanged.**

- [ ] **Step 2: Type check**

Run: `npx astro check`
Expected: `0 errors`

- [ ] **Step 3: Prove nothing visible changed**

Run: `npx astro build && diff -r $SCRATCH/dist-baseline dist && echo IDENTICAL`
Expected: `IDENTICAL` (no file differs, none added or removed).

- [ ] **Step 4: Commit** — `Genoa website: product templates read per-product data, ready for a third product`

### Task 3: Wathiqa pages (16) with their guards

**Files:**
- Modify: `scripts/check-site.mjs` (new "Wathiqa" block; `/(companies|government|wathiqa)\//` in the SoftwareApplication rule)
- Create: `src/content/wathiqa.ts` (`export const wathiqa: Product`)
- Modify: `src/content/types.ts` (`ProductId` gains `'wathiqa'`), `src/content/index.ts` (register it, after Genoa Gov)
- Modify: `src/i18n/ui.ts` (`networkBadge`, `networkNote`, `wathiqaTrial`, `wathiqaTrialPrefill`)
- Modify: `src/pages/[lang]/[product]/index.astro`, `[feature].astro`, `src/components/FeatureCards.astro`, `src/lib/catalog.ts` (network badge/note; trial button when `family === 'archive'`)
- Modify: `src/styles/global.css` (`--wathiqa: #2a5bd7; --wathiqa-ink: #1c3f99; --wathiqa-soft: #e9f0fd`, `[data-product='wathiqa']` rules mirroring the government ones)
- Modify: `scripts/import-screenshots.mjs` (`SLOT` accepts `wathiqa-`)
- Modify: `CONTENT-GUIDE.md` (a "Wathiqa" section: F1–F13, O3, O6, O8–O10), `CLAIMS-TO-VERIFY.md` (a "Wathiqa" section listing every inferred sentence)

**Interfaces — Consumes:** Task 2's `Product` fields and `Feature.network`.
**Produces:** `products.wathiqa`; slugs `incoming-outgoing`, `arabic-ocr`, `search`, `referrals` (`network: true`),
`permissions`, `backup-audit`; `schema.idSlug: 'wathiqa'`; `ui.wathiqaTrial`, `ui.wathiqaTrialPrefill`.

- [ ] **Step 1: Write the guards in `check-site.mjs`** (errors, not warnings)

```js
// Wathiqa (docs/superpowers/specs/2026-12-01-wathiqa-product-design.md)
const WQ_SLUGS = ['', 'incoming-outgoing', 'arabic-ocr', 'search', 'referrals', 'permissions', 'backup-audit', 'faq'];
// wathiqa-pages: every /<lang>/wathiqa/<slug>/index.html exists
// no-biometrics: no HTML page and neither llms file matches /بصمة|fingerprint|windows hello/i
// wathiqa-not-aa: no /<lang>/wathiqa/ page has «المحاسب الأكاديمي» or "Academic Accountant" in <main>, or "#academic-accountant" in its JSON-LD
// wathiqa-node: the #software-wathiqa node has operatingSystem and creator["@id"] ending in "/#organization"
// wathiqa-arabic-name: no /ar/wathiqa/ page has the Latin word "Wathiqa" in <main>
// wathiqa-network-label: the referrals card on /<lang>/wathiqa/ and its llms-full.txt entry carry t('networkBadge')
```

- [ ] **Step 2: Run the guards to see them fail**

Run: `npm run build`
Expected: FAIL, with `wathiqa-pages` errors for all 16 paths; `no-biometrics` reports nothing.

- [ ] **Step 3: Write `src/content/wathiqa.ts`**

Follow `FeaturePage` / `ProductOverview` / `FaqPage` in `types.ts` and the voice of `government.ts`. Pages and the
facts each one uses:

| Slug | Arabic `title` targets | Facts |
|---|---|---|
| overview | نظام أرشفة إلكترونية عربي للدوائر والشركات | F1–F3, F7, F8; `whoFor` bullets for departments and companies |
| `incoming-outgoing` | نظام الصادر والوارد | F4 |
| `arabic-ocr` | قراءة النص العربي من الكتب الممسوحة (OCR) | F5 |
| `search` | البحث في الأرشيف الإلكتروني بالعربية | F6 |
| `referrals` | الإحالات والبريد الداخلي | F9, `network: true` |
| `permissions` | صلاحيات الأرشيف والوثائق السرية | F10, F13 (unit visibility is Network, said in the copy) |
| `backup-audit` | سجل التدقيق والنسخ الاحتياطي للأرشيف | F11, F12 |
| faq | الأسئلة الشائعة عن وثيقة | editions (F3), trial (F7), requirements (F8), offline (F2), scanners and file import (F5), moving a paper archive (F4, F5), Arabic search (F6), staff login (F13) |

Values pinned by the spec: `brand: 'Wathiqa'`; `productName` «وثيقة» / "Wathiqa"; `family: 'archive'`;
`label` «وثيقة للأرشفة الإلكترونية» / "Wathiqa electronic archive"; `nav` «وثيقة» over «للأرشفة» / "Wathiqa" over
"for archiving"; `schema.alternateName` ar `['وثيقة', 'نظام وثيقة للأرشفة الإلكترونية', 'برنامج وثيقة للأرشفة']`,
en `['Wathiqa electronic archive', 'Wathiqa archiving software']`; `schema.subCategory` «نظام أرشفة إلكترونية وإدارة
وثائق» / "Electronic archiving and document management"; `schema.audience` «الدوائر الحكومية والشركات في العراق» /
"Government departments and companies in Iraq"; `schema.operatingSystem: 'Windows 10, Windows 11'`;
`crossSell: { to: 'companies', … }` with a heading pointing to the accounting products;
`heroShots: { front: 'wathiqa-search', back: 'wathiqa-incoming-outgoing' }`; `accent: '#2a5bd7'`.
Screenshot alt texts follow the placeholder rule in `types.ts` until Task 5 imports real shots.

- [ ] **Step 4: Wire the trial button and network label**

On Wathiqa overview and feature heroes: `t('wathiqaTrial')` (primary, WhatsApp with `wathiqaTrialPrefill`) and
`t('bookDemo')` (contact). Feature cards, overview module list and `catalog.ts` lines show `t('networkBadge')` for
`network` features, and the feature page shows `t('networkNote')` like `optionalNote`.

- [ ] **Step 5: Run the guards to see them pass**

Run: `npx astro check && npm run build`
Expected: `0 errors`, then `All SEO checks passed.` with no new warning except the page-dates one (Task 6).

- [ ] **Step 6: Commit** — `Genoa website: Wathiqa pages (overview, six features, FAQ) in Arabic and English`

### Task 4: Wire Wathiqa into the rest of the site

**Files:**
- Modify: `scripts/check-site.mjs` (guards below)
- Modify: `src/content/pages.ts` (`HomeContent` gains `wathiqa: { heading; body; cta }`; home `answerParts.lead`, about copy, contact `answer`/`directBody` mention the trial; contact `fields.products` gains `{ value: 'wathiqa', label: 'وثيقة للأرشفة الإلكترونية' }` / `'Wathiqa electronic archive'`)
- Modify: `src/pages/[lang]/index.astro` (a Wathiqa section after the two product cards: heading, body, feature links with network badge, trial button)
- Modify: `src/lib/seo.ts` (Organization `description` adds Wathiqa after the intro sentence; `knowsAbout` adds «الأرشفة الإلكترونية» / "Electronic archiving")
- Modify: `src/pages/llms.txt.ts` (intro paragraph names Wathiqa; a `## Wathiqa — Arabic electronic archive for government departments and companies` section after Genoa Gov: facts F1–F13 as bullets, then its pages)
- Modify: `src/lib/catalog.ts` (home `text()` includes the Wathiqa section)

- [ ] **Step 1: Write the guards**

```js
// wathiqa-org: the Organization description on /ar/ and /en/ contains «وثيقة» / "Wathiqa" and still starts with companyIntro(lang)
// wathiqa-llms: llms.txt contains "\n## Wathiqa"
// wathiqa-nav: every page's <header> links to /<lang>/wathiqa/
// wathiqa-home: /<lang>/ <main> links to /<lang>/wathiqa/ and to all six feature pages
// wathiqa-contact: /<lang>/contact/ has <option value="wathiqa">
```

- [ ] **Step 2: Run them to see them fail** — `npm run build`, expected FAIL on all five.

- [ ] **Step 3: Make the changes listed under Files.** The sentence pattern for "what Genoa Systems offers", from the spec §6.3: «…تقدّم برنامجين محاسبيين منفصلين، Genoa وGenoa Gov، ونظام «وثيقة» للأرشفة الإلكترونية للدوائر الحكومية والشركات.» Sentences about Academic Accountant's products are not touched.

- [ ] **Step 4: Run them to see them pass** — `npm run build`, expected `All SEO checks passed.`

- [ ] **Step 5: Layout test for the header** (`$SCRATCH/header.cjs`, Playwright, `npx astro preview` on port 4321)

For `/ar/` and `/en/` at widths 1024, 1280, 1440: `document.querySelector('.header-inner').scrollWidth <= clientWidth`
and `document.documentElement.scrollWidth <= clientWidth`. Print one line per case.
Expected: every line `ok`.

- [ ] **Step 6: Form test** (`$SCRATCH/form.cjs`)

On `/ar/contact/`: stub `window.open` to record its URL, fill the required fields with test values, choose
`wathiqa`, submit. Expected: the recorded URL starts with `https://wa.me/9647714487455` and
`decodeURIComponent(url)` contains «وثيقة».

- [ ] **Step 7: Commit** — `Genoa website: Wathiqa in the menu, footer, home, about, contact, JSON-LD and llms.txt`

### Task 5: Screenshots from the video, Wathiqa mark and share images

**Files:**
- Create: `public/brand/wathiqa-mark.svg` (blue `#2a5bd7` rounded square, white document with three lines, like the app icon)
- Modify: `scripts/generate-og.mjs` (cards `og-wathiqa-ar`, `og-wathiqa-en`: kicker «وثيقة» / "Wathiqa", title from F1/F4/F5, sub from F2/F3; mark `wathiqa-mark.svg` instead of the Genoa logo for these two)
- Create: `public/og/og-wathiqa-ar.png`, `public/og/og-wathiqa-en.png` (generated)
- Create: `public/screenshots/wathiqa-*.webp` and sizes; Modify: `src/content/screenshots.json` (generated)
- Modify: `OWNER-TODO.md` (Wathiqa: the seven screenshots asked for in spec §6.4; fingerprint and face login later; video cut)

- [ ] **Step 1: Guard** — in `check-site.mjs`: `wathiqa-shots`: `screenshots.json` has `wathiqa-incoming-outgoing`, `wathiqa-arabic-ocr`, `wathiqa-search`, each with `alt.ar` and `alt.en`, and no two of the three share the same file size. Run `npm run build`, expected FAIL.

- [ ] **Step 2: Extract and crop** — with `ffmpeg` from the uploaded video into `$SCRATCH/wathiqa-shots/`: one still per key, cropped to the app window (no promo heading, no cursor over text, no login screen or Windows Hello notice), PNG, named after the key. Write `$SCRATCH/wathiqa-shots/wathiqa-manifest.json` with `descAr`/`descEn` (one sentence each, saying it is demo data). Look at each crop before importing.

- [ ] **Step 3: Import** — `npm run screenshots -- $SCRATCH/wathiqa-shots && npm run screenshot-sizes`. Expected: three `wathiqa-*` entries in `screenshots.json`.

- [ ] **Step 4: Share images** — `npm run og -- wathiqa`. Look at both PNGs (1200×630, text inside the frame, Arabic right-aligned).

- [ ] **Step 5: Build** — `npm run build`, expected `All SEO checks passed.`; the overview hero shows the two real screens.

- [ ] **Step 6: Commit** — `Genoa website: Wathiqa screenshots from the promo video and its share images`

### Task 6: Release checks

**Files:** Modify: `src/content/page-dates.json` (generated).

- [ ] **Step 1: Layout test at phone width** (`$SCRATCH/layout.cjs`) — at 320 and 390 px for `/ar/`, `/en/`, `/ar/wathiqa/`, `/ar/wathiqa/referrals/`, `/en/wathiqa/faq/`: `document.documentElement.scrollWidth <= clientWidth`. Expected: every line `ok`. Take 2× screenshots of `/ar/` (Wathiqa section) and `/ar/wathiqa/` at 390 px and 1280 px for the owner.

- [ ] **Step 2: Page dates** — `npm run dates && npm run build`. Expected: the 16 Wathiqa pages and the changed pages dated today; `All SEO checks passed.` with no warnings.

- [ ] **Step 3: Production build** — `SITE_URL=https://site.genoasystem.com CONTACT_EMAIL=sales@genoa.iq PRODUCTION=true npm run build`. Expected: `All SEO checks passed.`; then a plain `npm run build` again so `dist/` is the preview build.

- [ ] **Step 4: Read `dist/llms.txt` and `dist/ar/wathiqa/index.html`'s JSON-LD** and check them against spec §5 and §3 by eye.

- [ ] **Step 5: Commit and push** — `Genoa website: page dates for Wathiqa`; `git push -u origin zainalhummamy/loving-davinci-syl5m7`.
