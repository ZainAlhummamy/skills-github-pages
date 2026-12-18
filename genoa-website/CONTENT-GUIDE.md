# Genoa website — content guide

Rules for anyone (human or AI) writing or editing copy for this site. The typed
contract is `src/content/types.ts`; every page, the JSON-LD, the sitemap and
`llms.txt` are generated from the data modules in `src/content/`.

## 1. Facts we may state

Only what the product team has confirmed. Everything else is either left out or
added to `CLAIMS-TO-VERIFY.md` for the team to confirm before launch.

**Genoa Systems (the company)**
- Introduce it as an Iraqi accounting-software company, always: «Genoa Systems شركة عراقية
  لبرمجيات المحاسبة» / "Genoa Systems is an Iraqi accounting-software company", plus «مقرّها في …» /
  "based in …" once the city is confirmed (`companyIntro` in `src/config/site.ts` writes it). A defunct US
  hardware maker of the same name dominates search; the first sentence has to tell them apart.
- AI (owner, 13 Nov 2026): Genoa (for companies) has two AI features, listed under Genoa below. The company-level
  sentence stays on the about page: «وتبني Genoa Systems حلولها المالية والمحاسبية بأحدث التقنيات، مع ذكاء اصطناعي
  موجّه للأعمال المحاسبية والمالية». Nothing is confirmed about AI in Genoa Gov: do not mention AI there.
- Meta descriptions lead with the product and its audience, not with the company's slogan.

**Genoa (for companies)**
- Uses the chart of accounts of the Iraqi Unified Accounting System (النظام المحاسبي الموحد)
  and can prepare financial statements based on International Financial Reporting Standards
  (IFRS). Approved wording (owner, 11 Nov 2026):
  «يعتمد Genoa دليل حسابات النظام المحاسبي الموحد، ويمكنه إعداد القوائم المالية وفقاً للمعايير الدولية لإعداد التقارير المالية (IFRS)».
  The two are separate frameworks, and never "certified" or "approved by".
  Owner, 13 Nov 2026: Genoa **applies** the Unified Accounting System and its IFRS-aligned chart of accounts is
  included in the software: «يطبّق Genoa النظام المحاسبي الموحد، ودليل حساباته بصيغته المتوافقة مع معايير IFRS
  مضمَّن في البرنامج». Use this beside the wording above, not instead of it. Account codes may be quoted only from
  the app (`UAS` repo, `Services/UnifiedChart.cs`).
- Accounting.
- Inventory.
- Sales and purchasing.
- Customer and supplier ledgers, with ageing.
- Payroll (owner, 18 Dec 2026), a core module. Details may be stated only as the app does them (`UAS` repo,
  `Models/Payroll*.cs`, `Services/Payroll*.cs`; summary at the top of `src/content/companies-payroll.ts`). Never say
  that an Iraqi income-tax table comes with the program: the company enters the table in force.
- Multi-currency (US dollar alongside Iraqi dinar) — **optional**.
- Landed cost (freight and customs added on top of item cost) — **optional**.
- AI assistant (المساعد الذكي): AI that helps the user inside the software. **That is all that is confirmed.**
- Invoice from image (إضافة فاتورة من صورة): an invoice is added directly from an image of it, with AI.
  **That is all that is confirmed.**
- For both AI features, do not state: what the assistant can be asked or do, which invoice types are read
  (purchase / sales), languages, handwriting, file formats, phone or camera capture, accuracy, the AI model or
  provider, or where data is processed. The feature pages turn these into questions for the demo. Always keep the
  sentence that the accountant reviews and approves the work. They are not marked optional (not confirmed either way).
- Optional features are switched on **per organisation** and are **off by default**.
  Say this every time an optional feature is described.

**Genoa Gov (for Iraqi government accounting offices)**
- Vouchers with a multi-user approval workflow.
- Amendment of posted vouchers, with a full audit trail.
- Budgets and budget checks.
- Cheques.
- Month closing and year closing.
- Legislation library.
- A separate database per office.

**Academic Accountant (المحاسب الأكاديمي), the accounting office whose expertise Genoa and Genoa Gov were built on**
(sources: its own Facebook and Instagram pages, and the owner on 16 Nov 2026; copy in `src/content/academic-accountant.ts`)
- Name: «المحاسب الأكاديمي» / "Academic Accountant" (its profiles also say "Academy accountant" and "AA"). It calls
  itself «مكتب المحاسب الأكاديمي».
- Tagline «خبراء المحاسبة والمالية»; «تعليم واستشارات مالية ومحاسبية وتدقيقية»; seal «تدقيق - استشارة - أنظمة».
- «خبرة أكثر من 15 سنة في مجال المحاسبة» — the only number that may be used about the office.
- The eleven services of its 2 May 2026 post, plus two the owner added on 16 Nov 2026 (technical consulting and IT
  services; AI services for accounting and financial work); training: «ورش تدريبية في النظام المحاسبي المحدث وفق المعايير
  الدولية», «بناء قدرات», «تدريب وتطوير مهني»; «استشارة أولية مجانية لأصحاب المشاريع الجديدة».
