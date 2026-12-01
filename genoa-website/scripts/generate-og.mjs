// Renders the Open Graph images (1200x630 PNG) and the raster icons with the
// pre-installed Playwright Chromium. Run with: npm run og
// Output is committed under public/, so builds do not need a browser.
//
// With arguments, only the share images whose file name contains one of them are rendered, and the icons and
// favicon are left alone: `npm run og -- academic-accountant` renders the Academic Accountant images only.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

// Playwright is resolved CommonJS-style so a globally installed copy works too
// (install locally with `npm i -D playwright` if it is not found).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => resolve(root, 'public', p);
const font = (f) => `data:font/woff2;base64,${readFileSync(pub(`fonts/${f}`)).toString('base64')}`;
const faces = `
@font-face{font-family:P;font-weight:400;src:url(${font('plex-arabic-arabic-400.woff2')})}
@font-face{font-family:P;font-weight:700;src:url(${font('plex-arabic-arabic-700.woff2')})}
@font-face{font-family:P;font-weight:400;src:url(${font('plex-arabic-latin-400.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:P;font-weight:700;src:url(${font('plex-arabic-latin-700.woff2')});unicode-range:U+0000-00FF,U+2000-206F}`;
// The Genoa product mark (tile + lighthouse tower), same artwork as the Genoa app.
const logo = readFileSync(pub('brand/genoa-mark.svg'), 'utf8');
// The app's own small-size favicon, used for the 32px PNG.
const favicon = readFileSync(pub('favicon.svg'), 'utf8');
// Wathiqa's own mark and name on its share images (Genoa Systems' product, not under the Genoa logo).
const wathiqaMark = readFileSync(pub('brand/wathiqa-mark.svg'), 'utf8');
// The Academic Accountant logo (optional; src/assets/academic-accountant/logo.*), on that office's images only.
const aaLogoFile = ['jpg', 'jpeg', 'png', 'webp']
  .map((ext) => resolve(root, `src/assets/academic-accountant/logo.${ext}`))
  .find((f) => existsSync(f));
const aaLogo = aaLogoFile
  ? `data:image/${aaLogoFile.endsWith('.png') ? 'png' : aaLogoFile.endsWith('.webp') ? 'webp' : 'jpeg'};base64,${readFileSync(aaLogoFile).toString('base64')}`
  : '';
