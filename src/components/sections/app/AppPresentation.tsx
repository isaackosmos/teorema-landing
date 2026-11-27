"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_UI } from "@/content/apps/shared";
import type { PresentationSection, SectionTone } from "@/content/apps/types";
import { Lightbox } from "./Lightbox";
import { ActionButtons, Reveal, SectionShell } from "./primitives";

/**
 * Slide carousel of the commercial presentation (`#apresentacao`), with
 * the PDF download next to it. Only the current slide is in the DOM, so
 * the other pages are fetched as the visitor navigates — the whole deck
 * never weighs on the first load.
 */
export function AppPresentation({ content, tone }: { content: PresentationSection; tone: SectionTone }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dark = tone === "navy";
  const total = content.slides.length;
  const slide = content.slides[index];
  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  const controlClass = cn(
    "grid h-10 w-10 place-items-center rounded-full border transition",
    dark
      ? "border-white/25 text-white hover:bg-white/10"
      : "border-gray-200 bg-white text-ink hover:border-brand hover:text-brand",
  );

  return (
    <SectionShell
      id={content.id ?? "apresentacao"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      {slide && (
        <Reveal
          className={cn(
            "rounded-xl border p-3 sm:p-5",
            dark ? "border-white/10 bg-white/5" : "border-gray-100 bg-white shadow-card",
          )}
        >
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={APP_UI.enlarge}
            className="relative block w-full overflow-hidden rounded-lg bg-ink"
            style={{ aspectRatio: `${slide.width} / ${slide.height}` }}
          >
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-contain"
            />
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {total > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={APP_UI.previous}
                    onClick={() => setIndex((index - 1 + total) % total)}
                    className={controlClass}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={APP_UI.next}
                    onClick={() => setIndex((index + 1) % total)}
                    className={controlClass}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label={APP_UI.enlarge}
                onClick={() => setZoomed(true)}
                className={controlClass}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
              <span
                className={cn("ml-2 text-body-sm font-bold tabular-nums", dark ? "text-white/80" : "text-ink")}
                aria-live="polite"
              >
                {counter}
              </span>
            </div>

            <ActionButtons actions={[content.pdf]} onDark={dark} />
          </div>
        </Reveal>
      )}

      {content.note && (
        <p className={cn("mt-5 text-body-xs", dark ? "text-white/60" : "text-muted")}>{content.note}</p>
      )}

      {zoomed && (
        <Lightbox
          images={content.slides}
          index={index}
          onIndexChange={setIndex}
          onClose={() => setZoomed(false)}
        />
      )}
    </SectionShell>
  );
}