- Address: بغداد – المنصور – بناية بزنس أفنيو، قرب جامع أبو جعفر المنصور. Phones: accounting consulting and
  services 07827777420 and 07712594596; technical consulting and IT services 07714487455 (owner, 16 Nov 2026). Not its
  e-mail address.
- Genoa and Genoa Gov (the owner, 16 Nov 2026): «نظاما Genoa للشركات وGenoa Gov للدوائر الحكومية من نتاج المحاسب
  الأكاديمي، بُنيا وفق خبراته المحاسبية والتقنية» / "products of Academic Accountant, built on its accounting and
  technology expertise"; «ويقدّم المكتب معهما خدمات محاسبية وتقنية، وخدمات ذكاء اصطناعي خاصة بالأعمال المحاسبية
  والمالية» (`aaRelationship`, `aaAlongside`). Never say Genoa Systems develops, makes or builds them (the owner asked
  to drop «وتطوّرهما Genoa Systems»): Genoa Systems *offers* them («تقدّم»). The legal
  relationship between the office and Genoa Systems is not confirmed: never same owner, parent or subsidiary. Never
  put its address or phones where they could be read as Genoa Systems' own (Genoa Systems' city is not confirmed),
  and never add its profiles to Genoa Systems' `sameAs`. One exception, the owner's (1 Dec 2026): 07714487455 is the
  site's main contact number, for calls and WhatsApp (`mainPhone`, `src/config/site.ts`): the bar at the top of every
  page, every WhatsApp button and the demo form, the contact page, the Organization JSON-LD and llms.txt.
- Phone numbers in Arabic text: one unbroken run of digits (07714487455), never spaced or with a leading +, which
  right-to-left text displays in reverse order.
- What its AI and IT services are is not detailed yet: say that they exist and what they are for, nothing more.
- Never invent clients, testimonials, certifications, staff names, counts, prices, course names or results. No
  third-party product names (support is «للأنظمة المحاسبية المستخدمة لدى العميل»). Avoid «أفضل» from its Facebook
  intro (a superlative).
- Its navy and gold appear on its own pages, and where Genoa's pages present it: the by-line in the home and product
  heroes and the home page section. The site's brand, favicon and share images stay Genoa's.

**Wathiqa (وثيقة), Genoa Systems' Arabic electronic archive** (added 1 Dec 2026; copy in `src/content/wathiqa.ts`;
design and sources in `docs/superpowers/specs/2026-12-01-wathiqa-product-design.md`, facts F1–F13)
- Genoa Systems' product **only** (owner, 1 Dec 2026). Never «من نتاج المحاسب الأكاديمي», never the office's by-line,
  logo or name on its pages, and its SoftwareApplication node's `creator` is Genoa Systems. The company introduction
  (`companyIntro`) is not changed for it.
- For Iraqi **government departments and companies**, both. Available now, in two editions: Standalone («نسخة الحاسوب
  الواحد») and Network («نسخة الشبكة», one server for every device on the local network). Network edition above
  about 600 ألف / 600,000 pages.
- Internal mail, referrals and the organisational structure are part of the Network edition and **included in every
  Network licence**: never "add-on", "module" or "optional".
- Letter registration (incoming, outgoing, internal), scanning from an automatic-feeder scanner or PDF/image files,
  Arabic text reading (OCR) to searchable PDF/A, selecting a line in the page image into a field, Arabic-aware search,
  roles and confidential documents, an audit log that cannot be edited, nightly backups (last 14 kept).
- Every user logs in with a **password**. **Never** mention fingerprint or face (Windows Hello) login, or list a
  fingerprint reader: `scripts/check-site.mjs` fails the build on «بصمة», "fingerprint" or "Windows Hello" anywhere.
- Free trial: 30 days, Standalone, one PC, up to 500 pages, requested on WhatsApp or the contact form (Genoa Systems
  sends the program and a trial key). No download link.
- Requirements may name Windows (10 version 1809 or later, 11, Server 2019/2022/2025) and TWAIN/WIA scanner drivers.
  No other third-party product names (OCR engine, database, scanner SDK), no OCR accuracy or speed figures.
- In Arabic text the product is «وثيقة» (in guillemets when it could be read as the common noun), never Latin
  "Wathiqa": the build fails on "Wathiqa" in an Arabic page's `<main>`.

## 2. Never write

- Client names, logos, case studies, testimonials, reviews or ratings.
- Numbers about the business: customers, offices, users, years, transactions, uptime.
- Prices, discounts, free trials, licence terms.
- Certifications, ministry approval, "certified", "approved by ...". (The approved
  Unified Accounting System / IFRS wording in section 1 is the only standards claim.)
