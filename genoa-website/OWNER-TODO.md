# Owner TODO: facts only the owner can give

The site is correct without these; each one makes it stronger. Every item is also marked `TODO(owner)` in the code,
and `npm run build` lists the ones it can detect under "Owner TODO".

## In the repository

| # | What | Where it goes | What happens until then |
|---|---|---|---|
| 1 | **City** the company is based in (Arabic and English, e.g. بغداد / Baghdad) | `src/config/site.ts` → `city` | About page, footer and llms.txt say "an Iraqi accounting-software company" with no city; the Organization JSON-LD address names the country (IQ) only. |
| 2 | **Official profiles**: LinkedIn page, Facebook page, Google Business Profile (and any other official profile) | `src/config/site.ts` → `sameAs` | No `sameAs` in the Organization JSON-LD. These links are what best separate this Genoa Systems from the defunct US hardware maker of the same name. |
| 3 | **Answers to the six buyer questions**, for Genoa and for Genoa Gov, in Arabic and English (24 answers) | `src/content/companies.ts` and `src/content/government.ts`, last FAQ group ("التشغيل والدعم ونقل البيانات" / "Setup, support and moving your data"), `a: []` | The questions are hidden: a question without an answer is left out of the page, its FAQPage JSON-LD and llms-full.txt. Each one appears as soon as its answer is filled in. For Genoa Gov the last question reads «هل تُطبع المستندات والتقارير بالعربية؟» (vouchers, not invoices); change it back if you prefer. |
| 4 | **Deployment model**: cloud (web browser), installed, or both | `src/lib/seo.ts` → `softwareNode`, add `operatingSystem` | No `operatingSystem` on the SoftwareApplication nodes. Item 3's first two answers say the same thing in words. |
| 5 | **The software's own languages** (is Genoa / Genoa Gov available in English, or Arabic only?) | `src/lib/seo.ts` → `softwareNode`, add `inLanguage` | `inLanguage` stays on the page nodes only. On a SoftwareApplication it would state the software's language, which is not confirmed. |
| 6 | **Details of the two AI features** (AI assistant, invoice from image): which product(s), their names in the app, what the assistant can be asked, which invoices are read (purchase / sales, Arabic / English, handwriting), whether the user reviews a draft, where data is processed. Plus a **demo-data screenshot of each**. | `src/content/companies-ai.ts`; screenshots: `npm run screenshots -- <folder>`, keys `companies-ai-assistant` and `companies-invoice-from-image`, then `npm run screenshot-sizes` | Both pages state only that the features exist and what they are for, turn the open points into "ask in the demo" questions, and show a labelled placeholder screenshot. See `CLAIMS-TO-VERIFY.md`, "AI features". |
| 7 | **A real landed-cost screenshot** (demo data), or a decision on the landed-cost feature | `npm run screenshots -- <folder>`, key `companies-landed-cost`, then `npm run screenshot-sizes` | The landed-cost pages show a labelled placeholder. `CLAIMS-TO-VERIFY.md` notes the Genoa app's code has no landed-cost feature: settle that first. |

### Academic Accountant (المحاسب الأكاديمي) — added 16 Nov 2026

Each item is a `TODO(Zain)` in the code; `npm run build` lists the files that still have one.

