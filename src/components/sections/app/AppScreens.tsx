"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/utils";
import { APP_UI } from "@/content/apps/shared";
import type { ScreensSection, SectionTone } from "@/content/apps/types";
import { Lightbox } from "./Lightbox";
import { Reveal, RichText, SectionShell } from "./primitives";

/**
 * "Telas do app": gallery of real app screens with captions (`#telas`).
 * Each screen opens enlarged in the lightbox.
 */
export function AppScreens({ content, tone }: { content: ScreensSection; tone: SectionTone }) {
  const [open, setOpen] = useState<number | null>(null);
  const dark = tone === "navy";
  const byFour = content.items.length % 4 === 0;

  return (
    <SectionShell
      id={content.id ?? "telas"}
      tone={tone}
      eyebrow={content.eyebrow}
      heading={content.heading}
      description={content.description}
    >
      <div className={cn("grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3", byFour && "lg:grid-cols-4")}>
        {content.items.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 0.06} className="mx-auto w-full min-w-0 max-w-64 text-center">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${APP_UI.enlarge}: ${item.title}`}
              className="mx-auto block w-full max-w-56 transition hover:-translate-y-1"
            >
              <PhoneFrame>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(min-width: 768px) 224px, 45vw"
                  className="h-auto w-full"
                />
              </PhoneFrame>
            </button>
            <h3 className={cn("mt-5 font-heading text-h4 font-bold", dark ? "text-white" : "text-ink")}>
              {item.title}
            </h3>
            {item.description && (
              <p className={cn("mt-1.5 text-body-sm leading-relaxed", dark ? "text-white/70" : "text-muted")}>
                <RichText text={item.description} />
              </p>
            )}
          </Reveal>
        ))}
      </div>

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
