"use client";

import { Header } from "@/components/sections/Header";
import { WhatsAppFloatingButton } from "@/components/sections/WhatsAppFloatingButton";
import { AppFooter } from "@/components/sections/app/AppFooter";
import { AppHero } from "@/components/sections/app/AppHero";
import { AppSectionRenderer, resolveTones } from "@/components/sections/app/AppSectionRenderer";
import { APP_UI, TEOREMA, TEOREMA_LOGO } from "@/content/apps/shared";
import type { AppLandingContent } from "@/content/apps/types";
import type { SiteMeta } from "@/content/types";

/**
 * Composition of an app landing (/mobilidade/<slug>) — and of a solution
 * landing (/solucoes/<slug>), which has the same shape: Header → hero →
 * the content's sections, in the order the content lists them → footer →
 * floating WhatsApp button.
 *
 * Unlike the ERP landings, `content` arrives as a prop from the server
 * page: `AppLandingContent` is plain data (icons are names), so it can
 * cross the server→client boundary, and each page ships only its own
 * app's content. This file must never import a content file.
 */
export function AppLandingView({ content }: { content: AppLandingContent }) {
  const logo = content.meta.logo ?? TEOREMA_LOGO;
  const tones = resolveTones(content.sections);

  // The shared Header and WhatsApp button take the ERP family's `SiteMeta`.
  const siteMeta: SiteMeta = {
    productName: content.meta.name,
    logo: { src: logo.src, alt: logo.alt },
    supportEmail: TEOREMA.supportEmail,
    whatsapp: {
      phoneDisplay: TEOREMA.phoneDisplay,
      link: content.meta.whatsappLink ?? TEOREMA.whatsappLink,
    },
  };

  return (
    <main className="overflow-x-hidden bg-surface-subtle text-ink selection:bg-brand selection:text-white">
      <Header meta={siteMeta} content={{ nav: content.nav, cta: content.headerCta }} />
      <AppHero meta={content.meta} content={content.hero} />
      {content.sections.map((section, i) => (
        <AppSectionRenderer key={`${section.type}-${i}`} meta={content.meta} section={section} tone={tones[i]} />
      ))}
      <AppFooter logo={logo} content={content.footer} />
      <WhatsAppFloatingButton meta={siteMeta} content={{ tooltip: APP_UI.whatsappTooltip }} />
    </main>
  );
}