- Deployment details we have not confirmed: cloud/on-premise, web/desktop/mobile,
  operating systems, hosting location, encryption algorithms, integrations,
  e-invoicing, payroll, POS, barcode, API, or AI capabilities beyond the two
  confirmed features in section 1.
- Superlatives presented as fact ("the best", "the number one", "the most secure").
  When a buyer question asks "what is the best ...", answer honestly: explain what to
  look for, then say factually what Genoa / Genoa Gov covers.

## 3. Reasonable inferences

Some sentences need a small inference to read naturally (for example "a posted
sales invoice is reflected in the customer's ledger"). Keep such inferences
generic and minimal, and list every one of them in `CLAIMS-TO-VERIFY.md`
with the file and the exact sentence, so the product team can confirm or delete it.

## 4. Style for SEO and GEO

- **Answer first.** The `answer` paragraph under each H1 defines the thing in
  2–4 plain sentences, third person, naming the product:
  "Genoa Gov is government accounting software for ...". It must make sense if an
  AI assistant quotes it alone, with no surrounding context.
- **One idea per sentence.** Short, declarative, factual. No hype adjectives.
- **Question-shaped H2s** where natural ("How does voucher approval work in Genoa Gov?").
- **FAQs are real buyer questions**, phrased the way a person types them into Google
  or asks ChatGPT, e.g. «ما هو أفضل برنامج محاسبي للدوائر الحكومية العراقية؟».
  The first sentence of every answer answers the question by itself.
- **Titles** 30–60 characters, **meta descriptions** 110–160 characters, both unique
  across the whole site and in both languages. Titles end with the brand, e.g.
  `برنامج المخزون للشركات العراقية | Genoa`.
- **Brand names** stay in Latin script in both languages: `Genoa`, `Genoa Gov`,
  `Genoa Systems`. In Arabic text write e.g. «برنامج Genoa».
- Arabic first. The English is a full equivalent, not a summary — but it should read
  as natural English, not a literal translation.

## 5. Iraqi Arabic wording

Use the vocabulary Iraqi accountants and government finance staff actually use.

| Concept | Use | Avoid / secondary |
|---|---|---|
| The product (search phrases, owner 13 Nov 2026) | نظام محاسبي (titles, H1s, first sentence): «نظام محاسبي للشركات العراقية»، «نظام محاسبي حكومي» | برنامج محاسبي / برنامج محاسبة حكومية: keep in body copy too, people search both |
| Unified Accounting System | النظام المحاسبي الموحد (always with ال in copy; «نظام محاسبي موحد» appears in the guide page, `src/content/guides.ts`, which is the page for that search) | Genoa applies it and includes its chart; never "certified" or "approved by" |
| Cost | كلفة (الكلفة، كلفة المادة) | تكلفة (acceptable once for search) |
| Customs | الكمارك، الرسوم الكمركية | الجمارك (acceptable once for search) |
| Suppliers | المجهزين / المجهز | الموردين (acceptable once for search) |
| Customers | الزبائن | العملاء (secondary) |
| Items in stock | المواد، المخزن، المخازن | الأصناف (secondary) |
| Receivables / payables | الذمم، ذمم الزبائن، ذمم المجهزين | |
| Ageing | أعمار الذمم / أعمار الديون | |
| Statement of account | كشف حساب | |
| Journal entry | قيد، قيد يومية | |
| Chart of accounts | دليل الحسابات | |
| Trial balance | ميزان المراجعة | |
| Iraqi dinar / US dollar | الدينار العراقي / الدولار الأمريكي | |
| Exchange rate | سعر الصرف | |
| Landed cost | الكلفة الواصلة (كلفة المادة + الشحن والنقل + الكمارك) | |
| Government departments | الدوائر الحكومية، الدائرة، التشكيلات | |
| Accounts section | قسم الحسابات، الحسابات | |
| Payment voucher | مستند صرف | |
| Receipt voucher | وصل قبض / مستند قبض | |
| Journal voucher | مستند قيد | |
| Approval chain | التدقيق والمصادقة، سلسلة المصادقات | |
| Posting | ترحيل، مستند مرحَّل | |
| Audit trail | سجل التدقيق / سجل التعديلات | |
| Budget / allocations | الموازنة، التخصيصات | |
| Budget check | التحقق من كفاية التخصيص قبل الصرف | |
| Cheques | الصكوك (صك) | الشيكات (acceptable once for search) |
| Month / year closing | الغلق الشهري، غلق السنة المالية | |
| Legislation | القوانين والأنظمة والتعليمات والتعاميم | |
| Audit body | ديوان الرقابة المالية (mention only as context, never claim endorsement) | |

Per-organisation optional feature wording:
«ميزة اختيارية، معطّلة افتراضياً، وتُفعَّل لكل شركة على حدة حسب حاجتها.»

## 6. Placeholders

Screenshots are generated placeholders until real screenshots with **test data**
are added. Alt text and captions must say so, e.g.
«صورة توضيحية مؤقتة لشاشة المخزون — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية».
Never put real client data in a screenshot.
