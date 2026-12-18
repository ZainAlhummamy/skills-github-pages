// Post-build SEO/GEO checks over dist/. Runs automatically after `npm run build`.
// Fails the build on hard errors (missing H1, duplicate titles, broken internal
// links, invalid JSON-LD, missing hreflang twin ...). Prints warnings for soft issues.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { builtPages, fingerprint } from './lib/page-fingerprint.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const toUrlPath = (f) => '/' + relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/');

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[1] ?? m[2] ?? m[3]) : undefined;
};
const metaContent = (html, key, val) => {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find((t) => attr(t, key) === val);
  return tag ? attr(tag, 'content') : undefined;
};

const pages = new Map();
let siteOrigin;
// JSON-LD entities by @id and page language: the url each page gives it, and the first page that did.
const entityUrls = new Map();
// JSON-LD @id -> its @type and the first page that defined it: one @id must name one kind of thing on every page.
const entityTypes = new Map();

for (const file of htmlFiles) {
  const p = toUrlPath(file);
  const html = readFileSync(file, 'utf8');
  if (p === '/' || p === '/404.html') continue; // redirect + error page
  const titleM = html.match(/<title>([^<]*)<\/title>/);
  const title = titleM ? decode(titleM[1]) : undefined;
  const description = metaContent(html, 'name', 'description');
  const h1s = (html.match(/<h1\b/gi) ?? []).length;
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
  const lang = attr(htmlTag, 'lang');
  const dir = attr(htmlTag, 'dir');
  const links = html.match(/<link\b[^>]*>/gi) ?? [];
  const canonical = links.map((l) => (attr(l, 'rel') === 'canonical' ? attr(l, 'href') : undefined)).find(Boolean);
  const hreflangs = Object.fromEntries(
    links.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang')).map((l) => [attr(l, 'hreflang'), attr(l, 'href')]),
  );
  pages.set(p, { title, description, canonical, hreflangs, lang, html });

  if (!title) err(p, 'missing <title>');
  else if (title.length < 25 || title.length > 70) warn(p, `title length ${title.length}: "${title}"`);
  if (!description) err(p, 'missing meta description');
  else if (description.length < 90 || description.length > 175) warn(p, `description length ${description.length}`);
  if (h1s !== 1) err(p, `expected exactly 1 <h1>, found ${h1s}`);
  const expectedLang = p.split('/')[1];
  if (lang !== expectedLang) err(p, `<html lang="${lang}"> but path is /${expectedLang}/`);
  if (dir !== (expectedLang === 'ar' ? 'rtl' : 'ltr')) err(p, `wrong dir="${dir}"`);
  if (!canonical || !/^https?:\/\//.test(canonical)) err(p, `canonical missing or not absolute: ${canonical}`);
  else {
    const u = new URL(canonical);
    siteOrigin ??= u.origin;
    if (u.pathname !== p) err(p, `canonical path ${u.pathname} != page path`);
  }
  for (const hl of ['ar', 'en', 'x-default']) if (!hreflangs[hl]) err(p, `missing hreflang ${hl}`);
  if (hreflangs[expectedLang] !== canonical) err(p, `self hreflang (${hreflangs[expectedLang]}) != canonical`);
  for (const [k, v] of [
    ['og:title', metaContent(html, 'property', 'og:title')],
    ['og:description', metaContent(html, 'property', 'og:description')],
    ['og:image', metaContent(html, 'property', 'og:image')],
    ['og:url', metaContent(html, 'property', 'og:url')],
    ['twitter:card', metaContent(html, 'name', 'twitter:card')],
    ['twitter:image', metaContent(html, 'name', 'twitter:image')],
  ]) {
    if (!v) err(p, `missing ${k}`);
  }
  const ogImage = metaContent(html, 'property', 'og:image');
  if (ogImage && !existsSync(join(dist, new URL(ogImage).pathname))) err(p, `og:image file not found: ${ogImage}`);

  for (const img of html.match(/<img\b[^>]*>/gi) ?? []) {
    const alt = attr(img, 'alt');
    if (!alt || !alt.trim()) err(p, `<img> without alt: ${img.slice(0, 80)}`);
    if (!attr(img, 'width') || !attr(img, 'height')) warn(p, `<img> without width/height`);
  }

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!blocks.length) err(p, 'no JSON-LD');
  const types = new Set();
  const definedHere = new Set();
  for (const b of blocks) {
    try {
      const data = JSON.parse(b);
      for (const n of data['@graph'] ?? [data]) {
        [].concat(n['@type']).forEach((t) => types.add(t));
        // @id collisions: a node defined twice on one page, or one @id given different types on different pages.
        if (n['@id']) {
          if (definedHere.has(n['@id'])) err(p, `JSON-LD @id ${n['@id']} is defined more than once`);
          definedHere.add(n['@id']);
          const type = [].concat(n['@type']).sort().join(',');
          const seen = entityTypes.get(n['@id']);
          if (!seen) entityTypes.set(n['@id'], { type, page: p });
          else if (seen.type !== type) err(p, `JSON-LD @id ${n['@id']} is ${type} here but ${seen.type} on ${seen.page}`);
        }
        if (n['@id'] && n.url) {
          const key = `${n['@id']} (${lang} pages)`;
          const urls = entityUrls.get(key) ?? new Map();
          if (!urls.has(n.url)) urls.set(n.url, p);
          entityUrls.set(key, urls);
        }
        // A product's url is its page in the language of the page it is described on.
        if ([].concat(n['@type']).includes('SoftwareApplication') && n.url && !new URL(n.url).pathname.startsWith(`/${lang}/`)) {
          err(p, `SoftwareApplication ${n['@id']} url ${n.url} is not a /${lang}/ page`);
        }
      }
    } catch (e) {
      err(p, `invalid JSON-LD: ${e.message}`);
    }
  }
  const depth = p.split('/').filter(Boolean).length;
  for (const t of ['Organization', 'WebSite']) if (!types.has(t)) err(p, `JSON-LD missing ${t}`);
  if (depth > 1 && !types.has('BreadcrumbList')) err(p, 'JSON-LD missing BreadcrumbList');
  if (/\/(companies|government|wathiqa)\//.test(p) && !types.has('SoftwareApplication')) err(p, 'JSON-LD missing SoftwareApplication');
  if (/\/faq\/$/.test(p) && !types.has('FAQPage')) err(p, 'JSON-LD missing FAQPage');
  // Academic Accountant pages: the office's own node, never a product's; the hub carries its FAQ.
  if (/^\/(ar|en)\/academic-accountant\//.test(p)) {
    if (!types.has('AccountingService')) err(p, 'JSON-LD missing the Academic Accountant node (AccountingService)');
    if (types.has('SoftwareApplication')) err(p, 'JSON-LD: a SoftwareApplication node on an Academic Accountant page');
    if (/academic-accountant\/$/.test(p) && !types.has('FAQPage')) err(p, 'JSON-LD missing FAQPage');
  }

  // Internal links
  for (const m of html.matchAll(/\shref="(\/[^"#?]*)/g)) {
    const href = m[1];
    const target = href.endsWith('/') ? join(dist, href, 'index.html') : join(dist, href);
    if (!existsSync(target)) err(p, `broken internal link ${href}`);
  }
  for (const m of html.matchAll(/\ssrc="(\/[^"#?]*)/g)) {
    if (!existsSync(join(dist, m[1]))) err(p, `missing asset ${m[1]}`);
  }
}

// Uniqueness across the whole site
const dupes = (key) => {
  const seen = new Map();
  for (const [p, d] of pages) {
    if (!d[key]) continue;
    if (seen.has(d[key])) err(p, `duplicate ${key} (also on ${seen.get(d[key])})`);
    else seen.set(d[key], p);
  }
};
dupes('title');
dupes('description');

// One entity, one URL per language: an @id names the same thing on every page, so its url must not change from page
// to page within a language, or search engines and assistants get two addresses for one company or product. (The
// company's url is the site root in both languages; a product's is its page in the page's language.)
for (const [id, urls] of entityUrls) {
  if (urls.size > 1) err(id, `JSON-LD url differs across pages: ${[...urls].map(([u, p]) => `${u} (on ${p})`).join(', ')}`);
}

// hreflang reciprocity
for (const [p, d] of pages) {
  for (const [hl, href] of Object.entries(d.hreflangs)) {
    if (hl === 'x-default' || !href) continue;
    const twin = pages.get(new URL(href).pathname);
    if (!twin) err(p, `hreflang ${hl} points to missing page ${href}`);
    else if (twin.hreflangs[d.lang] !== d.canonical) err(p, `hreflang ${hl} twin does not link back`);
  }
}

// Site files
for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'favicon.svg']) {
  if (!existsSync(join(dist, f))) err('/', `missing ${f}`);
}
if (existsSync(join(dist, 'sitemap.xml'))) {
  const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  for (const p of pages.keys()) if (!sm.includes(`${siteOrigin}${p}</loc>`)) err('/sitemap.xml', `missing ${p}`);
  const locs = (sm.match(/<loc>/g) ?? []).length;
  if (locs !== pages.size) err('/sitemap.xml', `has ${locs} URLs, site has ${pages.size} pages`);
}
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!/^Sitemap: https?:\/\//m.test(robots)) err('/robots.txt', 'no absolute Sitemap line');

// Placeholders still in use (the values src/config/site.ts falls back to)
const PLACEHOLDER = { siteUrl: 'https://genoa-systems.example', email: 'info@genoa-systems.example' };
const all = htmlFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
const placeholderNotes = [];
if (all.includes(`href="${PLACEHOLDER.siteUrl}/`)) placeholderNotes.push(`SITE_URL is a placeholder (${PLACEHOLDER.siteUrl})`);
if (all.includes(PLACEHOLDER.email)) placeholderNotes.push(`CONTACT_EMAIL is a placeholder (${PLACEHOLDER.email})`);
if (all.includes('content="noindex, nofollow"')) placeholderNotes.push('SITE_NOINDEX=true: STAGING build, search engines are blocked (unset it for production)');

// Wathiqa (docs/superpowers/specs/2026-12-01-wathiqa-product-design.md): the owner's rules of 1 Dec 2026 as checks.
{
  const WQ_SLUGS = ['', 'incoming-outgoing', 'arabic-ocr', 'search', 'referrals', 'permissions', 'backup-audit', 'faq'];
  const NETWORK_BADGE = { ar: 'نسخة الشبكة', en: 'Network edition' };
  const mainText = (html) =>
    decode(
      (html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '')
        .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' '),
    );
  const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const readDist = (rel) => (existsSync(join(dist, rel)) ? readFileSync(join(dist, rel), 'utf8') : '');

  // Fingerprint and face login are left out everywhere (owner, 1 Dec 2026): pages, JSON-LD, llms files.
  const BIOMETRIC = /بصمة|fingerprint|windows hello/i;
  for (const f of [...htmlFiles, join(dist, 'llms.txt'), join(dist, 'llms-full.txt')]) {
    if (existsSync(f) && BIOMETRIC.test(readFileSync(f, 'utf8'))) err(toUrlPath(f), 'no-biometrics: mentions fingerprint or face (Windows Hello) login');
  }

  for (const lang of ['ar', 'en']) {
    for (const slug of WQ_SLUGS) {
      const rel = join(lang, 'wathiqa', slug, 'index.html');
      const page = `/${lang}/wathiqa/${slug ? `${slug}/` : ''}`;
      const html = readDist(rel);
      if (!html) {
        err(page, 'wathiqa-pages: page missing');
        continue;
      }
      const text = mainText(html);
      // Wathiqa is Genoa Systems' product only, not Academic Accountant's.
      if (/المحاسب الأكاديمي|Academic Accountant/.test(text)) err(page, 'wathiqa-not-aa: names Academic Accountant');
      if (jsonLd(html).some((b) => b.includes('#academic-accountant'))) err(page, 'wathiqa-not-aa: Academic Accountant in its JSON-LD');
      // Arabic pages call the product «وثيقة»: a Latin brand inside an Arabic sentence is reordered by right-to-left text.
      if (lang === 'ar' && /\bWathiqa\b/.test(text)) err(page, 'wathiqa-arabic-name: Latin "Wathiqa" in an Arabic page');
    }
    const overview = readDist(join(lang, 'wathiqa', 'index.html'));
    if (overview) {
      const node = jsonLd(overview)
        .flatMap((b) => JSON.parse(b)['@graph'] ?? [])
        .find((n) => String(n['@id'] ?? '').endsWith('#software-wathiqa'));
      if (!node) err(`/${lang}/wathiqa/`, 'wathiqa-node: no #software-wathiqa SoftwareApplication');
      else {
        if (!node.operatingSystem) err(`/${lang}/wathiqa/`, 'wathiqa-node: no operatingSystem');
        if (!String(node.creator?.['@id'] ?? '').endsWith('/#organization')) err(`/${lang}/wathiqa/`, 'wathiqa-node: creator is not Genoa Systems');
      }
    }
  }
  // Wathiqa across the site: the company's description, the menu, the home page, the contact form and llms.txt.
  const INTRO = { ar: 'Genoa Systems شركة عراقية لبرمجيات المحاسبة', en: 'Genoa Systems is an Iraqi accounting-software company' };
  const WQ_NAME = { ar: 'وثيقة', en: 'Wathiqa' };
  for (const lang of ['ar', 'en']) {
    const home = readDist(join(lang, 'index.html'));
    const org = jsonLd(home)
      .flatMap((b) => JSON.parse(b)['@graph'] ?? [])
      .find((n) => n['@type'] === 'Organization');
    const description = String(org?.description ?? '');
    if (!description.includes(WQ_NAME[lang])) err(`/${lang}/`, 'wathiqa-org: the Organization description does not name Wathiqa');
    if (!description.startsWith(INTRO[lang])) err(`/${lang}/`, 'wathiqa-org: the Organization description no longer starts with the company introduction');
    const homeMain = home.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '';
    for (const slug of WQ_SLUGS.filter((x) => x !== 'faq')) {
      const href = `/${lang}/wathiqa/${slug ? `${slug}/` : ''}`;
      if (!homeMain.includes(`href="${href}"`)) err(`/${lang}/`, `wathiqa-home: no link to ${href}`);
    }
    if (!/<option value="wathiqa"/.test(readDist(join(lang, 'contact', 'index.html')))) err(`/${lang}/contact/`, 'wathiqa-contact: no Wathiqa choice in the form');
  }
  for (const f of htmlFiles) {
    const p = toUrlPath(f);
    const lang = p.split('/')[1];
    if (!['ar', 'en'].includes(lang)) continue;
    const header = readFileSync(f, 'utf8').match(/<header class="site-header"[\s\S]*?<\/header>/)?.[0] ?? '';
    if (!header.includes(`href="/${lang}/wathiqa/"`)) err(p, 'wathiqa-nav: the header has no Wathiqa link');
  }
  if (!/\n## Wathiqa/.test(readDist('llms.txt'))) err('/llms.txt', 'wathiqa-llms: no Wathiqa section');
  // Real screenshots of Wathiqa (from the owner's promo video, demo data): three distinct screens, described in both languages.
  const shots = JSON.parse(readFileSync(join(root, 'src/content/screenshots.json'), 'utf8'));
  const sizes = new Set();
  for (const key of ['wathiqa-incoming-outgoing', 'wathiqa-arabic-ocr', 'wathiqa-search']) {
    const shot = shots[key];
    if (!shot) {
      err('src/content/screenshots.json', `wathiqa-shots: no real screenshot ${key}`);
      continue;
    }
    if (!shot.alt?.ar || !shot.alt?.en) err('src/content/screenshots.json', `wathiqa-shots: ${key} has no Arabic and English description`);
    const file = join(dist, shot.src);
    if (existsSync(file)) sizes.add(statSync(file).size);
  }
  if (sizes.size && sizes.size < 3) err('src/content/screenshots.json', 'wathiqa-shots: two Wathiqa screenshots are the same image');
  // Final review fixes (1 Dec 2026).
  const linkText = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  const REFERRALS_LINE = { ar: '- الإحالات والبريد الداخلي (نسخة الشبكة):', en: '- Referrals and internal mail (Network edition):' };
  for (const lang of ['ar', 'en']) {
    // The Network badge sits on the referrals entry itself: its card on the overview, its link in the home section.
    const overview = readDist(join(lang, 'wathiqa', 'index.html'));
    const at = overview.indexOf(`href="/${lang}/wathiqa/referrals/"`);
    const card = at < 0 ? '' : overview.slice(overview.lastIndexOf('<li', at), overview.indexOf('</li>', at));
    if (!card.includes('class="badge-network"')) err(`/${lang}/wathiqa/`, 'wathiqa-network-label: the referrals card has no Network edition badge');
    const home = readDist(join(lang, 'index.html'));
    const homeLink = home.match(new RegExp(`<a href="/${lang}/wathiqa/referrals/"[^>]*>[\\s\\S]*?</a>`))?.[0] ?? '';
    if (!homeLink.includes('class="badge-network"')) err(`/${lang}/`, 'wathiqa-network-label: the home referrals link has no Network edition badge');
    if (!readDist('llms-full.txt').includes(REFERRALS_LINE[lang])) err('/llms-full.txt', `wathiqa-network-label: no "${REFERRALS_LINE[lang]}" line`);

    // The duplicate warning is about the letter's own number and date; a repeated register number is refused.
    const reg = mainText(readDist(join(lang, 'wathiqa', 'incoming-outgoing', 'index.html')));
    const DUP = { ar: 'برقم الكتاب وتاريخه نفسيهما', en: 'same letter number and date' };
    const WRONG = { ar: 'مع تحذير عند التكرار', en: 'with a duplicate warning' };
    if (!reg.includes(DUP[lang])) err(`/${lang}/wathiqa/incoming-outgoing/`, 'wathiqa-duplicate: the warning is not said to be about the letter number and date');
    if (reg.includes(WRONG[lang])) err(`/${lang}/wathiqa/incoming-outgoing/`, 'wathiqa-duplicate: the register number is said to bring a duplicate warning');

    // A Wathiqa visitor's way in: WhatsApp messages about Wathiqa, a trial link on every page, no Genoa security page.
    for (const slug of WQ_SLUGS) {
      const page = `/${lang}/wathiqa/${slug ? `${slug}/` : ''}`;
      const html = readDist(join(lang, 'wathiqa', slug, 'index.html'));
      const texts = [...html.matchAll(/href="https:\/\/wa\.me\/\d+\?text=([^"]*)"/g)].map((m) => decodeURIComponent(decode(m[1])));
      if (texts.some((x) => x.includes('Genoa'))) err(page, 'wathiqa-contact: a WhatsApp message about Genoa');
      if (!texts.some((x) => x.includes(WQ_NAME[lang]))) err(page, 'wathiqa-contact: no WhatsApp trial link');
      if ((html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '').includes(`href="/${lang}/security-backups/"`)) err(page, 'wathiqa-contact: links the Genoa security page');
    }
    const contactAnswer = linkText(readDist(join(lang, 'contact', 'index.html')).match(/<p class="answer"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '');
    if (!contactAnswer.split('.')[0].includes(WQ_NAME[lang])) err(`/${lang}/contact/`, 'wathiqa-contact: the answer\'s first sentence does not name Wathiqa');

    // The about page's "what does Genoa Systems offer?" section names Wathiqa.
    const about = readDist(join(lang, 'about', 'index.html'));
    const OFFER = { ar: 'ماذا تقدّم Genoa Systems؟', en: 'What does Genoa Systems offer?' };
    const from = about.indexOf(OFFER[lang]);
    const offer = from < 0 ? '' : about.slice(from, about.indexOf('<h2', from + 1));
    if (!offer.includes(WQ_NAME[lang])) err(`/${lang}/about/`, 'wathiqa-about: the "what does Genoa Systems offer?" section does not name Wathiqa');
  }
  for (const f of htmlFiles) {
    const p = toUrlPath(f);
    const html = readFileSync(f, 'utf8');
    // The footer line: no sentence that names Academic Accountant may name Wathiqa (owner, 1 Dec 2026: not its product).
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
    const tagline = linkText(footer.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)?.[1] ?? '');
    if (tagline.split('.').some((x) => /المحاسب الأكاديمي|Academic Accountant/.test(x) && /وثيقة|Wathiqa/.test(x))) {
      err(p, 'wathiqa-not-aa: the footer names Wathiqa in a sentence about Academic Accountant');
    }
    // Arabic link text names the product «وثيقة» in guillemets (bare, it reads as the common noun «a document»); the
    // header's two-line link is the one exception.
    if (p.startsWith('/ar/')) {
      for (const m of html.matchAll(/<a\b([^>]*)href="\/ar\/wathiqa\/[^"]*"([^>]*)>([\s\S]*?)<\/a>/g)) {
        const t = linkText(m[3]);
        if (/nav-two-line/.test(m[1] + m[2])) continue;
        if (t.includes('وثيقة') && !t.includes('«وثيقة»')) err(p, `wathiqa-arabic-name: link text "${t}" without «»`);
      }
    }
  }
}

// dist/_headers as Cloudflare Pages and Netlify read it: rules, each a URL pattern followed by its indented
// "Name: value" lines. Checked one rule at a time, so one rule's headers never stand in for another's.
const headerRules = [];
if (existsSync(join(dist, '_headers'))) {
  for (const line of readFileSync(join(dist, '_headers'), 'utf8').split('\n')) {
    if (/^\s*(#|$)/.test(line)) continue;
    if (/^\S/.test(line)) headerRules.push({ pattern: line.trim(), headers: [] });
    else if (headerRules.length) {
      const m = line.match(/^\s+([^:]+):\s*(.*)$/);
      if (m) headerRules.at(-1).headers.push([m[1].trim().toLowerCase(), m[2].trim()]);
    }
  }
}
const sendsNoindex = (rule) => rule.headers.some(([name, value]) => name === 'x-robots-tag' && /\b(noindex|none)\b/i.test(value));
// One rule per pattern: a host may keep only one of two rules with the same pattern, dropping the other's headers.
{
  const seen = new Set();
  for (const { pattern } of headerRules) {
    if (seen.has(pattern)) err('/_headers', `${pattern} has more than one rule; put its headers in one`);
    seen.add(pattern);
  }
}

// Cloudflare's own addresses for the site (its production and preview deployments) copy the real domain: _headers must
// keep them out of search (DEPLOY.md, "Duplicate addresses").
for (const host of ['https://:project.pages.dev/*', 'https://:version.:project.pages.dev/*']) {
  if (!headerRules.some((r) => r.pattern === host && sendsNoindex(r))) err('/_headers', `no X-Robots-Tag: noindex for ${host}`);
}

// A staging build (SITE_NOINDEX=true) lets crawlers in, so they read the noindex on every page and in every response's
// X-Robots-Tag and drop the staging URLs they saw before; "Disallow: /" in robots.txt would hide the noindex from them.
if (all.includes('content="noindex, nofollow"')) {
  if (/^Disallow:\s*\/\s*$/m.test(robots)) err('/robots.txt', 'staging build disallows crawling, so crawlers never see the noindex');
  if (!headerRules.some((r) => r.pattern === '/*' && sendsNoindex(r))) err('/_headers', 'staging build sends no X-Robots-Tag: noindex for /*');
}

// Production guard (DEPLOY.md, "Production builds"). On Cloudflare Pages' production branch (CF_PAGES_BRANCH=main), or
// with PRODUCTION=true (any case; 1 and yes too), what is only a note for a preview build fails the build, so the site
// can never be launched with placeholders, the staging switch, or pages hidden from search. Preview builds are unchanged.
const env = (key) => (process.env[key] ?? '').trim();
const production = env('CF_PAGES_BRANCH') === 'main' || /^(true|1|yes)$/i.test(env('PRODUCTION'));
if (production) {
  const fail = (msg) => err('production build', msg);
  // Names reserved for examples and tests (RFC 2606, 6761): never a real address, for the site or for e-mail.
  const reserved = (host) => host === 'localhost' || /\.(example|test|invalid|localhost)$/i.test(host);
  // Cloudflare's own *.pages.dev addresses are not the production site either. (The production address is
  // https://site.genoasystem.com, the owner's decision of 11 Nov 2026; see DEPLOY.md.)
  const notProductionHost = (host) => reserved(host) || host.endsWith('.pages.dev');

  const siteUrl = env('SITE_URL');
  if (!siteUrl) fail('SITE_URL is not set');
  else {
    let host;
    try {
      host = new URL(siteUrl).hostname;
    } catch {
      fail(`SITE_URL is not a URL: ${siteUrl}`);
    }
    if (siteUrl.endsWith('/')) fail(`SITE_URL ends with a slash: ${siteUrl} (give the origin alone, e.g. https://www.example.iq)`);
    if (siteUrl.replace(/\/$/, '') === PLACEHOLDER.siteUrl) fail(`SITE_URL is the placeholder ${PLACEHOLDER.siteUrl}`);
    else if (host && notProductionHost(host)) fail(`SITE_URL host ${host} is not a production address`);
  }

  // The phone and WhatsApp number is fixed in src/config/site.ts (mainPhone), not a build variable.

  const email = env('CONTACT_EMAIL');
  const emailHost = email.split('@')[1] ?? '';
  if (!email) fail('CONTACT_EMAIL is not set');
  else if (email === PLACEHOLDER.email) fail(`CONTACT_EMAIL is the placeholder ${PLACEHOLDER.email}`);
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) fail(`CONTACT_EMAIL is not an e-mail address: ${email}`);
  else if (reserved(emailHost)) fail(`CONTACT_EMAIL is at ${emailHost}, a name reserved for examples and tests`);

  if (env('SITE_NOINDEX')) fail(`SITE_NOINDEX is set ("${env('SITE_NOINDEX')}"): it hides the site from search; remove it from the production environment`);

  // No page hidden from search, by its meta tag or by a header for every host. The 404 page is noindex on purpose; a
  // header rule for one host (the *.pages.dev addresses in public/_headers) leaves the production host alone.
  const hidden = htmlFiles
    .map((f) => [toUrlPath(f), metaContent(readFileSync(f, 'utf8'), 'name', 'robots') ?? ''])
    .filter(([p, robots]) => p !== '/404.html' && /\b(noindex|none)\b/i.test(robots));
  if (hidden.length) fail(`${hidden.length} page(s) carry robots noindex, e.g. ${hidden.slice(0, 3).map(([p, r]) => `${p} ("${r}")`).join(', ')}`);
  for (const rule of headerRules) {
    if (rule.pattern.startsWith('/') && sendsNoindex(rule)) fail(`_headers sends X-Robots-Tag noindex for ${rule.pattern} on every host`);
  }
}

// Content dates (src/content/page-dates.json): the sitemap's <lastmod> and each page's dateModified say when its text
// last changed. A page whose text no longer matches its recorded fingerprint still shows its old date until
// `npm run dates` records the change.
const datesFile = join(root, 'src/content/page-dates.json');
const dates = existsSync(datesFile) ? JSON.parse(readFileSync(datesFile, 'utf8')) : {};
const undated = [...builtPages(dist)]
  .filter(([p, file]) => dates[p]?.hash !== fingerprint(readFileSync(file, 'utf8')))
  .map(([p]) => p);
if (undated.length) {
  warn('src/content/page-dates.json', `${undated.length} page(s) changed since their recorded date, or have none: run \`npm run dates\`, rebuild and commit it (${undated.slice(0, 4).join(', ')}${undated.length > 4 ? ', …' : ''})`);
}

// Facts only the owner can give (see OWNER-TODO.md). Notes, not failures: the site is correct without them.
const ownerNotes = [];
{
  const home = readFileSync(join(dist, 'en/index.html'), 'utf8');
  const graph = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph'] ?? []);
  const org = graph.find((n) => n['@type'] === 'Organization') ?? {};
  if (!org.address?.addressLocality) ownerNotes.push('the company\'s city (src/config/site.ts, city)');
  if (!org.sameAs?.length) ownerNotes.push('official LinkedIn / Facebook / Google Business Profile URLs (src/config/site.ts, sameAs)');
  const software = readFileSync(join(dist, 'en/companies/index.html'), 'utf8');
  if (!software.includes('"operatingSystem"')) ownerNotes.push('the deployment model, for SoftwareApplication.operatingSystem (src/lib/seo.ts)');
  const placeholders = htmlFiles.filter((f) => readFileSync(f, 'utf8').includes('src="/placeholders/')).map(toUrlPath);
  if (placeholders.length) ownerNotes.push(`real screenshots for ${placeholders.join(', ')}`);
  // Academic Accountant (src/content/academic-accountant.ts): what only Zain can give.
  const aaHub = join(dist, 'en/academic-accountant/index.html');
  if (existsSync(aaHub)) {
    const aaHtml = readFileSync(aaHub, 'utf8');
    const aa = [...aaHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap((m) => JSON.parse(m[1])['@graph'] ?? [])
      .find((n) => [].concat(n['@type']).includes('AccountingService')) ?? {};
    if (!aa.logo) ownerNotes.push('Academic Accountant logo (src/assets/academic-accountant/logo.jpg, then npm run og -- academic-accountant)');
    if (!aaHtml.includes('href="https://wa.me/')) ownerNotes.push('Academic Accountant: which phone number is on WhatsApp (aaOffice.whatsapp, src/content/academic-accountant.ts)');
  }
  // Every other Academic Accountant point (relationship to Genoa Systems, profiles, training, …) is a TODO(Zain) in src/.
  const zain = walk(join(root, 'src'))
    .filter((f) => /\.(ts|astro|md|css)$/.test(f))
    .map((f) => [relative(root, f), (readFileSync(f, 'utf8').match(/TODO\(Zain\)/g) ?? []).length])
    .filter(([, n]) => n);
  if (zain.length) ownerNotes.push(`TODO(Zain) left: ${zain.map(([f, n]) => `${f} (${n})`).join(', ')}`);
}

console.log(`\nchecked ${pages.size} pages (${[...pages.keys()].filter((p) => p.startsWith('/ar/')).length} Arabic, ${[...pages.keys()].filter((p) => p.startsWith('/en/')).length} English)`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ` + warnings.join('\n  '));
if (placeholderNotes.length) console.log(`\nBefore launch, set: \n  ` + placeholderNotes.join('\n  '));
if (ownerNotes.length) console.log(`\nOwner TODO (OWNER-TODO.md): \n  ` + ownerNotes.join('\n  '));
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\nAll SEO checks passed.');
