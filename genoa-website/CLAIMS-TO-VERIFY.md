# Claims to verify before launch

The site states as fact only what is in the brief (see `CONTENT-GUIDE.md` §1).
Every sentence below goes a little beyond that brief — usually a natural inference
such as "a credit sale shows up in the customer's ledger". **The product team should
confirm each one or delete it** (edit the location shown; every location applies to both
the Arabic and English versions, and the Arabic says the same thing).

Highest-priority items were marked ⚠️ — they describe processes or policies, not features.

## Settled by the owner, 11 Nov 2026

The five ⚠️ items put to the owner on 11 Nov 2026 were answered. One ⚠️ item is **still open**: landed cost (next section), found later while taking real screenshots.

- ✅ **IFRS wording** — reworded everywhere. Genoa uses the Unified Accounting System's chart of accounts and can prepare IFRS-based financial statements (approved wording in `CONTENT-GUIDE.md` §1); the site no longer says it follows the Unified Accounting System "in line with IFRS".
- ✅ **AI** — (superseded 13 Nov 2026: two AI features confirmed, see "AI features" below.) Earlier: reduced on the owner's instruction (SEO/GEO audit, 11 Nov 2026): one sentence on the about page only; removed from titles, meta descriptions, the home band and hero, the footer, the Organization JSON-LD and the share images, and the two AI FAQs ("Does Genoa / Genoa Gov use AI?") were removed. Still open: which AI capabilities exist and in which product, so they can be described concretely (see `OWNER-TODO.md`).
- ✅ **Backups** (`security.answer`, `security.sections[4]`) — confirmed: a written backup plan is agreed with each organisation at setup.
- ✅ **Demos** (`contact.nextSteps[1]`) — confirmed: demos use test data.
- ✅ **Privacy** (`contact.privacy`) — true while `FORM_ENDPOINT` is empty, as it is at launch. Reword it if a form service is ever set.

Still open before launch: ⚠️ **landed cost** (next section). The other items below without a ✅ are lower-risk inferences, to review after launch.

## Guide: the Unified Accounting System (added 13 Nov 2026)

