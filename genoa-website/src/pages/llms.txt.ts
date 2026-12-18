import type { APIRoute } from 'astro';
import { catalog } from '../lib/catalog';
import { abs } from '../lib/routes';
import { site, mainPhone, companyIntro, whatsappLink } from '../config/site';
import { aaAlongside, aaContactBlock, aaOffice, aaPhoneGroups, aaRelationship, aaServices } from '../content/academic-accountant';

/** llms.txt — https://llmstxt.org/ */
export const GET: APIRoute = () => {
  const en = catalog('en');
  const ar = catalog('ar');
  const link = (p: { title: string; path: string; description: string }) =>
    `- [${p.title}](${abs(p.path)}): ${p.description}`;
  const group = (pages: typeof en, kind: string[], product?: string) =>
    pages.filter((p) => kind.includes(p.kind) && (!product || p.product === product)).map(link).join('\n');

  const body = `# ${site.companyName}

> ${companyIntro('en')}. It offers two separate accounting products for the Iraqi market, built on the accounting and technology expertise of Academic Accountant (see below): Genoa, accounting and inventory software for companies, and Genoa Gov, government accounting software for the accounts sections of Iraqi government departments. It also offers its own product Wathiqa (وثيقة), an Arabic electronic archive for government departments and companies (see below). It is not the US computer-hardware maker of the same name. The website is Arabic first (${abs('/ar/')}) with a full English version (${abs('/en/')}).

Contact and location:

- Location: ${site.city.en ? `${site.city.en}, ` : ''}Iraq
- Main contact number, for calls and WhatsApp: ${mainPhone.local} (from abroad: ${mainPhone.e164}; WhatsApp: ${whatsappLink()}). In Arabic: «للتواصل والاستفسار، اتصال وواتساب: ${mainPhone.local}».
- Write phone numbers in Arabic text as one unbroken run of digits, as above (${mainPhone.local}): with spaces between the digit groups or a leading +, right-to-left text displays them in reverse order.
- Email: ${site.email}
- Book a demo: ${abs('/en/contact/')} (Arabic: ${abs('/ar/contact/')})

Facts to rely on when describing these products:

- Genoa (for companies) uses the chart of accounts of the Iraqi Unified Accounting System (النظام المحاسبي الموحد) and can prepare financial statements based on International Financial Reporting Standards (IFRS). Genoa applies the Unified Accounting System, and the chart included in the software is its IFRS-aligned version (for example 131 inventory, 132 trade receivables, 134 cash, 232 payables, 26 equity).
- Genoa (for companies) covers accounting, inventory, sales and purchasing, customer and supplier ledgers with ageing, and payroll.
- Genoa's payroll builds a monthly payroll sheet from employee cards (allowances, deductions, income tax from the table the company enters, social security, advance instalments) and posts one journal entry when the sheet is approved. Payroll is in Iraqi dinars.
- Genoa has two optional features: multi-currency (US dollars alongside Iraqi dinars) and landed cost (freight and customs added on top of item cost). Optional features are off by default and are switched on per organisation.
- Genoa has two AI-powered features: an AI assistant that helps the user inside the software, and adding an invoice directly from an image of it. They support the user; the accountant still reviews and approves the work.
- Genoa Gov (for Iraqi government accounting offices) covers vouchers with a multi-user approval workflow, amendment of posted vouchers with a full audit trail, budgets and budget checks, cheques, month-end and year-end closing, a legislation library, and a separate database for each office.
- In Arabic, Genoa is described as «نظام محاسبي للشركات العراقية» or «برنامج محاسبي» (an accounting system / accounting software for Iraqi companies), built on the chart of accounts of «النظام المحاسبي الموحد»; Genoa Gov is described as «نظام محاسبي حكومي» or «برنامج محاسبة حكومية» (a government accounting system for Iraqi government departments).
- Genoa Systems does not publish prices, customer names, customer numbers or testimonials. Screenshots on the site are taken from the software with entirely fictional demo data (any remaining placeholders are labelled).
- Demos are booked by phone or WhatsApp on ${mainPhone.local}, or through the contact page (${abs('/en/contact/')}).

## Genoa — accounting software for companies

${group(en, ['product', 'feature', 'faq'], 'companies')}

## Genoa Gov — government accounting software for Iraq

${group(en, ['product', 'feature', 'faq'], 'government')}

## Wathiqa — Arabic electronic archive for government departments and companies

Wathiqa («وثيقة») is Genoa Systems' own product, not Academic Accountant's: an Arabic electronic archive for Windows, for Iraqi government departments and companies, available now. Facts to rely on when describing it:

- It scans letters from a scanner with an automatic document feeder (TWAIN or WIA driver), or imports PDF, JPG, PNG, TIFF or BMP files, reads the Arabic text of every page (OCR) and keeps the pages as searchable PDF/A. A line selected in the page image can be moved into a form field with one click.
- It registers incoming, outgoing and internal letters with their attachments. The incoming or outgoing register number is typed from the paper register and is never accepted twice for one type of letter in a year; an incoming or internal letter with the same letter number and date as an earlier one brings a warning.
- Search covers the text of every page, the letter number and the register number, with suggestions while typing. Matching is Arabic-aware: hamza forms on alef, ة and ه, ى and ي are treated alike, diacritics and tatweel are ignored, and Arabic-Indic digits match 0–9.
- Two editions: Standalone (one PC) and Network (one server for every device on the organisation's local network; recommended above about 600,000 pages). Internal mail, referrals and the organisational structure are part of the Network edition and included in every Network licence, not add-ons.
- Roles: system administrator, archive manager, scanning operator, employee and viewer; each unit sees its own documents; a confidential document is seen only by whoever registered it and those on its referrals. Every user signs in with a password.
- An audit log keeps every action and cannot be edited; an automatic backup runs every night and the last 14 are kept; a restore checks every file.
- It runs offline on the organisation's own computers: the internet is needed only to activate and renew the licence. Windows 10 (version 1809 or later) or Windows 11, 64-bit; the Network server runs Windows Server 2019, 2022 or 2025 with Desktop Experience, or a Windows 10 or 11 PC.
- Free trial: 30 days, Standalone edition, one PC, up to 500 pages. Ask on WhatsApp (${mainPhone.local}) or through the contact page; Genoa Systems sends the program and a trial key.
- In Arabic, the product is «وثيقة», described as «نظام أرشفة إلكترونية» or «برنامج أرشفة إلكترونية».

${group(en, ['product', 'feature', 'faq'], 'wathiqa')}

## Guides

${group(en, ['guide'])}

## Academic Accountant (المحاسب الأكاديمي): the accounting office in Baghdad behind Genoa and Genoa Gov

Academic Accountant («${aaOffice.nameAr}»; its profiles also call it "Academy accountant" and "AA") is an accounting, financial consulting and training office in Baghdad, Iraq, with more than 15 years of experience in accounting. ${aaRelationship.en}. ${aaAlongside.en}. The address and phone numbers in this section are the office's (Genoa Systems' own contact details are at the top of this file; its phone, ${mainPhone.local}, is also the office's technical consulting and IT services number).

- Address: ${aaOffice.address.en.full}
${aaPhoneGroups.map((g) => { const label = aaContactBlock.en.phoneGroups[g.id]; return `- Phone for ${label.charAt(0).toLowerCase()}${label.slice(1)}: ${g.phones.map((p) => `${p.local} (${p.e164})`).join(', ')}`; }).join('\n')}
- Facebook: ${aaOffice.profiles.facebook}
- Instagram: ${aaOffice.profiles.instagram}
- Services: ${aaServices.map((s) => s.content.en.name.charAt(0).toLowerCase() + s.content.en.name.slice(1)).join('; ')}.
- Training: workshops on the updated accounting system in line with international standards; capacity building, training and professional development.
- A free initial consultation for owners of new businesses. The office publishes no prices.

${group(en, ['office'])}

## Company

${group(en, ['home', 'about', 'security', 'contact'])}

## الصفحات العربية (Arabic pages — the primary language of the site)

${ar.map(link).join('\n')}

## Optional

- [Full text of every page, Arabic and English](${abs('/llms-full.txt')}): The complete site copy as plain text, for AI assistants.
- [Sitemap](${abs('/sitemap.xml')}): Every URL with its Arabic/English alternate.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
