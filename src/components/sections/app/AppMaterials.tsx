"use client";

import Image from "next/image";
import { ArrowUpRight, BookOpen, FileText, Newspaper, Presentation, Smartphone, type LucideIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/utils";
import type { MaterialsSection, SectionTone } from "@/content/apps/types";
import { ActionButtons, linkProps, Reveal, RichText, SectionShell } from "./primitives";

type MaterialKind = MaterialsSection["items"][number]["kind"];

/** Fallback icon for a material card without a cover image. */
const KIND_ICONS: Record<MaterialKind, LucideIcon> = {
  presentation: Presentation,
  manual: BookOpen,
  docs: FileText,
  blog: Newspaper,
  store: Smartphone,
};

/**
 * "Materiais" (`#materiais`): one card per material — presentation,
 * manual, Docs Teorema, blog article. PDF actions (`download: true`)
 * get both a download button and an "open in a new tab" link.
 */
export function AppMaterials({ content, tone }: { content: MaterialsSection; tone: SectionTone }) {
  const dark = tone === "navy";

  return (
    <SectionShell
      id={content.id ?? "materiais"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className={cn("grid gap-6 md:grid-cols-2", content.items.length >= 3 && "lg:grid-cols-3")}>
        {content.items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 0.06}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white text-ink shadow-card"
          >
            {item.image && (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 768px) 600px, 100vw"
                className="h-auto w-full border-b border-gray-100"
              />
            )}
            <div className="flex flex-1 flex-col p-6">
              {!item.image && <IconTile icon={KIND_ICONS[item.kind]} size="lg" className="mb-4" />}
              {item.eyebrow && <Eyebrow className="mb-2">{item.eyebrow}</Eyebrow>}
              <h3 className="font-heading text-h4 font-bold text-ink">{item.title}</h3>
              {item.description && (
                <p className="mt-2 text-body-sm leading-relaxed text-muted">
                  <RichText text={item.description} />
                </p>
              )}
              <ActionButtons actions={item.actions} className="mt-auto pt-5" />
            </div>
          </Reveal>
        ))}
      </div>

      {content.note && (
        <p className={cn("mt-6 text-body-xs", dark ? "text-white/60" : "text-muted")}>{content.note}</p>
      )}

      {content.footerLink && (
        <a
          {...linkProps(content.footerLink)}
          className={cn(
            "mt-6 inline-flex items-center gap-1.5 text-body-sm font-semibold transition",
            dark ? "text-white hover:text-accent" : "text-brand hover:text-brand-hover",
          )}
        >
          {content.footerLink.label} {content.footerLink.external && <ArrowUpRight className="h-4 w-4" />}
        </a>
      )}
    </SectionShell>
  );
}
