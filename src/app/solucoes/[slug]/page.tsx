import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSolutionContent, isSolutionSlug, SOLUTION_SLUGS } from "@/content/solucoes";
import { AppLandingView } from "../../mobilidade/[slug]/AppLandingView";

type Props = { params: Promise<{ slug: string }> };

/** Only the known solution slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isSolutionSlug(slug)) return {};
  const { meta } = await getSolutionContent(slug);

  return {
    title: meta.title,
    description: meta.description,
    // No canonical/og:url, for the same reason as app/mobilidade/[slug].
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: "pt_BR",
      siteName: "Teorema Sistemas",
      images: [
        {
          url: meta.ogImage.src,
          width: meta.ogImage.width,
          height: meta.ogImage.height,
          alt: meta.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [meta.ogImage.src],
    },
  };
}

/**
 * One statically generated page per solution. A solution landing has the
 * shape of an app landing, so it is rendered by the same view and
 * sections; the content is loaded here, on the server, and handed down as
 * a prop.
 */
export default async function SolutionLandingPage({ params }: Props) {
  const { slug } = await params;
  if (!isSolutionSlug(slug)) notFound();
  const content = await getSolutionContent(slug);

  return <AppLandingView content={content} />;
}
