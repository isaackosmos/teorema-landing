"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { motion } from "motion/react";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import { APP_UI } from "@/content/apps/shared";
import type { AppLink, RichText as RichTextValue, SectionTone } from "@/content/apps/types";

/** Anchor attributes for an `AppLink` (new tab for external, `download` for files). */
export function linkProps(link: AppLink) {
  return {
    href: link.href,
    ...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
    ...(link.download ? { download: true } : {}),
  };
}

/**
 * Renders the content markup: `**bold**` and `*highlight*`.
 * Anything else is plain text.
 */
export function RichText({
  text,
  highlightClassName = "text-brand",
  strongClassName = "font-semibold text-ink",
}: {
  text: RichTextValue;
  highlightClassName?: string;
  strongClassName?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={i} className={strongClassName}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <span key={i} className={highlightClassName}>
              {part.slice(1, -1)}
            </span>
          );
        }
        return part;
      })}
    </>
  );
}

/**
 * Shell of a hero (app landing and catalog): gradient background, room
 * for the fixed header, and two columns that fade up on load — the text
 * (`children`) and the media beside it.
 */
export function HeroShell({ children, media }: { children: ReactNode; media: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface-tint to-white pb-16 pt-28 lg:pb-20 lg:pt-36">
      <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0"
        >
          {children}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full min-w-0 max-w-xl"
        >
          {media}
        </motion.div>
      </Container>
    </section>
  );
}

/** Fade-up entrance used by every app section. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white",
  tint: "bg-surface-tint",
  navy: "bg-gradient-to-br from-navy to-navy-mid text-white",
};

/** Eyebrow + h2 + description, aware of the section tone. */
export function SectionHeader({
  eyebrow,
  heading,
  description,
  tone = "white",
  align = "left",
  className,
}: {
  eyebrow?: string;
  heading: RichTextValue;
  description?: RichTextValue;
  tone?: SectionTone;
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "navy";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={dark ? "light" : "brand"} className="mb-3">
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className={cn("text-balance font-heading text-h2 font-bold md:text-h2-lg", dark ? "text-white" : "text-ink")}>
        <RichText text={heading} highlightClassName={dark ? "text-accent" : "text-brand"} />
      </h2>
      {description && (
        <p className={cn("mt-4 text-body leading-relaxed", dark ? "text-white/75" : "text-muted")}>
          <RichText text={description} strongClassName={dark ? "font-semibold text-white" : undefined} />
        </p>
      )}
    </div>
  );
}

/**
 * Standard wrapper of an app section: background tone, anchor id (offset
 * for the fixed header), container and — when `heading` is given — the
 * section header above `children`.
 */
export function SectionShell({
  id,
  tone = "white",
  eyebrow,
  heading,
  description,
  align,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  eyebrow?: string;
  heading?: RichTextValue;
  description?: RichTextValue;
  align?: "left" | "center";
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-header py-16 md:py-section-y-sm", toneClasses[tone])}>
      <Container>
        {heading && (
          <Reveal>
            <SectionHeader
              eyebrow={eyebrow}
              heading={heading}
              description={description}
              tone={tone}
              align={align}
              className="mb-10"
            />
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}

/** Round icon button of the carousels (previous / next / enlarge). */
export function controlButtonClass(dark: boolean) {
  return cn(
    "grid h-10 w-10 place-items-center rounded-full border transition disabled:pointer-events-none disabled:opacity-40",
    dark
      ? "border-white/25 text-white hover:bg-white/10"
      : "border-gray-200 bg-white text-ink hover:border-brand hover:text-brand",
  );
}

/** Square "01", "02", ... marker of a numbered list. `index` is zero-based. */
export function NumberBadge({ index, className }: { index: number; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-brand-tint-border bg-brand-tint font-heading text-body-xs font-bold text-brand",
        className,
      )}
    >
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

/** Round green check badge used by checklists. */
export function CheckBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-strong text-white", className)}
      aria-hidden
    >
      <Check className="h-3.5 w-3.5" strokeWidth={3} />
    </span>
  );
}

/** Side note / disclaimer box. */
export function NoteBox({ text, tone = "white" }: { text: RichTextValue; tone?: SectionTone }) {
  return (
    <p
      className={cn(
        "rounded-sm border-l-4 px-4 py-3 text-body-sm leading-relaxed",
        tone === "navy"
          ? "border-accent bg-white/10 text-white/80"
          : "border-brand bg-brand-tint text-ink/80",
      )}
    >
      <RichText text={text} strongClassName={tone === "navy" ? "font-semibold text-white" : undefined} />
    </p>
  );
}

/**
 * A row of action buttons for `AppLink`s. A link flagged `download` renders
 * a download button plus an "open in a new tab" companion, so every PDF
 * can be both downloaded and read in the browser.
 */
export function ActionButtons({
  actions,
  onDark = false,
  primaryFirst = true,
  className,
}: {
  actions: AppLink[];
  onDark?: boolean;
  /** When false every button uses the secondary style. */
  primaryFirst?: boolean;
  className?: string;
}) {
  const secondary: ButtonVariant = onDark ? "outline-light" : "outline";
  const wrap = "h-auto min-h-11 py-2.5 text-center";

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {actions.map((action, i) => {
        const variant: ButtonVariant = i === 0 && primaryFirst ? (onDark ? "light" : "primary") : secondary;
        if (action.download) {
          return (
            <span key={action.label} className="contents">
              <Button href={action.href} download variant={variant} size="md" className={wrap}>
                {action.label} <Download className="h-4 w-4 shrink-0" />
              </Button>
              <Button
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                variant={secondary}
                size="md"
                className={wrap}
              >
                {APP_UI.openInNewTab} <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Button>
            </span>
          );
        }
        return (
          <Button key={action.label} {...linkProps(action)} variant={variant} size="md" className={wrap}>
            {action.label}
            {action.external && <ArrowUpRight className="h-4 w-4 shrink-0" />}
          </Button>
        );
      })}
    </div>
  );
}