| # | What | Where it goes | What happens until then |
|---|---|---|---|
| A1 | **Legal relationship to Genoa Systems** (same owner? parent / subsidiary?). Answered for the products (16 Nov 2026): Genoa and Genoa Gov are the office's product, built on its accounting and technology expertise, and it offers accounting, technology and AI services with them. | `src/content/academic-accountant.ts` (`aaRelationship`, `aaAlongside`); JSON-LD `parentOrganization` / `subOrganization` in `src/lib/seo.ts` (`academicAccountantNode`) only if confirmed | Pages say what was stated (the office's pages no longer say who develops the two products); nothing says same owner, parent or subsidiary. In the JSON-LD the two entities are joined only through the WebPage `about` / `mentions` (the home and product pages now mention the office). |
| A2 | **Are the office's Facebook / Instagram also official Genoa Systems profiles?** | If yes: also add them to `src/config/site.ts` → `sameAs` | They are the office's `sameAs` only. Genoa Systems' `sameAs` stays empty (a wrong `sameAs` would weaken the Genoa entity). |
| A3 | ✅ **Office logo** (16 Nov 2026): the photo logo, straightened, cropped and cleaned; its "odoo" wordmark replaced by "Genoa" (`src/assets/academic-accountant/logo.png`) | Optional: a vector original would be sharper; drop it in as `logo.png` / `.webp` and run `npm run og -- academic-accountant` | Done: in the office pages' hero, their JSON-LD `logo` and their share images. |
| A4 | ✅ **WhatsApp** (1 Dec 2026): 07714487455 is on WhatsApp, and is the site's main contact number for calls and WhatsApp (`mainPhone`, `src/config/site.ts`) | `aaOffice.whatsapp` in `src/content/academic-accountant.ts` | Done: the office's contact section links to it on WhatsApp. Whether 07827777420 / 07712594596 are on WhatsApp is not known. |
| A5 | **Training details**: course names, format, duration, schedule, fees | Then add `/<lang>/academic-accountant/training/` with `Course` JSON-LD per course (provider → the office; no `offers` without fees) | Training is one section on the hub, from the profile lines only. |
| A6 | **Third-party systems supported** (to name them, or not) | `aaServices` → `system-support` | "Technical support for the accounting systems a client already uses", no product names. |
| A7 | **English spelling of the building** ("Business Avenue") | `aaOffice.address.en` | Used as written. |

The office is in the header (16 Nov 2026: the two products show their name over a short "for whom" line so the row
still fits from 1024 px), on the home page (hero by-line and its own section), in the product heroes (by-line), and
in the footer, `/about/` and `/contact/`.

### Wathiqa (وثيقة) — added 1 Dec 2026

| # | What | Where it goes | What happens until then |
|---|---|---|---|
| W1 | **Screenshots with demo data**, at full screen: the home screen (no Windows Hello notice), internal mail with an open referral showing its path, the filled referral dialog, Administration → Users (not the fingerprint enrolment), the organisational structure, backups, the audit log | `npm run screenshots -- <folder>`, keys `wathiqa-overview` (home screen), `wathiqa-referrals`, `wathiqa-permissions`, `wathiqa-backup-audit` (plus any extra), then `npm run screenshot-sizes` | Registration, Arabic OCR and search use stills from the promo video; the overview, referrals, permissions and audit/backup slots show labelled placeholders. |
| W2 | **Fingerprint and face (Windows Hello) login**: say when they are ready to be offered | Then remove the `no-biometrics` check in `scripts/check-site.mjs` and add them to `src/content/wathiqa.ts` | Never mentioned; every user logs in with a password. |
| W3 | **The promo video without the fingerprint and face part** (or permission to cut it) | The Wathiqa overview, with `VideoObject` JSON-LD | No video on the site. |
| W4 | Review the Wathiqa sentences in `CLAIMS-TO-VERIFY.md` ("Wathiqa") | `src/content/wathiqa.ts` | Used as written. |

## Outside the repository

| # | What | Where |
|---|---|---|
| 8 | **Always Use HTTPS** (plain `http://` currently answers 500) | Cloudflare dashboard → the `genoasystem.com` zone → SSL/TLS → Edge Certificates → Always Use HTTPS: On |
| 9 | **HSTS** | Same page → HTTP Strict Transport Security: enable, max-age 6 months or more. Leave *Include subdomains* and *Preload* off unless every `genoasystem.com` subdomain (the app too) is HTTPS-only. |
| 10 | **Search Console** | Add `https://site.genoasystem.com` and submit `https://site.genoasystem.com/sitemap.xml` |
| 11 | **Bing Webmaster Tools** | Import from Search Console, or add the site and submit the same sitemap (Bing also feeds ChatGPT search and Copilot) |
