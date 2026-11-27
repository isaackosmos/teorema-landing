"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/utils";
import type { AppMeta, DownloadSection, SectionTone } from "@/content/apps/types";
import { linkProps, NoteBox, Reveal, RichText, SectionShell } from "./primitives";
import { StoreBadges } from "./StoreBadges";

/**
 * "Baixar app" (`#downloads`): a navy card with the store buttons and,
 * when the page has them, a "getting started" card with numbered steps
 * or a pair of app screens beside it.
 */
export function AppDownload({
  meta,
  content,
  tone,
}: {
  meta: AppMeta;
  content: DownloadSection;
  tone: SectionTone;
}) {
  const { card, gettingStarted, images } = content;
  const hasSide = Boolean(gettingStarted || images?.length);

  return (
    <SectionShell
      id={content.id ?? "downloads"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className={cn("grid gap-6", hasSide && "lg:grid-cols-2")}>
        <Reveal className="rounded-xl bg-gradient-to-br from-navy to-navy-mid p-6 text-white shadow-dark sm:p-8">
          {card?.eyebrow && (
            <Eyebrow tone="light" className="mb-3">
              {card.eyebrow}
            </Eyebrow>
          )}
          {card && <h3 className="font-heading text-h3 font-bold text-white">{card.title}</h3>}
          {card?.description && (
            <p className="mt-3 text-body leading-relaxed text-white/80">
              <RichText text={card.description} strongClassName="font-semibold text-white" />
            </p>
          )}
          <StoreBadges
            badges={content.badges}
            stores={meta.stores}
            layout="stack"
            className={cn("max-w-md", card && "mt-6")}
          />
        </Reveal>

        {gettingStarted && (
          <Reveal delay={0.1} className="rounded-xl border border-brand-tint-border bg-white p-6 text-ink shadow-card sm:p-8">
            {gettingStarted.eyebrow && <Eyebrow className="mb-3">{gettingStarted.eyebrow}</Eyebrow>}
            <h3 className="font-heading text-h3 font-bold text-ink">{gettingStarted.title}</h3>
            {gettingStarted.description && (
              <p className="mt-3 text-body-sm leading-relaxed text-muted">{gettingStarted.description}</p>
            )}
            <ol className="mt-6 space-y-4">
              {gettingStarted.steps.map((step, i) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-brand-tint-border bg-brand-tint font-heading text-body-xs font-bold text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="text-body font-bold leading-tight text-ink">{step.title}</div>
                    {step.description && (
                      <div className="mt-1 text-body-sm text-muted">
                        <RichText text={step.description} />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        {!gettingStarted && images && images.length > 0 && (
          <Reveal delay={0.1} className="flex items-center justify-center gap-4">
            {images.map((image) => (
              <PhoneFrame key={image.src} className="w-36 sm:w-44">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="176px"
                  className="h-auto w-full"
                />
              </PhoneFrame>
            ))}
          </Reveal>
        )}
      </div>

      {content.note && (
        <div className="mt-6 max-w-3xl">
          <NoteBox text={content.note} tone={tone} />
        </div>
      )}

      {content.helpLink && (
        <a
          {...linkProps(content.helpLink)}
          className="mt-5 inline-flex items-center gap-1.5 text-body-sm font-semibold text-brand transition hover:text-brand-hover"
        >
          {content.helpLink.label} {content.helpLink.external && <ArrowUpRight className="h-4 w-4" />}
        </a>
      )}
    </SectionShell>
  );
}
