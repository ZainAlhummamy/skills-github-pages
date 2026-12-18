/**
 * Content contract shared by every page template.
 *
 * All marketing copy lives in typed data modules under src/content/.
 * Pages, JSON-LD, sitemap, llms.txt and llms-full.txt are all generated
 * from these objects, so a fact changed here changes everywhere.
 *
 * Writing rules (apply to every string):
 * - No client names, no numbers about customers/users/installs, no testimonials.
 * - No prices, no certifications, no claims of official approval.
 * - Plain text only. No HTML, no Markdown. Paragraphs are separate array items.
 */

export type Lang = 'ar' | 'en';
export const LANGS: Lang[] = ['ar', 'en'];

/** A value provided in both languages. */
export type L<T = string> = Record<Lang, T>;

export interface Faq {
  /** A real buyer question, phrased the way a person would type it into Google or an AI assistant. */
  q: string;
  /** A direct, factual answer. First sentence answers the question on its own. Paragraphs as array items. */
  a: string[];
}

export interface Section {
  /** H2 text. Prefer question-shaped or clearly descriptive headings. */
  heading: string;
  /** Paragraphs. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
}

export interface KeyFact {
  label: string;
  value: string;
}

/** Fields shared by every page for SEO. */
export interface PageMeta {
  /** <title>. Unique across the site. Aim for 30-60 characters. Brand suffix is NOT added automatically. */
  title: string;
  /** Meta description. Unique across the site. Aim for 110-160 characters. */
  description: string;
  /** The single H1 of the page. */
  h1: string;
}

/** One feature (module) page, e.g. /ar/companies/inventory/ */
export interface FeaturePage extends PageMeta {
  /** Short label for menus, breadcrumbs and cards (2-4 words). */
  navLabel: string;
  /** One sentence for feature cards on the product page. */
  cardSummary: string;
  /**
   * The quotable answer paragraph shown right under the H1.
   * 2-4 plain factual sentences that define the feature in third person and name the product,
   * e.g. "Inventory in Genoa is ...". Must make sense if quoted alone by an AI assistant.
   */
  answer: string;
  /** 3-5 quick facts rendered as a definition list. */
  keyFacts: KeyFact[];
  /** 3-5 body sections, each with its own H2. */
  sections: Section[];
  /** Alt text for the placeholder screenshot. Must say it is a placeholder. */
  screenshotAlt: string;
  /** Caption under the screenshot. Must say it is a placeholder to be replaced with a real screenshot using test data. */
  screenshotCaption: string;
  /** 2-3 feature-specific FAQs. Must not duplicate questions on the product FAQ page. */
  faqs: Faq[];
}

export interface Feature {
  /** URL slug, English, lowercase, hyphenated. */
  slug: string;
  /** Icon key from src/components/Icon.astro */
  icon: IconKey;
  /** True for features that are off by default and enabled per organisation. */
  optional?: boolean;
  /** True for the AI-powered features (shown with an AI badge and gathered in the home page's AI section). */
  ai?: boolean;
  /** True for a feature of the product's Network edition only (shown with a "Network edition" badge and note). */
  network?: boolean;
  /** Slug of a guide (src/content/guides.ts) that explains this feature's subject; linked from the feature page. */
  guide?: string;
  /** Slugs of related features in the same product (2-3), used for internal links. */
  related: string[];
  content: L<FeaturePage>;
}

export interface ProductOverview extends PageMeta {
  /** Product name as written in this language (keep the Latin brand name). */
  productName: string;
  /** Quotable answer paragraph under the H1 (2-4 sentences). */
  answer: string;
  /** The "What is Genoa?" / "What is Genoa Gov?" section. Heading should literally be the question. */
  whatIs: Section;
  /** Who the product is for. */
  whoFor: Section;
  /** Heading + intro paragraph above the module cards. */
  modulesHeading: string;
  modulesIntro: string;
  /** Extra body sections after the module grid (2-4). */
  sections: Section[];
  keyFacts: KeyFact[];
  screenshotAlt: string;
  screenshotCaption: string;
  /** Heading + intro of the short FAQ teaser that links to the full FAQ page. */
  faqTeaserHeading: string;
}

export interface FaqPage extends PageMeta {
  /** Quotable intro paragraph under the H1. */
  answer: string;
  groups: { heading: string; faqs: Faq[] }[];
}

export interface Product {
  id: ProductId;
  /** Brand name, same in both languages: "Genoa", "Genoa Gov" or "Wathiqa". */
  brand: string;
  /**
   * 'accounting': Genoa and Genoa Gov, Academic Accountant's products (its by-line, the home page's product cards and
   * comparison table). 'archive': Wathiqa, Genoa Systems' own product.
   */
  family: 'accounting' | 'archive';
  /** The product with whom it is for: the hero eyebrow, card tags and the footer heading, e.g. «Genoa للشركات». */
  label: L;
  /** Header link: the name over a short "for whom" line. */
  nav: L<{ name: string; sub: string }>;
  /** Screenshot keys shown in the overview page's hero: the front screen over the back one. */
  heroShots: { front: string; back: string };
  /**
   * The box at the end of the overview page that points to another product. Its text is the other product's answer,
   * unless `body` is given (Wathiqa: Genoa's answer names Academic Accountant, which Wathiqa's pages never do).
   */
  crossSell: { to: ProductId; heading: L; body?: L };
  /** The product's promo video, shown under the overview page's hero with VideoObject JSON-LD (src/lib/seo.ts). */
  video?: ProductVideo;
  /** Accent colour of the product's placeholder screenshots. */
  accent: string;
  /** Facts for the product's SoftwareApplication node (src/lib/seo.ts). */
  schema: {
    /** The node's @id is <site>/#software-<idSlug>. */
    idSlug: string;
    /** Other names people search for. */
    alternateName: L<string[]>;
    subCategory: L;
    audience: L;
    /** Only when confirmed (see OWNER-TODO.md for Genoa and Genoa Gov). */
    operatingSystem?: string;
  };
  overview: L<ProductOverview>;
  features: Feature[];
  faq: L<FaqPage>;
}

export type ProductId = 'companies' | 'government' | 'wathiqa';

export interface ProductVideo {
  /** Under public/, e.g. "/video/genoa-promo.mp4": H.264 + AAC MP4 with faststart (see README, "Videos"). */
  src: string;
  /** A frame of the video, same aspect ratio. */
  poster: string;
  width: number;
  height: number;
  /** ISO 8601 duration, e.g. "PT1M36S". */
  duration: string;
  /** The day the video was put on the site (VideoObject uploadDate). */
  uploadDate: string;
  /** Language spoken and shown in the video (BCP 47). */
  inLanguage: string;
  heading: L;
  /** One or two sentences under the heading: what the video shows. Also the VideoObject description. */
  intro: L;
  /** The VideoObject name. */
  name: L;
}

export type IconKey =
  | 'ledger'
  | 'box'
  | 'cart'
  | 'users'
  | 'currency'
  | 'ship'
  | 'stamp'
  | 'history'
  | 'budget'
  | 'cheque'
  | 'calendar'
  | 'book'
  | 'database'
  | 'shield'
  | 'chart'
  | 'standard'
  | 'spark'
  | 'scan'
  | 'support'
  | 'mail'
  | 'search'
  | 'send'
  | 'lock'
  | 'payroll';
