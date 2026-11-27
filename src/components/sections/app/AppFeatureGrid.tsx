"use client";

import { IconTile } from "@/components/ui/IconTile";
import type { FeaturesSection, SectionTone } from "@/content/apps/types";
import { APP_ICONS } from "./icons";
import { CheckBadge, Reveal, RichText, SectionShell } from "./primitives";

/**
 * Card grid — the app's features (`#recursos`) or any other list of
 * titled cards. Cards are numbered by default; `marker` switches to a
 * check badge, a named icon or nothing.
 */
export function AppFeatureGrid({ content, tone }: { content: FeaturesSection; tone: SectionTone }) {
  const marker = content.marker ?? "number";

  return (
    <SectionShell
      id={content.id ?? "recursos"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((item, i) => {
          const number = String(i + 1).padStart(2, "0");
          const Icon = item.icon ? APP_ICONS[item.icon] : undefined;
          return (
            <Reveal
              key={item.title}
              delay={(i % 3) * 0.06}
              className="rounded-lg border border-brand-tint-border/70 bg-white p-6 text-ink shadow-card transition hover:shadow-card-hover"
            >
              {marker === "number" && (
                <div className="mb-4 inline-flex h-10 items-center rounded-sm bg-brand-tint px-3 font-heading text-body-sm font-bold text-brand">
                  {item.tag ? `${number} / ${item.tag}` : number}
                </div>
              )}
              {marker === "check" && <CheckBadge className="mb-4 h-8 w-8" />}
              {marker === "icon" && Icon && <IconTile icon={Icon} size="md" className="mb-4" />}
              <h3 className="font-heading text-h4 font-bold text-ink">{item.title}</h3>
              {item.description && (
                <p className="mt-2 text-body-sm leading-relaxed text-muted">
                  <RichText text={item.description} />
                </p>
              )}
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
