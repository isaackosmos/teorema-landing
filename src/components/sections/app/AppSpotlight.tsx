"use client";

import Image from "next/image";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/utils";
import { STORES } from "@/content/apps/shared";
import type { AppMeta, SectionTone, SpotlightSection, StoreId } from "@/content/apps/types";
import { ActionButtons, CheckBadge, NoteBox, Reveal, RichText, SectionHeader, SectionShell } from "./primitives";
import { StoreBadges } from "./StoreBadges";

const STORE_IDS = Object.keys(STORES) as StoreId[];

/**
 * Image beside text: the app's "special" section (Consulta de Placas,
 * Produção conectada, Da gôndola ao estoque, ...). One photo or one–two
 * real screens on one side; heading, paragraphs, a checklist or numbered
 * list, bullets, links and an optional note on the other.
 */
export function AppSpotlight({
  meta,
  content,
  tone,
}: {
  meta: AppMeta;
  content: SpotlightSection;
  tone: SectionTone;
}) {
  const dark = tone === "navy";
  const screens = content.imageKind === "screen";
  const imageRight = content.imageSide === "right";

  return (
    <SectionShell id={content.id} tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={cn("min-w-0", imageRight && "lg:order-2")}>
          {screens ? (
            <div className="flex justify-center gap-4">
              {content.images.map((image) => (
                <PhoneFrame key={image.src} className="w-40 sm:w-52">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="208px"
                    className="h-auto w-full"
                  />
                </PhoneFrame>
              ))}
            </div>
          ) : (
            <div className="grid gap-4">
              {content.images.map((image) => (
                <div key={image.src} className="overflow-hidden rounded-2xl shadow-elevated">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          )}
          {content.imageCaption && (
            <div className="mt-4 rounded-lg border border-gray-100 bg-white px-5 py-4 text-ink shadow-card">
              <div className="text-body-sm font-bold">{content.imageCaption.title}</div>
              {content.imageCaption.description && (
                <div className="mt-1 text-body-xs text-muted">
                  <RichText text={content.imageCaption.description} />
                </div>
              )}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <SectionHeader
            eyebrow={content.eyebrow}
            heading={content.heading}
            description={content.description}
            tone={tone}
          />

          {content.paragraphs?.map((paragraph) => (
            <p key={paragraph} className={cn("mt-4 text-body leading-relaxed", dark ? "text-white/75" : "text-muted")}>
              <RichText text={paragraph} strongClassName={dark ? "font-semibold text-white" : undefined} />
            </p>
          ))}

          {content.items && (
            <ul className="mt-7 space-y-5">
              {content.items.map((item, i) => (
                <li key={item.title} className="flex items-start gap-4">
                  {content.itemMarker === "number" ? (
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy font-heading text-body-xs font-bold text-white">
                      {i + 1}
                    </span>
                  ) : (
                    <CheckBadge className="mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className={cn("text-body font-bold leading-tight", dark ? "text-white" : "text-ink")}>
                      {item.title}
                    </div>
                    {item.description && (
                      <div className={cn("mt-1 text-body-sm leading-relaxed", dark ? "text-white/70" : "text-muted")}>
                        <RichText text={item.description} />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {content.bullets && (
            <ul className="mt-6 space-y-3">
              {content.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckBadge className="mt-0.5 h-5 w-5" />
                  <span className={cn("text-body-sm", dark ? "text-white/80" : "text-ink/80")}>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {content.actions && <ActionButtons actions={content.actions} onDark={dark} className="mt-7" />}

          {content.storeLinks && (
            <StoreBadges
              badges={STORE_IDS.map((store) => ({ store }))}
              stores={meta.stores}
              className="mt-5"
            />
          )}

          {content.note && (
            <div className="mt-7">
              <NoteBox text={content.note} tone={tone} />
            </div>
          )}
        </Reveal>
      </div>
    </SectionShell>
  );
}
