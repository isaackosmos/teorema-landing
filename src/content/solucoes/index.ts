import { SOLUTION_SLUGS, type SolutionLandingContent, type SolutionSlug } from "./types";

/**
 * Registry of the solution landings: slug → content.
 *
 * Same pattern as `content/apps/index.ts`: one dynamic `import()` per
 * content file, imported only by the server page
 * (`app/solucoes/[slug]/page.tsx`), so a page never bundles the content of
 * the other solutions.
 *
 * To register a solution: add its slug to `SOLUTION_SLUGS` in `types.ts`
 * and a loader below — the `Record<SolutionSlug, ...>` type fails until
 * both exist.
 */
const loaders: Record<SolutionSlug, () => Promise<{ default: SolutionLandingContent }>> = {
  "analise-cadastral": () => import("./analise-cadastral"),
  "ciot-ff-digital": () => import("./ciot-ff-digital"),
  compras: () => import("./compras"),
  "conciliador-cartoes": () => import("./conciliador-cartoes"),
  "consulta-placas": () => import("./consulta-placas"),
  crm: () => import("./crm"),
  "gestao-pessoal": () => import("./gestao-pessoal"),
  "open-finance": () => import("./open-finance"),
  "portal-do-contador": () => import("./portal-do-contador"),
  romaneio: () => import("./romaneio"),
};

export { SOLUTION_SLUGS };
export type { SolutionSlug };

export function isSolutionSlug(value: string): value is SolutionSlug {
  return (SOLUTION_SLUGS as readonly string[]).includes(value);
}

export async function getSolutionContent(slug: SolutionSlug): Promise<SolutionLandingContent> {
  return (await loaders[slug]()).default;
}
