import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Flat phone bezel for real app screenshots: a white frame with rounded
 * corners around `children` (normally a `next/image`). Unlike
 * `IPhoneMockup` — tilted in perspective and meant for live HTML — this
 * keeps a capture upright and readable. Set the width with `className`.
 */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border-4 border-white bg-white shadow-elevated ring-1 ring-gray-200",
        className,
      )}
    >
      {children}
    </div>
  );
}
