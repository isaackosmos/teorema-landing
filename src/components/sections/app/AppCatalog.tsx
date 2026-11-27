"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";
import type { AppCatalogContent } from "@/content/apps/types";
import { ActionButtons, linkProps, Reveal, SectionShell } from "./primitives";

/**
 * Sections of the /mobilidade catalog page: hero, the grid of app cards
 * (`#catalogo`) and "Como baixar seu app com segurança"
 * (`#download-seguro`). Each card links to its app's landing page.
 */

export function CatalogHero({ content }: { content: AppCatalogContent["hero"] }) {
  const { breadcrumb, image } = content;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface-tint to-white pb-16 pt-28 lg:pb-20 lg:pt-36">
      <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-muted">
            <a {...linkProps(breadcrumb.parent)} className="underline underline-offset-2 transition hover:text-brand">
              {breadcrumb.parent.label}
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span aria-current="page">{breadcrumb.current}</span>
          </nav>
          <h1 className="mt-4 text-balance font-heading text-h1 font-extrabold text-ink lg:text-h1-lg">
            {content.headline}
          </h1>
          <p className="mt-5 max-w-xl text-body-lg text-muted">{content.subtitle}</p>
          <ActionButtons actions={content.actions} className="mt-7" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto w-full min-w-0 max-w-xl overflow-hidden rounded-2xl shadow-elevated"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 576px, 100vw"
            preload
            className="h-auto w-full"
          />
        </motion.div>
      </Container>
    </section>
  );
}

export function CatalogGrid({ content }: { content: AppCatalogContent["apps"] }) {
  return (
    <SectionShell id="catalogo" tone="white" heading={content.heading} description={content.description}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.entries.map((app, i) => (
          <Reveal key={app.slug} delay={(i % 3) * 0.06} className="h-full">
            <Link
              href={`/mobilidade/${app.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-tint-border/70 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="aspect-video overflow-hidden bg-surface-tint">
                <Image
                  src={app.image.src}
                  alt={app.image.alt}
                  width={app.image.width}
                  height={app.image.height}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Pill tone="accent" className="self-start">
                  {app.category}
                </Pill>
                <h3 className="mt-3 font-heading text-h4 font-bold text-ink">{app.name}</h3>
                <p className="mt-2 flex-1 text-body-sm leading-relaxed text-muted">{app.description}</p>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-gray-100 pt-4">
                  <div className="min-w-0">
                    <div className="text-body font-bold text-brand">{content.cardCta}</div>
                    <div className="mt-0.5 text-body-xs text-muted">{content.cardHint}</div>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-tint text-brand transition group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

export function CatalogSafeDownload({ content }: { content: AppCatalogContent["safeDownload"] }) {
  const { storeCard } = content;

  return (
    <SectionShell id="download-seguro" tone="tint" heading={content.heading} description={content.description}>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <Reveal>
          <ol className="space-y-5">
            {content.steps.map((step, i) => (
              <li key={step.title} className="flex items-start gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-brand-tint-border bg-white font-heading text-body-xs font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 text-body leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">{step.title}</strong> {step.description}
                </p>
              </li>
            ))}
          </ol>
          <ActionButtons actions={[content.action]} className="mt-8" />
        </Reveal>

        <Reveal delay={0.1} className="overflow-hidden rounded-xl border border-brand-tint-border bg-white shadow-card">
          <div className="bg-gradient-to-br from-navy to-navy-mid p-6 text-white">
            <div className="flex items-center justify-between gap-4">
              <span className="text-body-lg font-medium">{storeCard.store}</span>
              <Eyebrow tone="light" className="text-accent">
                {storeCard.badge}
              </Eyebrow>
            </div>
            <Image
              src={storeCard.logo.src}
              alt={storeCard.logo.alt}
              width={storeCard.logo.width}
              height={storeCard.logo.height}
              className="mt-6 h-12 w-auto"
            />
            <div className="mt-5 text-body-sm text-white/80">{storeCard.developer}</div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex gap-1" aria-hidden>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={cn("h-5 w-5", i < storeCard.rating ? "fill-star text-star" : "text-white/30")}
                  />
                ))}
              </div>
              <span className="font-heading text-h4 font-bold">{storeCard.ratingLabel}</span>
            </div>
            <p className="mt-8 rounded-sm border border-white/15 bg-white/10 px-4 py-3 text-body-xs text-white/90">
              {storeCard.note}
            </p>
          </div>
          <p className="px-6 py-4 text-body-sm text-muted">{storeCard.caption}</p>
        </Reveal>
      </div>
    </SectionShell>
  );
}
