"use client";

import { ChevronDown } from "lucide-react";
import type { FaqSection, SectionTone } from "@/content/apps/types";
import { Reveal, SectionShell } from "./primitives";

/**
 * "Perguntas frequentes" (`#perguntas`): an accordion built on native
 * `<details>`, so it works without JavaScript and is keyboard accessible.
 */
export function AppFaq({ content, tone }: { content: FaqSection; tone: SectionTone }) {
  return (
    <SectionShell
      id={content.id ?? "perguntas"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
        {content.items.map((item, i) => (
          <Reveal key={item.question} delay={(i % 2) * 0.06}>
            <details className="group rounded-lg border border-gray-100 bg-white text-ink shadow-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-bold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-body-sm leading-relaxed text-muted">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
