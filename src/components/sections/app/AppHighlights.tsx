"use client";

import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import type { HighlightsSection } from "@/content/apps/types";
import { Reveal } from "./primitives";

/**
 * Band of 3–4 short numbered items or metrics, right under the hero
 * ("01 Mais visibilidade", "05+ frentes de aprovação").
 */
export function AppHighlights({ content }: { content: HighlightsSection }) {
  return (
    <section className="border-y border-gray-100 bg-white py-8">
      <Container
        className={cn("grid gap-6 sm:grid-cols-3", content.items.length === 4 && "sm:grid-cols-2 lg:grid-cols-4")}
      >
        {content.items.map((item, i) => (
          <Reveal key={item.marker + (item.title ?? item.description)} delay={i * 0.06} className="flex items-start gap-4">
            <div className="shrink-0 font-heading text-h3 font-extrabold text-brand">{item.marker}</div>
            <div className="min-w-0 pt-1">
              {item.title && <div className="text-body font-bold leading-tight text-ink">{item.title}</div>}
              <div className="mt-1 text-body-sm text-muted">{item.description}</div>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
