"use client";

import { cn } from "@/lib/utils";
import type { SectionTone, StepsSection } from "@/content/apps/types";
import { NoteBox, Reveal, RichText, SectionShell } from "./primitives";

/** Large-screen column count by number of steps, so no row ends with a lone card. */
const LG_COLUMNS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-3",
};

/** "Como funciona": numbered step cards (`#funcionamento`). */
export function AppSteps({ content, tone }: { content: StepsSection; tone: SectionTone }) {
  return (
    <SectionShell
      id={content.id ?? "funcionamento"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <ol className={cn("grid gap-4 sm:grid-cols-2", LG_COLUMNS[content.steps.length] ?? "lg:grid-cols-3")}>
        {content.steps.map((step, i) => (
          <li key={step.title} className="min-w-0">
            <Reveal
              delay={i * 0.05}
              className="h-full rounded-lg border border-gray-100 bg-white p-5 text-ink shadow-card"
            >
              <div className="grid h-9 w-9 place-items-center rounded-full bg-navy font-heading text-body-xs font-bold text-white">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-heading text-h4 font-bold text-ink">{step.title}</h3>
              {step.description && (
                <p className="mt-2 text-body-sm leading-relaxed text-muted">
                  <RichText text={step.description} />
                </p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
      {content.note && (
        <div className="mt-8 max-w-3xl">
          <NoteBox text={content.note} tone={tone} />
        </div>
      )}
    </SectionShell>
  );
}
