"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import type { ContactCard, CtaSection, SectionTone, VisitSection } from "@/content/apps/types";
import { ActionButtons, Reveal, RichText, SectionShell } from "./primitives";

/** Eyebrow, title, address lines, labelled rows and actions of a contact card. */
function ContactCardBody({ card, onDark = false }: { card: ContactCard; onDark?: boolean }) {
  const strong = onDark ? "text-white" : "text-ink";
  const soft = onDark ? "text-white/70" : "text-muted";

  return (
    <>
      {card.eyebrow && (
        <Eyebrow tone={onDark ? "light" : "brand"} className="mb-2">
          {card.eyebrow}
        </Eyebrow>
      )}
      <h3 className={cn("font-heading text-h4 font-bold", strong)}>{card.title}</h3>
      {card.description && <p className={cn("mt-2 text-body-sm leading-relaxed", soft)}>{card.description}</p>}
      {card.lines && (
        <address className={cn("mt-4 text-body-sm not-italic leading-relaxed", soft)}>
          {card.lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </address>
      )}
      {card.rows && (
        <dl className="mt-4 space-y-3">
          {card.rows.map((row) => (
            <div key={row.label}>
              <dt className={cn("text-body-xs font-semibold", soft)}>{row.label}</dt>
              <dd className={cn("break-words text-body font-bold", strong)}>
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn("transition", onDark ? "hover:text-accent" : "hover:text-brand")}
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {card.actions && (
        <ActionButtons actions={card.actions} onDark={onDark} primaryFirst={!onDark} className="mt-6" />
      )}
    </>
  );
}

/**
 * Closing call to action (`#contato`): a rounded navy band with the
 * heading, pitch and CTAs, and an optional contact card beside them.
 */
export function AppContactCta({ content }: { content: CtaSection }) {
  return (
    <section id={content.id ?? "contato"} className="scroll-mt-header bg-white py-10">
      <div className="mx-auto w-full max-w-container px-4 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy via-navy to-navy-mid shadow-elevated">
          <div className="absolute inset-0" aria-hidden>
            <div className="absolute -bottom-40 right-0 h-80 w-96 rounded-full bg-brand opacity-50 blur-3xl" />
          </div>

          <div
            className={cn(
              "relative grid gap-8 px-6 py-10 md:px-10 md:py-12",
              content.contactCard && "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center",
            )}
          >
            <div className="min-w-0">
              {content.eyebrow && (
                <Eyebrow tone="light" className="mb-3">
                  {content.eyebrow}
                </Eyebrow>
              )}
              <h2 className="font-heading text-h2 font-bold text-white md:text-h2-lg">
                <RichText text={content.heading} highlightClassName="text-accent" />
              </h2>
              {content.description && (
                <p className="mt-4 max-w-2xl text-body leading-relaxed text-white/75">
                  <RichText text={content.description} strongClassName="font-semibold text-white" />
                </p>
              )}
              <ActionButtons actions={content.actions} onDark className="mt-7" />
            </div>

            {content.contactCard && (
              <div className="min-w-0 rounded-xl border border-white/10 bg-white/10 p-6">
                <ContactCardBody card={content.contactCard} onDark />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * "Visite nossa unidade" (`#visite`): address card beside a lazily
 * loaded Google Maps embed. Also serves as the contact section on the
 * shorter pages.
 */
export function AppVisit({ content, tone }: { content: VisitSection; tone: SectionTone }) {
  return (
    <SectionShell
      id={content.id ?? "visite"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal className="rounded-xl border border-gray-100 bg-white p-6 text-ink shadow-card sm:p-8">
          <ContactCardBody card={content.card} />
        </Reveal>

        <Reveal delay={0.1} className="flex min-w-0 flex-col gap-3">
          <iframe
            src={content.map.embedSrc}
            title={content.map.title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full flex-1 rounded-xl border border-gray-100 shadow-card"
          />
          {content.map.link && <ActionButtons actions={[content.map.link]} primaryFirst={false} />}
        </Reveal>
      </div>
    </SectionShell>
  );
}
