/**
 * Content schema for the "Mobilidade Apps" landing pages (/mobilidade/<slug>).
 *
 * Everything here is plain, serializable data — no JSX, no functions, no
 * Lucide components — because the server page passes the whole object to
 * the client view as a prop. Icons are names (`AppIconName`), resolved in
 * `src/components/sections/app/icons.ts`.
 *
 * A page is: `hero` (fixed) + `sections` (in array order) + `footer`.
 * The section order is data: follow the order of the marketing page in
 * `reference/mobilidade-apps/<slug>/content.md`.
 *
 * Spec: docs/MOBILIDADE-APPS.md. Reference content file: `teorema-op.ts`.
 *
 * The /solucoes landings (src/content/solucoes/) reuse this schema as is.
 */

import type { SolutionSlug } from "@/content/solucoes/types";

export const APP_SLUGS = [
  "teorema-op",
  "teorema-ot",
  "teorema-inventario",
  "teorema-service",
  "teorema-uptime",
  "teorema-consulta-precos",
  "teorema-autorizador",
  "teorema-printer",
  "v3ndor",
] as const;

export type AppSlug = (typeof APP_SLUGS)[number];

/**
 * Text with the same minimal markup `content.md` uses:
 * `**negrito**` renders bold, `*destaque*` renders in the brand color
 * (use it for the highlighted half of a heading). No HTML, no nesting.
 */
export type RichText = string;

/** Icon names available to content. Need another one? Ask the architect. */
export type AppIconName =
  | "check"
  | "calendar"
  | "users"
  | "package"
  | "plus"
  | "wallet"
  | "map-pin"
  | "bluetooth"
  | "printer"
  | "file-text"
  | "book-open"
  | "newspaper"
  | "phone"
  | "mail"
  | "clock"
  | "factory"
  | "clipboard-list"
  | "layers"
  | "tag"
  | "shield-check";

export interface AppImage {
  /** Absolute public path, e.g. "/mobilidade/teorema-op/img/hero.webp". */
  src: string;
  /** Alt text from content.md. */
  alt: string;
  /** Intrinsic pixel size of the file. */
  width: number;
  height: number;
}

export interface AppLink {
  label: string;
  /** Hash anchor ("#recursos"), absolute public path ("/mobilidade/x/manual.pdf") or full URL. */
  href: string;
  /** Opens in a new tab. Set it for every link that leaves the page. */
  external?: boolean;
  /**
   * For PDFs: renders a "download" button plus an "open in a new tab"
   * companion link automatically.
   */
  download?: boolean;
}

export type StoreId = "googlePlay" | "appStore";

/**
 * One store button. The URL comes from `meta.stores`; a badge whose store
 * has no URL (App Store on the Printer) is simply not rendered. The text
 * fields override the default wording ("Disponível no" / "Google Play").
 */
export interface StoreBadge {
  store: StoreId;
  /** Small line above the label, e.g. "Baixar no Android". */
  eyebrow?: string;
  /** Main line, e.g. "Google Play". */
  label?: string;
  /** Optional sentence under the label (download cards only). */
  description?: string;
  /** Only when this button's URL differs from `meta.stores` on the original page. */
  href?: string;
}

export interface TitledItem {
  title: string;
  description?: RichText;
}

export interface AppMeta {
  /** An app slug, or a solution slug when the page is a /solucoes landing. */
  slug: AppSlug | SolutionSlug;
  /** Short product name, e.g. "Teorema OP". */
  name: string;
  /** `<title>` of the original marketing page. */
  title: string;
  /** Hero subtitle as plain text (no markup) — used for meta description. */
  description: string;
  /** Open Graph image — normally the hero image. */
  ogImage: AppImage;
  /** Header/footer logo. Defaults to the Teorema logo in `_shared/`. */
  logo?: AppImage;
  /** Omit on pages without an app to download (the /solucoes landings). */
  stores?: { googlePlay: string; appStore?: string };
  /** Floating WhatsApp button target. Defaults to the shared wa.me link. */
  whatsappLink?: string;
}

