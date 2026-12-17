"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/utils";
import { APP_UI } from "@/content/apps/shared";
import type { ScreensSection, SectionTone } from "@/content/apps/types";
import { Lightbox } from "./Lightbox";
import { Reveal, RichText, SectionShell, controlButtonClass } from "./primitives";

/**
 * "Telas do app": carousel of real app screens with captions (`#telas`).
 * The row scrolls sideways (swipe, trackpad or the arrows) instead of
 * stacking, so the section keeps one row of height however many screens
 * an app has. When every screen fits, the row is centred and the arrows
 * are not rendered. Each screen opens enlarged in the lightbox.
 */
export function AppScreens({ content, tone }: { content: ScreensSection; tone: SectionTone }) {
  const [open, setOpen] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const track = useRef<HTMLDivElement>(null);
  const dark = tone === "navy";
  const windowed = content.frame === "window";

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const page = (direction: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const scrollable = !(edges.start && edges.end);
  const controlClass = controlButtonClass(dark);

  return (
    <SectionShell
      id={content.id ?? "telas"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <Reveal>
        <div
          ref={track}
          onScroll={measure}
          className="scrollbar-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          <ul className="mx-auto flex w-max gap-5 px-1 pb-2 pt-3">
            {content.items.map((item, i) => (
              <li
                key={item.title}
                className={cn("shrink-0 snap-start text-center", windowed ? "w-64 sm:w-72" : "w-52 sm:w-60")}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`${APP_UI.enlarge}: ${item.title}`}
                  className={cn("mx-auto block w-full transition hover:-translate-y-1", !windowed && "max-w-56")}
                >
                  {windowed ? (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="288px"
                      className="h-auto w-full rounded-lg border border-gray-200 bg-white shadow-card"
                    />
                  ) : (
                    <PhoneFrame>
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        sizes="224px"
                        className="h-auto w-full"
                      />
                    </PhoneFrame>
                  )}
                </button>
                <h3 className={cn("mt-5 font-heading text-h4 font-bold", dark ? "text-white" : "text-ink")}>
                  {item.title}
                </h3>
                {item.description && (
                  <p className={cn("mt-1.5 text-body-sm leading-relaxed", dark ? "text-white/70" : "text-muted")}>
                    <RichText text={item.description} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        {scrollable && (
          <div className="mt-6 flex justify-center gap-2">
            <button
              type="button"
              aria-label={APP_UI.previous}
              disabled={edges.start}
              onClick={() => page(-1)}
              className={controlClass}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={APP_UI.next}
              disabled={edges.end}
              onClick={() => page(1)}
              className={controlClass}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </Reveal>

      {content.note && (
        <p className={cn("mt-8 text-body-xs", dark ? "text-white/60" : "text-muted")}>{content.note}</p>
      )}

      {open !== null && (
        <Lightbox
          images={content.items.map((item) => item.image)}
          index={open}
          onIndexChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </SectionShell>
  );
}