`/ar/guides/unified-accounting-system/` and its English twin (`src/content/guides.ts`) explain the system itself, so
they state general accounting facts. They were written from published summaries (Iraqi university lecture notes and
the Federal Board of Supreme Audit's listing of its 2026 guide), **not from the text of the system**: the primary
documents could not be opened while writing. ⚠️ **An accountant should check every point before launch:**

- Issued by the Board of Supreme Audit (today the Federal Board of Supreme Audit), which also issues its updates.
- History: separate systems before it; a committee in the late 1970s; applied to public-sector units in the early
  1980s and extended to private-sector companies in the mid-1980s. (One source gives 1 Jan 1982 and 1 Jan 1986, another
  says "issued in 1985"; the page gives no exact date for that reason. Put the exact dates in if you have them.)
- Scope: public, mixed and private-sector companies; banks and insurance companies have a unified system of their
  own; state departments funded from the budget use the government accounting system.
- Chart of accounts: classes 1 assets, 2 liabilities, 3 uses, 4 resources; 5 to 9 cost centres (production,
  production services, marketing services, administrative services, capital operations); decimal coding; balance
  sheet accounts in 1 and 2, result accounts in 3 and 4.
- Final accounts: balance sheet (الميزانية العامة), current operations account (حساب العمليات الجارية), cash flow
  statement (كشف التدفق النقدي), described as "the main ones include".
- IFRS: the Board has updated the system in recent years and published a guide to applying it under IFRS for the
  first time; editions differ in some detailed account numbers.
- ✅ (owner, 13 Nov 2026) "Genoa applied this system and a chart of IFAC is included". Read as: Genoa applies the
  Unified Accounting System, and the chart in the software is its **IFRS**-aligned version (IFAC publishes no chart
  of accounts). ⚠️ Confirm that reading. The guide and the Genoa feature page now say so, and the guide lists branch
  codes copied from the app (`UAS` repo, `Services/UnifiedChart.cs`): 11, 12, 13 (131, 132, 134), 15, 21, 23 (232),
  26 (261, 262, 263). The report list (trial balance, balance sheet, income statement, cash flow statement, statement
  of changes in equity) is from the app's README and tests.
- Earlier note, now settled by the line above: two-digit and three-digit account codes were left out. The classic chart (13 inventory, 16 debtors,
  18 cash) does not match the codes in the Genoa app (131 inventory, 132 receivables, 134 cash, 23, 26), which
  suggests the app follows a newer edition. Say which edition Genoa uses and the page can list its accounts, which
  would make it much stronger for search.

## AI features (added 13 Nov 2026)

The owner confirmed two things, in these words: Genoa has "AI to help a user", and can "add an invoice directly from
image". The pages `companies.features[ai-assistant]` and `companies.features[invoice-from-image]`
(`src/content/companies-ai.ts`) were written from that alone. **Confirm or correct each point:**

- ⚠️ **Which product.** Both features are described as part of **Genoa (companies)** only. If they are (also) in
  Genoa Gov, say so and the pages will be added there.
- ⚠️ **Names.** The site calls them «المساعد الذكي» / "AI assistant" and «إضافة فاتورة من صورة» / "Invoice from
  image". Give the names used in the app if they differ.
- ⚠️ **"The software reads the image and adds the invoice from it"** (invoice-from-image `answer`, `sections[0]`,
  `sections[2]`, both FAQs). Confirm this is the flow, and whether the user sees a draft to review before it is saved.
  The pages *recommend* checking the invoice against the original; they do not claim a review step exists.
- **"Entering invoices by hand in sales and purchasing stays as it is"** (invoice-from-image `faqs[1]`): inferred.
- **"It is part of Genoa itself … not a separate program"** (ai-assistant `answer`, `sections[0]`): inferred.
- **"An AI assistant shortens that time, because the user gets help inside the software itself"** (ai-assistant
  `sections[1]`): general statement about the benefit, not a measured claim.
- **Not optional.** Neither feature carries the "optional, off by default" wording. If they are switched on per
  organisation, set `optional: true` on them.
- **Home page drawings** (`src/components/AiShowcase.astro`): two decorative drawings (a chat, and a paper invoice
  becoming an invoice), labelled "Illustration", with no figures or sample text.
- Still unknown, and so turned into "ask in the demo" questions rather than stated: what the assistant can be asked,
  Arabic support, which invoice types and languages are read, handwriting, and where data is processed. Answers to
  these would make both pages much stronger (see `OWNER-TODO.md`).

## Academic Accountant (added 16 Nov 2026)

`/ar/academic-accountant/`, `/ar/academic-accountant/services/` and their English twins
(`src/content/academic-accountant.ts`) were written only from the office's Facebook and Instagram pages. Facts stated as
they appear there: the name, tagline, «تدقيق - استشارة - أنظمة», "more than 15 years in accounting", the eleven
services (2 May 2026 post), the training lines, the free initial consultation for new businesses, the address and
the two phone numbers. **Zain should confirm or correct:**

- ✅ **Genoa and Genoa Gov** (the owner, 16 Nov 2026): «هذين النظامين هم نتاج مكتبنا», built on the office's accounting
  and technology expertise, and with them the office offers accounting, technology and AI services for accounting and
  financial work. The pages say exactly that (`aaRelationship`, `aaAlongside`): in the header, the home page (hero
  by-line and a section), the product heroes (by-line), the office's pages, `/about/`, `/contact/` and `llms.txt`.
  For search and AI assistants it is also in the home and product answers (the paragraph under the H1) and meta
  descriptions, in a "Who is behind Genoa / Genoa Gov?" FAQ on each product's FAQ page (FAQPage JSON-LD), and in a
  short Academic Accountant node (names, url, description; no address or phones) on every page whose JSON-LD points
  to it (`academicAccountantRef`, src/lib/seo.ts).
- ✅ **No "Genoa Systems develops them" on the office's pages** (the owner, 16 Nov 2026). Nothing says same owner,
  parent or subsidiary either, and the JSON-LD has no `parentOrganization` / `subOrganization`: confirm the legal
  relationship if it should be stated. Genoa Systems' own pages no longer say it develops or makes the two products
  either (the owner, 16 Nov 2026): the footer, `/about/`, `llms.txt` and the Organization / WebSite JSON-LD say it
  *offers* them and that they are Academic Accountant's product, and each SoftwareApplication's `creator` is the
  office (`publisher` stays Genoa Systems).
- ⚠️ **The IT and AI services** (added to the services page, 16 Nov 2026) are described only as what the owner said:
  "technical consulting and IT services" and "AI services for accounting and financial work", offered with Genoa and
  Genoa Gov. Say what they include, if the pages should describe them.
- **Service explanations** (`aaServices[*].content.*.body`): one or two sentences each that explain what the service
  is in general accounting terms (e.g. "Setting up the journal, where entries are recorded in date order …",
  "Dividing an industrial or production business into cost centres …", "its chart of accounts, documents, document
  flow and reports"). They describe the service, not results; check each matches what the office actually does.
- **Hub cards and FAQ answers** summarise the same eleven services in shorter words.
- **"Its work falls into these areas"** (`aaHub.whatWeDo.intro`): the four groups (bookkeeping, analysis, reporting,
  systems) are the site's grouping, not the office's.
- **«النظام المحاسبي المحدث وفق المعايير الدولية»** is rendered in English as "the updated accounting system in line
  with international standards". If the workshops are on a named system or standard (e.g. IFRS), say which.
- **"To ask about the workshops, call the office"**: assumes the phone numbers are the right channel for training.
- **English building name** "Business Avenue Building" (`aaOffice.address.en`): spelling not confirmed.
- **JSON-LD `knowsAbout`** includes IFRS (the office's Facebook shared the IASB/IFRS page) and the Iraqi Unified
  Accounting System (from the brief).

## Wathiqa (added 1 Dec 2026)

`src/content/wathiqa.ts` states the facts F1–F13 of `docs/superpowers/specs/2026-12-01-wathiqa-product-design.md`,
taken from the WathiqaArchive repository (README, admin guide, install guide, training checklist, `ArabicNormalizer.cs`),
the owner's promo video and the owner. These sentences go a little beyond them. **Confirm or correct each:**

- **"The documents stay inside the organisation"** (overview `sections[3]`, FAQ "Does Wathiqa need the internet?"):
  inferred from the program running on the organisation's own computers and needing the internet only for the licence.
- **Audience lists** (overview `whoFor` bullets, FAQ "for departments or companies?"): registries and secretariats,
  companies' administration departments, archive managers, employees, managers. Inferred from O2 and the app's
  vocabulary (incoming/outgoing, directorates, sections).
- **"The Standalone edition suits an organisation whose archive is handled by one office"** (overview `sections[0]`).
- **"We send you the program and a trial key"** (overview `sections[1]`, FAQ "How can I try Wathiqa?"): from the
  licence server, where trials are issued by hand. Say if the trial is delivered another way.
- **"PDF/A, a PDF format meant for long-term keeping"** (arabic-ocr `sections[1]`): a general fact about PDF/A.
- **"The employee should still check what is moved, because the clarity of the paper affects the reading"**
  (arabic-ocr `sections[2]`): advice, no figure.
- **"Suggestions… the letter often shows up before the word is finished"** (search `sections[0]`).
- **Search examples** (search `sections[1]`): «الإدارة» finds «الاداره», «مؤسسة» finds «مؤسسه», «مصطفى» finds «مصطفي»,
  ١٢٣ like 123. Derived from the normalisation rules in `ArabicNormalizer.cs`; check them in the app.
- **"When someone asks who registered or changed a letter, the answer is in the log"** (backup-audit `sections[0]`):
  inferred from "every action".
- **"Backups are best kept on another disk or a shared network folder"** and **"restoring replaces the current data and
  keeps a report"** (backup-audit `sections[2]`, `sections[3]`, FAQ): from the admin guide.
- **The cross-sell box** on the Wathiqa overview names Genoa and Genoa Gov as Genoa Systems' other products.
- **Price** (FAQ "How much does Wathiqa cost?"): prices are not published, as for Genoa.

### Wathiqa: details from the repository's guides, beyond F1–F13

These come from the WathiqaArchive guides (admin guide, training checklist) of 25 Nov 2026. The owner said the version
sold is newer (O8), so **confirm each against that version**:

- **Letters** (`incoming-outgoing`): the incoming number and date are optional and the outgoing ones required; a register
  number is never accepted twice for one type of letter in a year; the last number of the year is shown as a hint; the
  duplicate warning (same letter number and date, incoming or internal letters only) is shown in general terms to a user
  who may not see the earlier letter; executables and files over the size limit are refused; files can be dragged onto
  the screen; after saving, the screen is ready for the next letter of the same type; drafts survive a restart.
- **Permissions** (`permissions`): the full role matrix (what each of the five roles may do); no role widens what a
  user sees, not even the system administrator's.
- **Referrals** (`referrals`): the four actions (for action, information, review, filing) and three priorities (normal,
  urgent, confidential); internal mail's three tabs with an unread count; overdue at the end of the due day, with one
  alert to the sender and recipients; the head of the receiving unit can complete a referral; «إكمال وإغلاق»; the Excel
  import of the structure reports errors by row and column.
- **Audit and backups** (`backup-audit`): the archive manager can run backups; a document is locked while it is edited
  and released on save or cancel; a restore keeps a report.
- **Plain inferences**: the Network edition lets several employees work at the same time; the reason given for the
  tagline («لأنه مبني من أوله للكتب والمراسلات العربية»); selecting a line «يقلّل أخطاء النقل»; referrals are Network-only
  «لأنها تربط موظفي الجهة ووحداتها».
- **Screenshots** are stills from the promo video, cropped to leave out a misread line and the app's query time.

## Genoa promo video (added 18 Dec 2026)

The owner's promo video (`public/video/genoa-promo.mp4`, 1:36, Arabic) plays on the Genoa overview page. It shows
things the site does not say yet. The site's text was **not** changed to match it; confirm each before it is
written into the pages:

- ~~**Payroll**~~: confirmed by the owner (18 Dec 2026) and added as a core module; see "Payroll" below.
- **"No servers or installation: a browser and an internet connection are enough"** («لا خوادم ولا برامج تُنصَّب»):
  the FAQ "Is the software cloud-based, or installed on our own computers?" is still unanswered, and
  `SoftwareApplication.operatingSystem` is unset.
- **"We start with you for free"** («نبدأ معك مجاناً»): moving your data to Genoa, setting up the chart of accounts,
  training your team, technical support. The matching FAQ answers are still empty.
- **Users and permissions per role**, **each company separate with its own data**.

The section's own text (`video.intro`) names only screens the site already describes.

## Payroll (added 18 Dec 2026)

The owner confirmed that payroll is in Genoa. The page `/ar/companies/payroll/` (`src/content/companies-payroll.ts`)
describes it from the app's code (`UAS` repo, commit 6af468f), not from the owner's words. **Check these against how
you sell it:**

- **A core module, not optional.** The app has no per-company switch for payroll (the «الرواتب» menu is always
  there; its tax, social-security and advance types start switched off). If it should be sold as optional, say so.
- **No income-tax table comes with the program**: the company enters the table in force (allowances, brackets,
  effective date). The page says this plainly, and an FAQ answers "Does Genoa come with the Iraqi income-tax table?"
  with "No". If Genoa Systems sets the table up for customers, the page can say so.
- **Social security**: the page gives no rates. The app starts from 5% / 12% as an editable first row.
- **Roles**: "an accountant prepares the sheet, and someone with posting rights, such as the auditor or the
  organisation's manager, approves it", from the app's permissions (EnterVouchers / PostVouchers).
- **Not stated because the app does not do it**: attendance or time tracking, a payslip per employee, bank-transfer
  files, cost centres on payroll entries, payroll in dollars, importing employees from Excel, PDF export (print only).
- **Screenshot** `companies-payroll` is cropped from the promo video (demo data).
- Seen in passing, for the app rather than the site: the employee list (salary and net columns) and the payroll
  settings page have no permission check, so read-only and store roles can see salaries there.

## Found while taking real screenshots (Genoa app, `UAS` repo)

- ⚠️ **Landed cost.** The Genoa app has no landed-cost or freight feature in its code (no allocation of freight/customs to item cost). The closest is a purchase tax code that can be set to add to goods cost. The website still describes landed cost as a feature (from the original brief), and its screenshot slot stays a placeholder. Confirm whether landed cost exists (another branch/version?) — if not, remove or reword the landed-cost page, the home and overview mentions, and the FAQ answers.
- **Multi-currency (corrected).** The app's «فواتير بعملة أجنبية» setting prices invoices in a foreign currency at an exchange rate; the journal entry and the books stay in Iraqi dinars (`Models/InventorySettings.cs`: "the entry stays in dinars"). Sentences that said dollar amounts are recorded in the accounts and ledgers were corrected to say this. It is off by default, as the site says.
- **Chart of accounts screenshot.** Codes follow the app's own unified chart (`Services/UnifiedChart.cs`: 131 inventory, 132 receivables, 134 cash, 23 current liabilities, 26 equity). The demo company's 134-account tree was imported through the app's Excel import for the screenshot.

## Unified Accounting System / IFRS and AI (added on request)
- **Genoa Gov.** The Unified Accounting System / IFRS wording was added to Genoa (companies) only, because Iraqi government accounts work under the government accounting system rather than the Unified Accounting System. If Genoa Gov should also mention a standard, give the exact wording.
- New page `companies.features[unified-accounting-system]` — general description of the Unified Accounting System (sections[0]): "a standard, coded chart of accounts, rules for recording transactions, and formats for financial statements"; IFRS description (sections[1]): "issued by the IASB … rules for recognising, measuring and disclosing items"; sections[2]: "all modules use the same chart of accounts"; sections[1]: IFRS "matter more and more when dealing with banks and investors" (general statement).
- `companies.features[accounting].sections[1]`: "Accounting in Genoa is built on journal entries and the Unified Accounting System chart of accounts, and it can prepare IFRS-based financial statements."

## Shared pages (`src/content/pages.ts`)

- ✅ (confirmed 11 Nov 2026) `security.answer` and `security.sections[4]`: "For backups in both Genoa and Genoa Gov, we agree a plan with each organisation at setup: what is backed up, how often, where copies are kept, and how restores are tested." / "When an organisation starts using Genoa or Genoa Gov, we agree a written backup plan with them." — Replace with your actual backup arrangement (who runs backups, frequency, retention, off-site copy, restore testing).
- `security.sections[1]`: "The person who prepares a voucher is not the only person who approves it." (inferred from the multi-user approval workflow)
- `security.sections[2]`: "An amendment does not erase what came before it." (inferred from "full audit trail")
- `security.sections[3]`: "Closing fixes a period's figures once they have been reviewed, so reports and final accounts are built on figures that do not change without the accounts section knowing." (inferred from month/year closing)
- `security.sections[5]`: "The website uses no tracking tools or advertising." — true of this build. Update it if analytics are added.
- ✅ (confirmed 11 Nov 2026) `contact.privacy`: "This website does not store your details or share them with anyone." — true while `FORM_ENDPOINT` is empty (the form only opens WhatsApp). If you set a form service (Formspree etc.), reword it to name that service.
- ✅ (confirmed 11 Nov 2026) `contact.nextSteps[1]`: "We show you the software with test data, focusing on the modules you care about." — confirm demos use test data.
- `contact.nextSteps[2]`: "We … explain what is needed to get started in your organisation."
- `about.sections[4]`: "Genoa Systems serves companies and government departments in Iraq." — add a city/address if you want it public (it would also go into `Organization.address` in JSON-LD).

## Illustrative numbers

- `companies.features[landed-cost].sections[0]` contains a worked example ("goods for 10,000,000 dinars + 1,000,000 freight + 500,000 customs = 11,500,000 landed cost"). It is arithmetic to explain the concept, not a client figure. Keep or delete.

## Genoa for companies (`src/content/companies.ts`)


### Modules are connected (one transaction updates stock, ledgers and accounts)
- overview.sections[0]: "A sale or purchase is recorded once and is reflected in stock, in the customer or supplier ledger, and in the accounts. The result is one consistent view of what is in stock, what customers owe the company and what the company owes its suppliers."
- features[accounting].sections[1]: "Because accounting sits in the same product as inventory, sales and purchasing, and the ledgers, sales and purchases recorded in those modules are reflected in the accounts."
- features[inventory].sections[1]: "Purchases bring items into stock, and sales take them out. Because accounting is part of the same product, stock movements are also reflected in the accounts."
- features[inventory].faqs[1]: "Stock movements from sales and purchases are reflected in the accounts, so the same transaction does not need to be entered twice."
- features[sales-purchasing].sections[1]: "A sales invoice takes items out of stock and, for a sale on credit, adds to the customer's balance. A purchase invoice brings items into stock and, for a purchase on credit, adds to the supplier's balance. Invoices are also reflected in the accounts, because all the modules are part of the same product."
- features[sales-purchasing].faqs[1]: "Yes. A sales invoice on credit is reflected in the customer's ledger in Genoa, so the amount appears in what the customer owes the company."
- features[customer-supplier-ledgers].sections[2]: "A sales invoice on credit is reflected in the customer's ledger, and a purchase invoice on credit in the supplier's ledger. This keeps the ledgers consistent with what has been recorded in sales, purchasing and the accounts."
- faq.groups[1].faqs[0]: "It works alongside sales and purchasing and accounting in the same product: purchases bring items into stock and sales take them out."

### Accounting mechanics
- features[accounting].sections[1]: "Accounting in Genoa is built on a chart of accounts and journal entries, as in standard bookkeeping."

### Sales and purchases are recorded as invoices
- features[sales-purchasing].sections[0]: "Sales and purchases are recorded in Genoa as invoices: a sales invoice to a customer and a purchase invoice from a supplier."

### Iraqi dinar is the default working currency
- features[accounting].answer, .description, .cardSummary, .keyFacts[1] and .faqs[1]: "It is built for Iraqi companies working in Iraqi dinars" / "Accounting in Genoa works in Iraqi dinars without any extra feature."

### US dollar amounts can be used in accounting and ledgers when multi-currency is on
- features[accounting].sections[2]: "Can the books be kept in both dinars and dollars? Yes, once multi-currency is enabled."
- features[customer-supplier-ledgers].sections[3]: "What if debts are in dollars? ... For these cases, Genoa offers multi-currency, which adds the US dollar alongside the Iraqi dinar."
- features[multi-currency].sections[3]: "When multi-currency is enabled, amounts in US dollars can be recorded in accounting and in customer and supplier ledgers."

### The two optional features are enabled independently and can be combined
- features[multi-currency].sections[3]: "Importers can combine it with landed cost, which is also optional, off by default and switched on per organisation."
- features[landed-cost].sections[3]: "Landed cost and multi-currency are switched on separately, so a company can enable one, both or neither, as it needs."

### Landed cost feeds the item cost held in inventory
- features[landed-cost].sections[2]: "Landed cost in Genoa adds freight and customs on top of item cost, so the item's cost in inventory includes those charges."

### The four non-optional modules are "core" (included for every company)
- overview.modulesIntro (also overview.keyFacts[2], features[inventory].faqs[0], faq.groups[0].faqs[2], faq.groups[1].faqs[0]): "Genoa is made up of four core modules and two optional features."

### Genoa replaces paper books and spreadsheets
- overview.whatIs.body[0]: "The aim is to let an Iraqi trading company run its books, stock and debts from one system instead of separate notebooks and spreadsheets."
- features[accounting].faqs[0]: "That is the purpose of Genoa: keeping accounts, stock, sales and purchasing, and customer and supplier ledgers in one product instead of separate notebooks and spreadsheets."

### Data protection and backups
- faq.groups[2].faqs[2]: "Protecting company data and keeping backups are part of how Genoa is run, and the Security and backups page explains the details."

## Facts taken from the content brief, not from CONTENT-GUIDE.md section 1

- overview.sections[2] and faq.groups[2].faqs[1]: "You can book a Genoa demo through the contact page or on WhatsApp."
- faq.groups[2].faqs[0]: "Genoa's prices are not published on this website. To get a quote for your company, contact the Genoa team through the contact page or book a demo."
- faq.groups[2].faqs[2]: a "Security and backups" page exists and explains the details (Arabic name used: «صفحة الأمان والنسخ الاحتياطي»).

## General market statements (about Iraq, not about the product)

- features[sales-purchasing].sections[2]: "It is common for Iraqi companies to import goods, pay for them in US dollars and sell them locally in Iraqi dinars."
- features[customer-supplier-ledgers].sections[0]: "Buying and selling on credit is common in the Iraqi market, so a company needs to know exactly where it stands with each customer and each supplier."
- features[customer-supplier-ledgers].sections[3]: "It is common for Iraqi companies to deal with customers or suppliers in US dollars."
- features[multi-currency].sections[0]: "In Iraq, it is common for companies to buy goods in US dollars and sell them locally in Iraqi dinars. Some customers and suppliers also deal directly in dollars."

## Genoa Gov (`src/content/government.ts`)

- overview.answer; overview.sections[0].bullets[0]; features[vouchers-approval].description, .cardSummary, .answer, .keyFacts[0], .sections[0], .faqs[0]: "Genoa Gov handles payment vouchers, receipt vouchers and journal vouchers." (Inferred: the brief says only "vouchers". Confirm that Genoa Gov has these three voucher types and that they use these Iraqi names: مستند صرف، وصل قبض، مستند قيد.)
- overview.sections[0].body[0]: "In a government department, a payment usually starts with a payment voucher prepared by the accounts section. The voucher is audited and approved by more than one user, the allocation is checked against the budget, and the amount is paid by cheque."
- overview.sections[0].bullets[3]: "Cheques: payment of approved amounts"
- overview.sections[1].body[1]: "In Genoa Gov, more than one user takes part in auditing and approving a voucher, so a voucher does not rest on a single member of staff."
- features[vouchers-approval].answer: "This means preparing, auditing and approving a voucher can be split between different members of staff instead of resting with one person."
- features[vouchers-approval].sections[3]: "A payment voucher is linked to the allocation check in the budget and to the cheque used to pay it."
- features[budgets].sections[3]: "Every payment voucher draws on an allocation, so the budget in Genoa Gov is linked to payment vouchers and their approval, and to the cheques used to make payments."
- features[cheques].sections[2].bullets: "Vouchers and approval: the cheque follows the payment voucher and its approval." / "Budgets and allocations: the amount paid by cheque falls within an allocation." / "Month and year closing: cheques are part of the accounts of the period being closed."
- features[cheques].sections[1]: "In Genoa Gov, cheques are part of the same system, which makes it easier to trace a cheque back to its payment voucher and to the allocation it was paid from."
- faq.groups[1].faqs[3] (question about issuing cheques); features[cheques].faqs[1].a[1]: "Yes. Cheques are one of the modules of Genoa Gov, so the accounts section deals with cheques in the same system where payment vouchers are prepared and allocations are followed." / "You can see how cheques are prepared in Genoa Gov during a demo." (The "Yes" means that issuing and preparing cheques is supported.)
- features[voucher-amendments].sections[1]; faq.groups[1].faqs[1].a[1]: "The purpose of the audit trail is to show who made the amendment, when it was made, and what changed in the voucher."
- features[voucher-amendments].faqs[0].a[0]: "An audit trail is a record of the changes made to accounting data: what changed, when, and who made the change." (A generic definition, placed next to the statement that Genoa Gov has a full audit trail.)
- features[period-closing].sections[2]: "The purpose of closing is that a period's figures settle once it is closed, so new vouchers are not added to it afterwards."
- features[period-closing].answer, .keyFacts[1]; features[office-databases].keyFacts[2], .faqs[1]; faq.groups[1].faqs[4]: "Closing takes place inside Genoa Gov itself, within each office's own database." / "No. Each office in Genoa Gov has its own separate database, and month closing takes place within the data of the office that is closing its month."
- features[legislation-library].answer, .description, .sections[1], .faqs[0]; faq.groups[1].faqs[5]: "The legislation library is meant for the laws, regulations, instructions and circulars that the accounts section relies on." (From the glossary definition of legislation. No specific document is claimed to be included; readers are told to confirm the contents in a demo.)
- features[legislation-library].answer; features[legislation-library].sections[2]: "Having the legislation library inside Genoa Gov means these texts can be consulted from the same system where audit and approval take place."
- features[office-databases].sections[0]: "The vouchers, allocations and cheques an office enters stay in its own database and do not mix with another office's data."
- features[office-databases].sections[1].body[1]: "It also means that each office's audit trail and approval chain relate only to that office's own vouchers."
