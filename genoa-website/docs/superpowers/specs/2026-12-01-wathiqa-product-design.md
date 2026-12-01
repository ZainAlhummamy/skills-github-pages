# Wathiqa (وثيقة) on the Genoa Systems website — design

Date: 1 Dec 2026. Status: draft for the owner's approval; reviewed by a builder check, whose questions the owner answered (O8 to O10).

## 1. Intent

The owner's team built **Wathiqa (وثيقة)**, an Arabic electronic archive for Windows. The owner wants it on this site as
a third product beside Genoa and Genoa Gov, treated for **SEO and GEO** like them: people who search Google, or ask
ChatGPT and similar assistants, for an Arabic archiving system in Iraq should land on its pages and get quotable,
correct answers about it, then ask for the free trial or a demo.

## 2. What the owner decided (1 Dec 2026)

| # | Decision |
|---|---|
| O1 | Wathiqa is a full product section like Genoa: overview page, one page per feature, an FAQ page, in Arabic and English (approach A below). |
| O2 | Audience: Iraqi **government departments and companies**, both. |
| O3 | Wathiqa is a product of **Genoa Systems only**. It is not Academic Accountant's product: no office by-line, logo, "من نتاج المحاسب الأكاديمي", or `creator: Academic Accountant` on its pages or nodes. |
| O4 | The company introduction stays word for word: «Genoa Systems شركة عراقية لبرمجيات المحاسبة» / "Genoa Systems is an Iraqi accounting-software company" (`companyIntro`). |
| O5 | Wathiqa is **available now**: the pages say so and invite trial and demo requests. |
| O6 | **Fingerprint login is left out** for now. Face login (Windows Hello) is left out too: the video calls it «بصمة وجهك», and it is not yet checked on Windows (designer's call, open to the owner). |
| O7 | Screenshots may be taken from the owner's promo video (`wathiqa-promo-1080p.mp4`, 46 s, 1080p). The video and its data are the owner's own demo. The owner will also send screenshots of the screens the video does not show (§6.4). |
| O8 | In the version sold now, **every user logs in with a password**. (The repository as of 25 Nov 2026 allows passwords for system administrators only; the version sold is newer.) The site never mentions fingerprints, and no fingerprint reader is listed among the requirements. |
| O9 | Internal mail, referrals and the organisational structure are **included in every Network licence**: not add-ons. |
| O10 | **Both editions** (Standalone and Network) are ready to sell now. |

## 3. Goals, non-goals, anti-goals

**Goals**
- Wathiqa pages rank and get quoted for Arabic archiving searches by Iraqi departments and companies, for example
  «نظام أرشفة إلكترونية»، «برنامج أرشفة الكتب الرسمية»، «نظام الصادر والوارد»، «أرشفة إلكترونية للدوائر الحكومية»،
  «برنامج أرشفة للشركات»، «OCR عربي» and their English counterparts.
- Every Wathiqa page answers its question in its first paragraph, in a sentence an assistant can quote alone.
- The site's structured data, `llms.txt` and `llms-full.txt` describe Wathiqa as correctly as they describe Genoa.
- A visitor can ask for the 30-day free trial or a demo from every Wathiqa page.

**Non-goals**
- No download button, self-service trial or online purchase. Trials are issued by hand (see F7).
- No guide article on electronic archiving in this round (a later candidate: "ما هي الأرشفة الإلكترونية").
- No change to the home page's accounting focus: its title, H1, hero screenshots and comparison table stay about Genoa
  and Genoa Gov.
- No embedding of the promo video in this round (it shows fingerprint and face login; see §9).

**Anti-goals** (would make this a failure even if the pages build)
- Anything that implies customers, installations, a pilot, results or numbers of users.
- Fingerprint or face (Windows Hello) login anywhere: copy, screenshots, FAQ, JSON-LD, requirements.
- Licence modules presented as add-ons or extras (O9).
- Any wording that Wathiqa is Academic Accountant's product, or that changes the company introduction.
- OCR accuracy figures, performance figures (for example "under one second"), prices, or third-party product names
  (Tesseract, NAPS2, SQL Server editions in marketing copy; see F8 for the one exception).
- Weakening Genoa's existing rankings: no renamed URLs, no changed titles or H1s on existing pages beyond the sentences
  in §6.3.

## 4. Constraints

- **Facts only** (`CONTENT-GUIDE.md` §1): state only what §5 lists. Anything inferred goes into `CLAIMS-TO-VERIFY.md`
  under a new "Wathiqa" heading.
- **Writing rules** in `src/content/types.ts` apply: no client names, customer numbers, testimonials, prices,
  certifications or claims of official approval; plain text; no superlatives such as «أفضل».
- **Arabic first.** Arabic copy is written first; English says the same thing.
- **Phone numbers** in Arabic text are one unbroken run of digits (`mainPhone`, `src/config/site.ts`).
- `npm run build` (Astro build plus `scripts/check-site.mjs`) and `npx astro check` must pass with no new warnings;
  `npm run dates` is run once the copy is final.
- Templates and content stay typed (`src/content/types.ts`); no copy in `.astro` files beyond what already lives there.

## 5. Facts we may state about Wathiqa

Sources: the `ZainAlhummamy/WathiqaArchive` repository (README, `docs/admin-guide.md`, `docs/install-guide.md`,
`docs/training-checklist.md`, `src/Archive.Core/Text/ArabicNormalizer.cs`, the license server), the promo video, and
the owner (§2).

| # | Fact | Source |
|---|---|---|
| F1 | Name: «وثيقة» / Wathiqa. Tagline: «الأرشيف الإلكتروني العربي» / "The Arabic electronic archive". In the app: «نظام الأرشفة الإلكترونية». | video, app header |
| F2 | A Windows desktop archive for Arabic paper, installed and run on the organisation's own computers. Internet is needed only to activate the licence and renew it; it then works offline. | README, install guide, video |
| F3 | Two editions of one program: **Standalone** («نسخة الحاسوب الواحد», one PC) and **Network** («نسخة الشبكة»: one server serves every device in the organisation over its local network). For an archive expected to pass about 600,000 pages, the Network edition is recommended. | README, install guide, video |
| F4 | Letter registration («تسجيل كتاب»): incoming, outgoing or internal letters; the first page is the letter, more pages and any attachments (Word, Excel, PDF, images…) belong to it; title/subject, sender or recipient, letter number and date, details; incoming/outgoing register number and date typed from the paper register; a duplicate warning for the same number and date; classification, unit, keywords; drafts saved automatically. | training checklist, video |
| F5 | Scanning from a scanner with an automatic document feeder, or importing PDF/JPG/PNG/TIFF/BMP files. Pages can be rotated, cropped, deleted, re-scanned. The program reads the Arabic text of each page (OCR) and keeps it as a searchable PDF/A; the user can select any line in the page image and send it to a field with one click. | README, training checklist, video |
| F6 | Search: suggestions while typing; search inside the text of every page, by letter number and by register number; Arabic-aware matching that ignores hamza forms on alef, ة/ه, ى/ي, diacritics and tatweel, and treats Arabic-Indic digits like 0–9; matches highlighted; open, print, export as PDF. | `ArabicNormalizer.cs`, training checklist, video |
| F7 | Free trial: 30 days, Standalone, one PC, up to 500 pages. Issued by Genoa Systems to each requester (licence server `issueTrial`); not self-service. | video, license server |
| F8 | Requirements: Windows 10 (1809 or later) or Windows 11, 64-bit; the Network server on Windows Server 2019, 2022 or 2025 with Desktop Experience, or a Windows 10/11 PC; a scanner with an automatic document feeder and a TWAIN or WIA driver. (System requirements are the one place a product name, Windows, may appear.) | install guide |
| F9 | Network edition, included in every Network licence (O9): organisational structure (directorates, sections, units, as a tree; importable from Excel) and internal mail with referrals («الإحالة»): to a unit or a user, copies, required action, margin note, due date, priority; inbox, sent and overdue; the document's full referral path; notifications. | admin guide |
| F10 | Roles: system administrator, archive manager, scanning operator, employee, viewer, each with set permissions; each unit sees only its own documents (or its sub-units, or all, as configured); confidential documents are visible only to whoever registered them and those on their referrals. Disabling a user ends their sessions and keeps their name in the record. | admin guide |
| F11 | An audit log keeps every action and cannot be edited; editing a saved document's details is recorded with the fields changed; a document is locked while one person edits it. | admin guide, video |
| F13 | Users log in with a password (O8). Stated only where a page or FAQ needs to say how staff sign in. | owner |
| F12 | Automatic backup every night, last 14 kept, manual backup any time, a warning after 24 hours without a successful backup, restore by the system administrator with every file's integrity checked. | admin guide, video |

**Left out on purpose:** fingerprint and Windows Hello login (O6), licence module names (the Network features are
simply part of the Network edition, O9), OCR models and accuracy,
performance measurements, SQL Server editions and limits, ports, obfuscation, the licence server, anything from
`docs/phase-*` reports.

## 6. The build

### 6.1 Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A (chosen by the owner)** | Full section like Genoa: overview, feature pages, FAQ, in both languages, wired into menu, footer, home, about, JSON-LD, `llms.txt`. | Most work; strongest for search, because each page targets its own query and assistants quote specific pages. Reuses the existing templates. |
| B | One long landing page per language. | Fast, but one page competes for every query and is weaker for each. |
| C | A separate Wathiqa website. | Keeps it away from the "accounting" framing, but starts from zero authority and doubles the upkeep; the owner asked for it on this site. |

### 6.2 Pages (16 new, 8 per language)

| Path (`/ar/…` and `/en/…`) | Page | Main Arabic query it targets |
|---|---|---|
| `wathiqa/` | Overview: what Wathiqa is, who it is for, the two editions, the free trial | نظام أرشفة إلكترونية عربي |
| `wathiqa/incoming-outgoing/` | Registering incoming, outgoing and internal letters (F4) | نظام الصادر والوارد |
| `wathiqa/arabic-ocr/` | Scanning and reading Arabic text (F5) | قراءة النص العربي من الصور OCR |
| `wathiqa/search/` | Searching the archive (F6) | البحث في الأرشيف الإلكتروني |
| `wathiqa/referrals/` | Referrals and internal mail, Network edition (F9) | نظام الإحالات والبريد الداخلي |
| `wathiqa/permissions/` | Permissions and confidential documents (F10) | صلاحيات الأرشيف والوثائق السرية |
| `wathiqa/backup-audit/` | Audit log and backups (F11, F12) | النسخ الاحتياطي للأرشيف |
| `wathiqa/faq/` | FAQ: editions, trial, requirements, offline use, scanners, moving paper archives, Arabic search | أسئلة عن نظام وثيقة |

Slugs are English, as everywhere on the site. Each feature page follows `FeaturePage` (answer, 3–5 key facts, 3–5
sections, screenshot, 2–3 FAQs). The referrals page and its card say "Network edition" visibly.

### 6.3 Changes to existing parts

- **Content model.** `ProductId` gains `'wathiqa'`. The code distinguishes *all products* (menu, footer, sitemap,
  feature routes, `llms-full.txt`) from the *two accounting products* (home product cards, comparison table, Academic
  Accountant by-line, `aaRelationship`, `creator`). The `optional` flag keeps its meaning (off by default per
  organisation); "Network edition only" is a separate, explicit flag.
- **Templates** (`[product]/index.astro`, `[feature].astro`, `faq.astro`): replace the two-product ternaries (hero
  screenshots, eyebrow label, cross-sell, `otherId`) with per-product data. Wathiqa pages: no `AaByline`, no
  `mentions: academicAccountant`; hero buttons "Request a free 30-day trial" (WhatsApp with a Wathiqa message) and "Book
  a demo" (contact page).
- **Header:** a Wathiqa link in the same two-line style («وثيقة» over «للأرشفة» / "Wathiqa" over "for archiving"). The
  existing script already collapses the menu when the row does not fit.
- **Footer:** a Wathiqa column like the two products'.
- **Home:** the answer lead names Wathiqa; a Wathiqa section after the two product cards, with its feature links and a
  trial button. Title, H1, hero and comparison table unchanged.
- **About:** the product list includes Wathiqa.
- **Contact:** the form's product choice gains Wathiqa; the contact copy mentions the trial.
- **Sentences saying "two products":** where they describe what Genoa Systems offers (Organization description, home,
  about, `llms.txt`), add Wathiqa after the intro sentence, e.g. «…تقدّم برنامجين محاسبيين منفصلين، Genoa وGenoa Gov،
  ونظام «وثيقة» للأرشفة الإلكترونية للدوائر الحكومية والشركات.» Sentences about Academic Accountant's products stay
  about Genoa and Genoa Gov only.
- **JSON-LD:** a `SoftwareApplication` node `#software-wathiqa`: `name` "Wathiqa", `alternateName` Arabic forms
  («وثيقة»، «نظام وثيقة للأرشفة الإلكترونية»), `applicationCategory` BusinessApplication, a document-management
  sub-category, `operatingSystem` "Windows 10, Windows 11" (F8), `featureList`, `audience` departments and companies in
  Iraq, `publisher` and `creator` the Organization. No `offers`. Organization `knowsAbout` gains electronic archiving.
- **`llms.txt`:** a Wathiqa section after Genoa Gov with its facts and pages; `llms-full.txt` follows from the catalog.
- **Share images:** `og-wathiqa-ar.png` and `og-wathiqa-en.png` in the existing generator, with a Wathiqa mark drawn to
  match the app's icon (blue rounded square with a document).
- **Docs:** `CONTENT-GUIDE.md` (Wathiqa facts and rules), `CLAIMS-TO-VERIFY.md` (inferred sentences),
  `OWNER-TODO.md` (screenshots still needed, fingerprint later, video cut).

### 6.4 Screenshots

The promo video is in this session's uploads (not in either repository, and never committed: 13 MB). Frames are
extracted with `ffmpeg` into the scratchpad, cropped to the app window at full resolution and imported with
`npm run screenshots`:

| Key | Video moment |
|---|---|
| `wathiqa-overview`, `wathiqa-incoming-outgoing` | letter registration screen (~0:07) |
| `wathiqa-arabic-ocr` | "تحديد نص": line selected in the page image (~0:15) |
| `wathiqa-search` | results with highlighted text (~0:22) |

Frames showing the login screen, the Windows Hello toast or a cursor over text are not used.

The owner was asked for screenshots, with demo data and at full screen, of: the home screen (no Windows Hello
notice), internal mail with an open referral showing its path, the filled referral dialog, Administration → Users
(not the fingerprint enrolment), the organisational structure, backups, and the audit log. Those become
`wathiqa-overview` (home screen, replacing the video frame), `wathiqa-referrals`, `wathiqa-permissions` and
`wathiqa-backup-audit`, and extra gallery shots where useful. Until they arrive, those slots show labelled
placeholders and `OWNER-TODO.md` lists them; the build does not wait for them.

## 7. Done when

- 16 new pages build; every check in `scripts/check-site.mjs` passes, including unique titles and descriptions,
  hreflang twins, sitemap, valid JSON-LD with one URL per `@id` per language.
- No page states anything outside §5; `CLAIMS-TO-VERIFY.md` lists every inference.
- The header, home section and Wathiqa pages work at 320 px, 390 px and 1280 px with no horizontal scroll.
- `llms.txt` has the Wathiqa section; the Organization node mentions Wathiqa; Genoa and Genoa Gov pages keep their
  titles, H1s and URLs.

## 8. Left to the builder

Exact copy within §5 and §4; the order of sections; FAQ questions (phrased the way people search); the WhatsApp
trial message; the Wathiqa mark's drawing; accent colour for Wathiqa pages, chosen from the existing tokens or the
app's blue; how the per-product data is shaped in TypeScript; which home section layout fits best.

## 9. Later

Cut the promo video without the fingerprint and face part and add it to the overview with `VideoObject` data; a guide
on electronic archiving; fingerprint and face login once the owner confirms them.

## 10. Designer's calls (for the owner to check)

- Face login (Windows Hello) is left out with fingerprint login (O6).
- The home page keeps its accounting title, H1, hero and comparison table; Wathiqa gets its own home section.
- No download button: the trial is requested on WhatsApp or through the contact form, and Genoa Systems sends the
  program and a trial key (F7).
- The promo video is not embedded yet, because it shows fingerprint and face login (§9).
- The six feature pages and their slugs in §6.2; system requirements name Windows only.
- `operatingSystem: Windows 10, Windows 11` on the SoftwareApplication node; no `offers`.
