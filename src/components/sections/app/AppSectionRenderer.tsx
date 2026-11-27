"use client";

import type { AppMeta, AppSection, SectionTone } from "@/content/apps/types";
import { AppContactCta, AppVisit } from "./AppContact";
import { AppDownload } from "./AppDownload";
import { AppFaq } from "./AppFaq";
import { AppFeatureGrid } from "./AppFeatureGrid";
import { AppHighlights } from "./AppHighlights";
import { AppMaterials } from "./AppMaterials";
import { AppPresentation } from "./AppPresentation";
import { AppQuotes } from "./AppQuotes";
import { AppScreens } from "./AppScreens";
import { AppSpotlight } from "./AppSpotlight";
import { AppSteps } from "./AppSteps";
import { AppVideo } from "./AppVideo";

/**
 * Background of each section, in page order. A section's own `tone`
 * wins; the presentation defaults to navy; everything else alternates
 * tint/white. `highlights` and `cta` draw their own background and don't
 * take part in the alternation.
 */
export function resolveTones(sections: AppSection[]): SectionTone[] {
  let next: SectionTone = "tint";
  return sections.map((section) => {
    if (section.type === "highlights" || section.type === "cta") return "white";
    if (section.tone) {
      if (section.tone !== "navy") next = section.tone === "tint" ? "white" : "tint";
      return section.tone;
    }
    if (section.type === "presentation") return "navy";
    const tone = next;
    next = tone === "tint" ? "white" : "tint";
    return tone;
  });
}

/** Maps one content section to its component. The only switch on `type`. */
export function AppSectionRenderer({
  meta,
  section,
  tone,
}: {
  meta: AppMeta;
  section: AppSection;
  tone: SectionTone;
}) {
  switch (section.type) {
    case "highlights":
      return <AppHighlights content={section} />;
    case "features":
      return <AppFeatureGrid content={section} tone={tone} />;
    case "spotlight":
      return <AppSpotlight meta={meta} content={section} tone={tone} />;
    case "steps":
      return <AppSteps content={section} tone={tone} />;
    case "screens":
      return <AppScreens content={section} tone={tone} />;
    case "video":
      return <AppVideo content={section} tone={tone} />;
    case "presentation":
      return <AppPresentation content={section} tone={tone} />;
    case "download":
      return <AppDownload meta={meta} content={section} tone={tone} />;
    case "materials":
      return <AppMaterials content={section} tone={tone} />;
    case "faq":
      return <AppFaq content={section} tone={tone} />;
    case "quotes":
      return <AppQuotes content={section} tone={tone} />;
    case "cta":
      return <AppContactCta content={section} />;
    case "visit":
      return <AppVisit content={section} tone={tone} />;
  }
}