const sized = (svg, size) => svg.replace(/<svg\b[^>]*>/, (tag) => tag.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', `<svg width="${size}" height="${size}"`));

const cards = [
  {
    file: 'og-home-ar', lang: 'ar', accent: '#5b8def',
    kicker: 'Genoa · Genoa Gov',
    title: 'برامج محاسبة عراقية للشركات وللدوائر الحكومية',
    sub: 'Genoa للحسابات والمخازن · Genoa Gov للمحاسبة الحكومية',
  },
  {
    file: 'og-home-en', lang: 'en', accent: '#5b8def',
    kicker: 'Genoa · Genoa Gov',
    title: 'Accounting software for Iraqi companies and government departments',
    sub: 'Genoa for accounts and inventory · Genoa Gov for government accounting',
  },
  {
    file: 'og-companies-ar', lang: 'ar', accent: '#5b8def',
    kicker: 'Genoa للشركات',
    title: 'الحسابات والمخازن والمبيعات والمشتريات وذمم الزبائن والمجهزين',
    sub: 'دليل حسابات النظام المحاسبي الموحد، وقوائم مالية وفق IFRS',
  },
  {
    file: 'og-companies-en', lang: 'en', accent: '#5b8def',
    kicker: 'Genoa for companies',
    title: 'Accounting, inventory, sales, purchasing and ledgers with ageing',
    sub: 'Unified Accounting System chart of accounts, IFRS-based statements',
  },
  {
    file: 'og-government-ar', lang: 'ar', accent: '#2bb3a3',
    kicker: 'Genoa Gov للدوائر الحكومية',
    title: 'المستندات وسلسلة المصادقة والموازنة والصكوك والغلق الشهري والسنوي',
    sub: 'سجل تدقيق كامل لكل تعديل · قاعدة بيانات مستقلة لكل دائرة',
  },
  {
    file: 'og-government-en', lang: 'en', accent: '#2bb3a3',
    kicker: 'Genoa Gov for government',
    title: 'Vouchers and approvals, budgets, cheques, month and year closing',
    sub: 'Full audit trail for amendments · a separate database per office',
  },
  // Wathiqa (src/content/wathiqa.ts): its own mark, with Genoa Systems beside it.
  {
    file: 'og-wathiqa-ar', lang: 'ar', accent: '#7aa2ff', mark: 'wathiqa',
    kicker: 'وثيقة · الأرشيف الإلكتروني العربي',
    title: 'مسح الكتب وقراءة نصها العربي، والصادر والوارد، والبحث بكلمة من داخل الكتاب',
    sub: 'للدوائر الحكومية والشركات · يعمل دون إنترنت · نسخة الحاسوب الواحد ونسخة الشبكة',
  },
  {
    file: 'og-wathiqa-en', lang: 'en', accent: '#7aa2ff', mark: 'wathiqa',
    kicker: 'Wathiqa · The Arabic electronic archive',
    title: 'Scanning and Arabic text reading, incoming and outgoing letters, search inside every letter',
    sub: 'For departments and companies · works offline · Standalone and Network editions',
  },
  // Academic Accountant (src/content/academic-accountant.ts): the office's own colours and name, not Genoa's.
  {
    file: 'og-academic-accountant-ar', lang: 'ar', theme: 'aa',
    kicker: 'خبراء المحاسبة والمالية · بغداد – المنصور',
    title: 'المحاسب الأكاديمي: خدمات محاسبية ومالية وتدريب في بغداد',
    sub: 'تدقيق · استشارة · أنظمة — خبرة أكثر من 15 سنة في مجال المحاسبة',
  },
  {
    file: 'og-academic-accountant-en', lang: 'en', theme: 'aa',
    kicker: 'Accounting and finance experts · Al-Mansour, Baghdad',
    title: 'Academic Accountant: accounting, finance and training in Baghdad',
    sub: 'Audit · advice · systems — more than 15 years in accounting',
  },
  {
    file: 'og-academic-accountant-services-ar', lang: 'ar', theme: 'aa',
    kicker: 'بغداد – المنصور',
    title: 'الخدمات المحاسبية والمالية والتدقيق',
    sub: 'تنظيم الحسابات · التدقيق والتقارير · الموازنات والضريبة والكلفة · الأنظمة المحاسبية',
  },
  {
    file: 'og-academic-accountant-services-en', lang: 'en', theme: 'aa',
    kicker: 'Al-Mansour, Baghdad',
    title: 'Accounting, audit and financial advisory services',
    sub: 'Bookkeeping · audit and reports · budgets, tax and cost · accounting systems',
  },
];
const only = process.argv.slice(2);
const selected = only.length ? cards.filter((c) => only.some((o) => c.file.includes(o))) : cards;
if (only.length && !selected.length) throw new Error(`No share image matches ${only.join(', ')}`);

// Academic Accountant: navy (#012C56) with gold (#B79244), white title; its logo in a gold ring when the file exists.
const aaHtml = (c) => `<!doctype html><html lang="${c.lang}" dir="${c.lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>${faces}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:P,sans-serif;background:#012c56;color:#fff;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(900px 500px at ${c.lang === 'ar' ? '0%' : '100%'} 0%, #b7924433, transparent 60%)}
.bar{position:absolute;inset-block:0;inset-inline-start:0;width:18px;background:#b79244}
.wrap{position:absolute;inset:70px 90px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:22px;font-size:30px;font-weight:700}
.brand img{width:132px;height:132px;border-radius:50%;object-fit:cover}
.brand .ar{font-size:38px}
.kicker{margin-top:${aaLogo ? 34 : 56}px;font-size:28px;font-weight:700;color:#d9c274}
h1{margin-top:14px;font-size:${c.lang === 'ar' ? 56 : 54}px;line-height:1.25;font-weight:700;max-width:1020px}
.sub{margin-top:auto;font-size:26px;color:#d5dceb;border-top:2px solid #b79244;padding-top:18px}
</style></head><body><div class="bg"></div><div class="bar"></div><div class="wrap">
<div class="brand">${aaLogo ? `<img src="${aaLogo}" alt="">` : ''}<span class="${c.lang === 'ar' ? 'ar' : ''}">${c.lang === 'ar' ? 'المحاسب الأكاديمي' : 'Academic Accountant'}</span></div>
<div class="kicker">${c.kicker}</div><h1>${c.title}</h1><div class="sub">${c.sub}</div></div></body></html>`;

const ogHtml = (c) => `<!doctype html><html lang="${c.lang}" dir="${c.lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>${faces}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:P,sans-serif;background:#0c1626;color:#fff;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(900px 500px at ${c.lang === 'ar' ? '0%' : '100%'} 0%, ${c.accent}33, transparent 60%)}
.bar{position:absolute;inset-block:0;inset-inline-start:0;width:18px;background:${c.accent}}
.wrap{position:absolute;inset:70px 90px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700;direction:ltr;align-self:flex-start}
.brand svg{width:64px;height:64px}
.kicker{margin-top:56px;font-size:30px;font-weight:700;color:${c.accent}}
h1{margin-top:14px;font-size:${c.lang === 'ar' ? 58 : 56}px;line-height:1.25;font-weight:700;max-width:1000px}
.sub{margin-top:auto;font-size:28px;color:#c9d2e3}
</style></head><body><div class="bg"></div><div class="bar"></div><div class="wrap">
<div class="brand">${c.mark === 'wathiqa' ? `${wathiqaMark}<span>${c.lang === 'ar' ? 'وثيقة' : 'Wathiqa'} · Genoa Systems</span>` : `${logo}<span>Genoa Systems</span>`}</div>
<div class="kicker">${c.kicker}</div><h1>${c.title}</h1><div class="sub">${c.sub}</div></div></body></html>`;

/** An ICO file holding PNG images (supported by every current browser): 6-byte header, 16-byte entries, then data. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(([size, png]) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map(([, png]) => png)]);
}

const browser = await chromium.launch();
try {
  mkdirSync(pub('og'), { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const c of selected) {
    await page.setContent(c.theme === 'aa' ? aaHtml(c) : ogHtml(c), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: pub(`og/${c.file}.png`), type: 'png' });
    console.log('wrote', `public/og/${c.file}.png`);
  }
  // A filtered run (`npm run og -- <name>`) renders only the chosen share images: icons and favicon stay as they are.
  if (!only.length) {
    for (const [file, size, svg] of [['logo-512.png', 512, logo], ['apple-touch-icon.png', 180, logo], ['favicon-32.png', 32, favicon]]) {
      const p = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
      await p.setContent(`<html><body style="margin:0;background:transparent">${sized(svg, size)}</body></html>`);
      await p.screenshot({ path: pub(file), omitBackground: true });
      await p.close();
      console.log('wrote', `public/${file}`);
    }
    // favicon.ico for browsers and tools that ask for /favicon.ico: 16, 32 and 48px PNGs from favicon.svg in one ICO.
    const pngs = [];
    for (const size of [16, 32, 48]) {
      const p = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
      await p.setContent(`<html><body style="margin:0;background:transparent">${sized(favicon, size)}</body></html>`);
      pngs.push([size, await p.screenshot({ omitBackground: true })]);
      await p.close();
    }
    writeFileSync(pub('favicon.ico'), ico(pngs));
    console.log('wrote', 'public/favicon.ico');
  }
} finally {
  await browser.close();
}
