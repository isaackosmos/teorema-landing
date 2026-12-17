"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SolutionCatalogContent, SolutionCatalogTarget } from "@/content/solucoes/types";
import { ActionButtons, HeroShell, linkProps, Reveal, SectionShell } from "./primitives";

/**
 * Sections of the /solucoes catalog: a hero whose media is a mosaic of
 * every solution, and the card grid (`#solucoes`). A card leads to our own
 * landing (/solucoes/<slug>), to a page hosted elsewhere (new tab), or
 * nowhere yet ("Em breve").
 */

type Entry = SolutionCatalogContent["solutions"]["entries"][number];

/** Wraps a tile/card in the right kind of link for its target; `soon` gets a plain div. */
function TargetLink({
  target,
  label,
  className,
  children,
}: {
  target: SolutionCatalogTarget;
  label?: string;
  className: string;
  children: ReactNode;
}) {
  if (target.kind === "landing") {
    return (
      <Link href={`/solucoes/${target.slug}`} aria-label={label} className={className}>
        {children}
      </Link>
    );
  }
  if (target.kind === "external") {
    return (
      <a {...linkProps({ label: "", href: target.href, external: true })} aria-label={label} className={className}>
        {children}
      </a>
    );
  }
  return <div className={className}>{children}</div>;
}

export function SolutionCatalogHero({
  content,
  entries,
  soonBadge,
}: {
  content: SolutionCatalogContent["hero"];
  entries: Entry[];
  soonBadge: string;
}) {
  const { breadcrumb } = content;
  // Four tiles per row from `sm` up; a last row of two is centered.
  const centerFrom = entries.length % 4 === 2 ? entries.length - 2 : -1;

  return (
    <HeroShell
      media={
        <div
          aria-label={content.mosaicLabel}
          role="list"
          className="grid grid-cols-4 gap-2 rounded-2xl bg-surface-tint p-2.5 shadow-elevated sm:grid-cols-8 sm:gap-2.5 sm:p-3"
        >
          {entries.map((entry, i) => (
            <div
              key={entry.name}
              role="listitem"
              className={cn("col-span-2", i === centerFrom && "sm:col-start-3")}
            >
              <TargetLink
                target={entry.target}
                className="group relative isolate block aspect-video overflow-hidden rounded-md bg-navy"
              >
                <Image
                  src={entry.image.src}
                  alt=""
                  width={entry.image.width}
                  height={entry.image.height}
                  sizes="(min-width: 1024px) 140px, (min-width: 640px) 25vw, 50vw"
                  className="h-full w-full object-cover object-left-top transition duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy/90"
                />
                <span className="absolute inset-x-2 bottom-1.5 text-body-xs font-bold leading-tight text-white">
                  <span aria-hidden className="mb-1 block h-0.5 w-4 rounded-full bg-accent" />
                  {entry.name}
                </span>
                {entry.target.kind === "soon" && (
                  <span className="absolute right-1.5 top-1.5 rounded-full bg-navy/90 px-2 py-0.5 text-eyebrow font-semibold text-white">
                    {soonBadge}
                  </span>
                )}
              </TargetLink>
            </div>
          ))}
        </div>
      }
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
    </HeroShell>
  );
}

export function SolutionCatalogGrid({ content }: { content: SolutionCatalogContent["solutions"] }) {
  return (
    <SectionShell id="solucoes" tone="white" heading={content.heading} description={content.description}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.entries.map((entry, i) => {
          const soon = entry.target.kind === "soon";
          const external = entry.target.kind === "external";
          return (
            <Reveal key={entry.name} delay={(i % 3) * 0.06} className="h-full">
              <TargetLink
                target={entry.target}
                className={cn(
                  "group flex h-full flex-col overflow-hidden rounded-xl border border-brand-tint-border/70 bg-white shadow-card",
                  !soon && "transition hover:-translate-y-0.5 hover:shadow-card-hover",
                )}
              >
                <div className="aspect-video overflow-hidden bg-surface-tint">
                  <Image
                    src={entry.image.src}
                    alt={entry.image.alt}
                    width={entry.image.width}
                    height={entry.image.height}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className={cn(
                      "h-full w-full object-cover",
                      !soon && "transition duration-500 group-hover:scale-105",
                    )}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-h4 font-bold text-ink">{entry.name}</h3>
                  <p className="mt-2 flex-1 text-body-sm leading-relaxed text-muted">{entry.description}</p>
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    {soon ? (
                      <span className="text-body-sm font-bold text-muted">{content.soonLabel}</span>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-body font-bold text-brand">
                        {content.cardCta}
                        {external ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        ) : (
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </TargetLink>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
