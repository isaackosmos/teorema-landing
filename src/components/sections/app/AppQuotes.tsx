"use client";

import { Quote } from "lucide-react";
import type { QuotesSection, SectionTone } from "@/content/apps/types";
import { Reveal, SectionShell } from "./primitives";

/**
 * Quotes from the marketing page (Teorema staff, customers). Only render
 * quotes that exist in the source material — never invented ones.
 */
export function AppQuotes({ content, tone }: { content: QuotesSection; tone: SectionTone }) {
  return (
    <SectionShell
      id={content.id}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {content.items.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.08}>
            <figure className="h-full rounded-xl border border-gray-100 bg-white p-6 text-ink shadow-card sm:p-8">
              <Quote className="h-7 w-7 text-brand" aria-hidden />
              <blockquote className="mt-4 text-body-lg leading-relaxed text-ink">{item.quote}</blockquote>
              <figcaption className="mt-5">
                <div className="text-body font-bold text-ink">{item.name}</div>
                <div className="text-body-sm text-muted">{item.role}</div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