export interface AppHero {
  eyebrow: string;
  /** e.g. "A produção acontece. *O controle acompanha.*" */
  headline: RichText;
  subtitle: RichText;
  /** Small line under the subtitle (Printer: "Exclusivo para quem utiliza..."). */
  note?: string;
  /** First is the primary button, second the secondary; any others render as text links. */
  actions: AppLink[];
  /** Omit when the original hero has no store buttons. */
  storeBadges?: StoreBadge[];
  chips: string[];
  /** Main photo. */
  image?: AppImage;
  /** Real app screen, shown in a phone frame. */
  phone?: AppImage;
  /** Small partner/product logo shown above the phone (Printer: V3ndor logo). */
  brandMark?: AppImage;
  /** Label printed over the top-left corner of the main photo. */
  imageLabel?: { eyebrow?: string; title: string };
  floatingNote?: { eyebrow?: string; title: string; description?: string };
}

export type SectionTone = "white" | "tint" | "navy";

interface SectionBase {
  /** Anchor id (without "#"). Each type has a default — see the union below. */
  id?: string;
  /** Background. Defaults to an automatic white/tint alternation. */
  tone?: SectionTone;
  eyebrow?: string;
  heading: RichText;
  description?: RichText;
}

/** Band of 3–4 short numbered items or metrics right under the hero. */
export interface HighlightsSection {
  type: "highlights";
  items: { marker: string; title?: string; description: string }[];
}

/** Card grid. Default anchor: "recursos". */
export interface FeaturesSection extends SectionBase {
  type: "features";
  /** What sits at the top of each card. Defaults to "number" (01, 02, ...). */
  marker?: "number" | "check" | "icon" | "none";
  items: (TitledItem & {
    /** Extra label after the number, e.g. "ORDENS" → "01 / ORDENS". */
    tag?: string;
    /** Used when `marker` is "icon". */
    icon?: AppIconName;
  })[];
}

/** Image(s) beside text and a short list — the app's "special" section. No default anchor. */
export interface SpotlightSection extends SectionBase {
  type: "spotlight";
  /** Extra paragraphs after `description`. */
  paragraphs?: RichText[];
  /** One photo, or one–two app screens. */
  images: AppImage[];
  /** "screen" wraps each image in a phone frame. Defaults to "photo". */
  imageKind?: "photo" | "screen";
  /** Defaults to "left". */
  imageSide?: "left" | "right";
  /** Small card over/under the image. */
  imageCaption?: TitledItem;
  items?: TitledItem[];
  /** Defaults to "check". */
  itemMarker?: "check" | "number";
  bullets?: string[];
  actions?: AppLink[];
  /** Renders the store buttons under the text. */
  storeLinks?: boolean;
  note?: RichText;
}

/** Numbered steps. Default anchor: "funcionamento". */
export interface StepsSection extends SectionBase {
  type: "steps";
  steps: TitledItem[];
  note?: RichText;
}

/** Gallery of real app screens; each opens enlarged. Default anchor: "telas". */
export interface ScreensSection extends SectionBase {
  type: "screens";
  items: (TitledItem & { image: AppImage })[];
  /**
   * "phone" (default) wraps each screen in a phone frame; "window" shows
   * wider desktop screenshots in a plain rounded card instead.
   */
  frame?: "phone" | "window";
  note?: string;
}

/** Demo video. Default anchor: "video". */
export interface VideoSection extends SectionBase {
  type: "video";
  /** Absolute public path of the .mp4. */
  src: string;
  poster?: AppImage;
  bullets?: string[];
  caption?: string;
}

/** Slide carousel of the presentation. Default anchor: "apresentacao". */
export interface PresentationSection extends SectionBase {
  type: "presentation";
  /** Slides in order (page 1 first). */
  slides: AppImage[];
  /** The PDF, with `download: true`. */
  pdf: AppLink;
  note?: string;
}

/** Store download card. Default anchor: "downloads". */
export interface DownloadSection extends SectionBase {
  type: "download";
  card?: { eyebrow?: string; title: string; description?: RichText };
  badges: StoreBadge[];
  /** Optional app screens shown beside the card. */
  images?: AppImage[];
  gettingStarted?: { eyebrow?: string; title: string; description?: string; steps: TitledItem[] };
  note?: RichText;
  helpLink?: AppLink;
}

