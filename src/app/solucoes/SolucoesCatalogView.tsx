"use client";

import { Header } from "@/components/sections/Header";
import { AppFooter } from "@/components/sections/app/AppFooter";
import { SolutionCatalogGrid, SolutionCatalogHero } from "@/components/sections/app/SolutionCatalog";
import { TEOREMA, TEOREMA_LOGO } from "@/content/apps/shared";
import type { SolutionCatalogContent } from "@/content/solucoes/types";
import type { SiteMeta } from "@/content/types";

/**
 * Composition of the catalog page (/solucoes): Header → hero with the
 * mosaic of solutions → solution cards → footer. `content` is plain data
 * handed over by the server page.
 */
export function SolucoesCatalogView({ content }: { content: SolutionCatalogContent }) {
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
      <SolutionCatalogHero
        content={content.hero}
        entries={content.solutions.entries}
        soonBadge={content.solutions.soonBadge}
      />
      <SolutionCatalogGrid content={content.solutions} />
      <AppFooter logo={TEOREMA_LOGO} content={content.footer} />
    </main>
  );
}
