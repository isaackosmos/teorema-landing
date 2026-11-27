"use client";

import { Header } from "@/components/sections/Header";
import { CatalogGrid, CatalogHero, CatalogSafeDownload } from "@/components/sections/app/AppCatalog";
import { AppFooter } from "@/components/sections/app/AppFooter";
import { TEOREMA, TEOREMA_LOGO } from "@/content/apps/shared";
import type { AppCatalogContent } from "@/content/apps/types";
import type { SiteMeta } from "@/content/types";

/**
 * Composition of the catalog page (/mobilidade): Header → hero → app
 * cards → "Como baixar seu app com segurança" → footer. Like the app
 * landings, `content` is plain data handed over by the server page.
 */
export function MobilidadeCatalogView({ content }: { content: AppCatalogContent }) {
  // The shared Header takes the ERP family's `SiteMeta`.
  const siteMeta: SiteMeta = {
    productName: content.hero.headline,
    logo: { src: TEOREMA_LOGO.src, alt: TEOREMA_LOGO.alt },
    supportEmail: TEOREMA.supportEmail,
    whatsapp: { phoneDisplay: TEOREMA.phoneDisplay, link: TEOREMA.whatsappLink },
  };

  return (
    <main className="overflow-x-hidden bg-surface-subtle text-ink selection:bg-brand selection:text-white">
      <Header meta={siteMeta} content={{ nav: content.nav, cta: content.headerCta }} />
      <CatalogHero content={content.hero} />
      <CatalogGrid content={content.apps} />
      <CatalogSafeDownload content={content.safeDownload} />
      <AppFooter logo={TEOREMA_LOGO} content={content.footer} />
    </main>
  );
}