/** Manual, presentation, docs and blog cards. Default anchor: "materiais". */
export interface MaterialsSection extends Omit<SectionBase, "heading"> {
  type: "materials";
  /** Omit when the cards sit right under a presentation that already carries the heading. */
  heading?: RichText;
  items: {
    kind: "presentation" | "manual" | "docs" | "blog" | "store";
    eyebrow?: string;
    title: string;
    description?: RichText;
    image?: AppImage;
    actions: AppLink[];
  }[];
  note?: string;
  footerLink?: AppLink;
}

/** Accordion. Default anchor: "perguntas". */
export interface FaqSection extends SectionBase {
  type: "faq";
  items: { question: string; answer: string }[];
}

/** Quotes that exist on the marketing page — never invent one. No default anchor. */
export interface QuotesSection extends SectionBase {
  type: "quotes";
  items: { quote: string; name: string; role: string }[];
}

export interface ContactCard {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Plain address lines. */
  lines?: string[];
  rows?: { label: string; value: string; href?: string }[];
  actions?: AppLink[];
}

/** Closing call to action on a dark band. Default anchor: "contato". */
export interface CtaSection extends SectionBase {
  type: "cta";
  actions: AppLink[];
  contactCard?: ContactCard;
}

/** Address card + embedded map. Default anchor: "visite". */
export interface VisitSection extends Omit<SectionBase, "heading"> {
  type: "visit";
  /** Omit when the original has only the card and the map. */
  heading?: RichText;
  card: ContactCard;
  map: { embedSrc: string; title: string; link?: AppLink };
}

export type AppSection =
  | HighlightsSection
  | FeaturesSection
  | SpotlightSection
  | StepsSection
  | ScreensSection
  | VideoSection
  | PresentationSection
  | DownloadSection
  | MaterialsSection
  | FaqSection
  | QuotesSection
  | CtaSection
  | VisitSection;

export interface AppFooterContent {
  description: string;
  links: AppLink[];
  /** Use the literal token "{year}" — it is replaced at render time. */
  copyright: string;
}

/** Full content contract of one app landing page. */
export interface AppLandingContent {
  meta: AppMeta;
  /** Header anchors, with the labels of the original page. */
  nav: AppLink[];
  headerCta: AppLink;
  hero: AppHero;
  /** Sections in the order of the original page. */
  sections: AppSection[];
  footer: AppFooterContent;
}

/** One card of the /mobilidade catalog. */
export interface AppCatalogEntry {
  slug: AppSlug;
  name: string;
  category: string;
  description: string;
  image: AppImage;
}

/** Content of the /mobilidade catalog page (source: reference/mobilidade-apps/_hub). */
export interface AppCatalogContent {
  /** `<title>` of the page. */
  title: string;
  /** Meta description — the hero subtitle. */
  description: string;
  ogImage: AppImage;
  nav: AppLink[];
  headerCta: AppLink;
  hero: {
    /** "Soluções › Mobilidade Apps". */
    breadcrumb: { parent: AppLink; current: string };
    headline: string;
    subtitle: string;
    actions: AppLink[];
    image: AppImage;
  };
  /** The card grid. Anchor: "catalogo". */
  apps: {
    heading: string;
    description: string;
    /** Wording repeated on every card. */
    cardCta: string;
    cardHint: string;
    entries: AppCatalogEntry[];
  };
  /** "Como baixar seu app com segurança". Anchor: "download-seguro". */
  safeDownload: {
    heading: string;
    description: string;
    steps: TitledItem[];
    action: AppLink;
    /** Illustrative store listing shown beside the steps. */
    storeCard: {
      store: string;
      badge: string;
      logo: AppImage;
      developer: string;
      /** Filled stars, out of 5. */
      rating: number;
      ratingLabel: string;
      note: string;
      caption: string;
    };
  };
  footer: AppFooterContent;
}
