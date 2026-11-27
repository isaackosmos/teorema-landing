"use client";

import type { SectionTone, VideoSection } from "@/content/apps/types";
import { CheckBadge, Reveal, SectionHeader, SectionShell } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * Demo video (`#video`): text and bullets beside a native player. The
 * file is only fetched when the visitor presses play (`preload="none"`),
 * so it never counts against the initial page weight.
 */
export function AppVideo({ content, tone }: { content: VideoSection; tone: SectionTone }) {
  const dark = tone === "navy";

  return (
    <SectionShell id={content.id ?? "video"} tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="min-w-0">
          <SectionHeader
            eyebrow={content.eyebrow}
            heading={content.heading}
            description={content.description}
            tone={tone}
          />
          {content.bullets && (
            <ul className="mt-6 space-y-3">
              {content.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckBadge className="mt-0.5 h-5 w-5" />
                  <span className={cn("text-body-sm", dark ? "text-white/80" : "text-ink/80")}>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full min-w-0 max-w-md">
          <video
            controls
            playsInline
            preload="none"
            poster={content.poster?.src}
            aria-label={content.poster?.alt}
            className="w-full rounded-2xl bg-ink shadow-elevated"
          >
            <source src={content.src} type="video/mp4" />
          </video>
          {content.caption && (
            <p className={cn("mt-3 text-center text-body-xs", dark ? "text-white/60" : "text-muted")}>
              {content.caption}
            </p>
          )}
        </Reveal>
      </div>
    </SectionShell>
  );
}
