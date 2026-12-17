import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { STORES } from "@/content/apps/shared";
import type { AppMeta, StoreBadge } from "@/content/apps/types";

/**
 * Google Play / App Store buttons. The URL of each badge comes from the
 * app's `meta.stores`; a badge whose store has no URL is skipped, so an
 * Android-only app never shows an App Store button.
 */
export function StoreBadges({
  badges,
  stores,
  layout = "row",
  className,
}: {
  badges: StoreBadge[];
  /** Undefined on pages without an app: then only badges with their own `href` render. */
  stores: AppMeta["stores"];
  /** `stack` makes each badge a full-width row (download cards). */
  layout?: "row" | "stack";
  className?: string;
}) {
  return (
    <div className={cn("flex gap-3", layout === "row" ? "flex-wrap" : "flex-col", className)}>
      {badges.map((badge) => {
        const href = badge.href ?? stores?.[badge.store];
        if (!href) return null;
        const store = STORES[badge.store];
        return (
          <a
            key={badge.store}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-md border border-gray-200 bg-white px-4 py-2.5 text-left shadow-card transition hover:border-brand-tint-border hover:shadow-card-hover"
          >
            <Image
              src={store.icon.src}
              alt={store.icon.alt}
              width={store.icon.width}
              height={store.icon.height}
              className="h-8 w-auto shrink-0"
            />
            <span className="min-w-0 flex-1">
              <span className="block text-eyebrow font-semibold uppercase text-muted">
                {badge.eyebrow ?? store.eyebrow}
              </span>
              <span className="block text-body font-bold leading-tight text-ink">{badge.label ?? store.label}</span>
              {badge.description && (
                <span className="mt-1 block text-body-xs text-muted">{badge.description}</span>
              )}
            </span>
            {layout === "stack" && (
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-brand" />
            )}
          </a>
        );
      })}
    </div>
  );
}
