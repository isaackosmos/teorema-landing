"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Pill } from "@/components/ui/Pill";
import type { AppHero as AppHeroContent, AppMeta } from "@/content/apps/types";
import { ActionButtons, linkProps, RichText } from "./primitives";
import { StoreBadges } from "./StoreBadges";

/**
 * Hero of an app landing: eyebrow, two-part headline, subtitle, CTAs,
 * store badges and feature chips on the left; the main photo with a real
 * app screen (phone frame) and a floating note on the right. Always the
 * section directly below the Header.
 */
export function AppHero({ meta, content }: { meta: AppMeta; content: AppHeroContent }) {
  const buttons = content.actions.slice(0, 2);
  const textLinks = content.actions.slice(2);
  const { image, phone, floatingNote, brandMark, imageLabel } = content;

  const note = floatingNote && (
    <div className="rounded-lg border border-gray-100 bg-white px-4 py-3 shadow-elevated">
      {floatingNote.eyebrow && (
        <div className="mb-1 text-eyebrow font-semibold uppercase text-brand">{floatingNote.eyebrow}</div>
      )}
      <div className="text-body-sm font-bold leading-snug text-ink">{floatingNote.title}</div>
      {floatingNote.description && (
        <div className="mt-1 text-body-xs text-muted">{floatingNote.description}</div>
      )}
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface-tint to-white pb-16 pt-28 lg:pb-20 lg:pt-36">
      <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-balance font-heading text-h1 font-extrabold text-ink lg:text-h1-lg">
            <RichText text={content.headline} />
          </h1>
          <p className="mt-5 max-w-xl text-body-lg text-muted">
            <RichText text={content.subtitle} />
          </p>
          {content.note && <p className="mt-3 text-body-sm font-semibold text-ink">{content.note}</p>}

          <ActionButtons actions={buttons} className="mt-7" />

          {textLinks.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {textLinks.map((link) => (
                <a
                  key={link.label}
                  {...linkProps(link)}
                  className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-brand transition hover:text-brand-hover"
                >
                  {link.label} {link.external && <ArrowUpRight className="h-4 w-4" />}
                </a>
              ))}
            </div>
          )}

          {content.storeBadges && (
            <StoreBadges badges={content.storeBadges} stores={meta.stores} className="mt-6" />
          )}

          {content.chips.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {content.chips.map((chip) => (
                <Pill key={chip} tone="neutral" className="font-semibold">
                  <Check className="h-3.5 w-3.5 text-accent-strong" strokeWidth={3} /> {chip}
                </Pill>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full min-w-0 max-w-xl"
        >
          {image ? (
            <div className="relative pb-12 pl-6 sm:pl-10">
              <div className="relative overflow-hidden rounded-2xl shadow-elevated">
                {imageLabel && (
                  <div className="absolute left-4 top-4 z-10 max-w-[70%] rounded-sm bg-ink/75 px-3.5 py-2.5 text-white backdrop-blur-sm">
                    {imageLabel.eyebrow && (
                      <div className="mb-1 text-eyebrow font-semibold uppercase text-accent">{imageLabel.eyebrow}</div>
                    )}
                    <div className="text-body-sm font-bold leading-snug">{imageLabel.title}</div>
                  </div>
                )}
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  preload
                  className="h-auto w-full"
                />
              </div>
              {phone && (
                <PhoneFrame className="absolute bottom-0 left-0 w-28 sm:w-36">
                  <Image
                    src={phone.src}
                    alt={phone.alt}
                    width={phone.width}
                    height={phone.height}
                    sizes="144px"
                    className="h-auto w-full"
                  />
                </PhoneFrame>
              )}
              {note && <div className="absolute bottom-2 right-0 max-w-44 sm:-right-2 sm:max-w-60">{note}</div>}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-5">
              {brandMark && (
                <Image
                  src={brandMark.src}
                  alt={brandMark.alt}
                  width={brandMark.width}
                  height={brandMark.height}
                  className="h-8 w-auto"
                />
              )}
              {phone && (
                <PhoneFrame className="w-56 sm:w-64">
                  <Image
                    src={phone.src}
                    alt={phone.alt}
                    width={phone.width}
                    height={phone.height}
                    sizes="256px"
                    preload
                    className="h-auto w-full"
                  />
                </PhoneFrame>
              )}
              {note && <div className="max-w-xs">{note}</div>}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
