"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { APP_UI } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";

/**
 * Full-screen image viewer shared by the screens gallery and the
 * presentation carousel. Closes on Escape or a click on the backdrop;
 * the arrow keys move between images.
 */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: AppImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const total = images.length;
  const image = images[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
      if (event.key === "ArrowRight") onIndexChange((index + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onIndexChange]);

  if (!image) return null;

  const controlClass =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center gap-2 bg-ink/90 p-4 backdrop-blur-sm sm:gap-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={APP_UI.close}
        className={`${controlClass} absolute right-4 top-4`}
      >
        <X className="h-5 w-5" />
      </button>

      {total > 1 && (
        <button
          type="button"
          aria-label={APP_UI.previous}
          onClick={(event) => {
            event.stopPropagation();
            onIndexChange((index - 1 + total) % total);
          }}
          className={controlClass}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      <div className="relative h-full min-w-0 flex-1" onClick={(event) => event.stopPropagation()}>
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-contain"
          onClick={onClose}
        />
      </div>

      {total > 1 && (
        <button
          type="button"
          aria-label={APP_UI.next}
          onClick={(event) => {
            event.stopPropagation();
            onIndexChange((index + 1) % total);
          }}
          className={controlClass}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
