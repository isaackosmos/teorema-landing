/**
 * Content schema for the "Soluções Teorema" pages: the /solucoes catalog
 * and one landing per ERP solution at /solucoes/<slug>.
 *
 * A solution landing has exactly the shape of an app landing, so it reuses
 * `AppLandingContent` and every section in `components/sections/app/` —
 * without `meta.stores` (there is nothing to download) and without store
 * badges. Only the catalog has its own shape, below.
 *
 * Spec: docs/SOLUCOES.md. Marketing's source material:
 * reference/solucoes/<slug>/content.md + links.json.
 */

import type { AppFooterContent, AppImage, AppLandingContent, AppLink } from "@/content/apps/types";

/** The solutions with a landing hosted here. Fixed: teorema.inf.br links to them. */
export const SOLUTION_SLUGS = [
  "analise-cadastral",
  "ciot-ff-digital",
  "compras",
  "conciliador-cartoes",
  "consulta-placas",
  "crm",
  "gestao-pessoal",
  "open-finance",
  "portal-do-contador",
  "romaneio",
] as const;

export type SolutionSlug = (typeof SOLUTION_SLUGS)[number];

/** Same contract as an app landing; `meta.slug` is a `SolutionSlug`. */
export type SolutionLandingContent = AppLandingContent;

/**
 * Where a catalog card leads: one of our landings, a page that already
 * exists elsewhere (Dash, V3ndor Praxis), or nowhere yet ("Em breve").
 */
export type SolutionCatalogTarget =
  | { kind: "landing"; slug: SolutionSlug }
  | { kind: "external"; href: string }
  | { kind: "soon" };

export interface SolutionCatalogEntry {
  name: string;
  description: string;
  /** Card picture with the solution's title art (840×472). */
  image: AppImage;
  target: SolutionCatalogTarget;
}

/** Content of the /solucoes catalog (source: reference/solucoes/_hub). */
export interface SolutionCatalogContent {
  /** `<title>` of the page. */
  title: string;
  /** Meta description — the hero subtitle. */
  description: string;
  ogImage: AppImage;
  nav: AppLink[];
  headerCta: AppLink;
  hero: {
    /** "Soluções › Soluções Teorema". */
    breadcrumb: { parent: AppLink; current: string };
    headline: string;
    subtitle: string;
    actions: AppLink[];
    /** Accessible name of the tile mosaic built from the entries. */
    mosaicLabel: string;
  };
  /** The card grid. Anchor: "solucoes". */
  solutions: {
    heading: string;
    description: string;
    /** Link text repeated on every card. */
    cardCta: string;
    /** Tile badge for `soon` entries. */
    soonBadge: string;
    /** Card text for `soon` entries, in place of the link. */
    soonLabel: string;
    entries: SolutionCatalogEntry[];
  };
  footer: AppFooterContent;
}
