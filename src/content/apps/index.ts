import { APP_SLUGS, type AppLandingContent, type AppSlug } from "./types";

/**
 * Registry of the app landings: slug → content.
 *
 * Each content file is loaded with its own dynamic `import()`, and only
 * server components import this module (`app/mobilidade/[slug]/page.tsx`),
 * so the page of one app never carries the content of the other eight.
 *
 * To register an app: add its slug to `APP_SLUGS` in `types.ts` and a
 * loader below — the `Record<AppSlug, ...>` type fails until both exist.
 */
const loaders: Record<AppSlug, () => Promise<{ default: AppLandingContent }>> = {
  "teorema-op": () => import("./teorema-op"),
  "teorema-ot": () => import("./teorema-ot"),
  "teorema-inventario": () => import("./teorema-inventario"),
  "teorema-service": () => import("./teorema-service"),
  "teorema-uptime": () => import("./teorema-uptime"),
  "teorema-consulta-precos": () => import("./teorema-consulta-precos"),
  "teorema-autorizador": () => import("./teorema-autorizador"),
  "teorema-printer": () => import("./teorema-printer"),
  v3ndor: () => import("./v3ndor"),
};

export { APP_SLUGS };
export type { AppSlug };

export function isAppSlug(value: string): value is AppSlug {
  return (APP_SLUGS as readonly string[]).includes(value);
}

export async function getAppContent(slug: AppSlug): Promise<AppLandingContent> {
  return (await loaders[slug]()).default;
}
