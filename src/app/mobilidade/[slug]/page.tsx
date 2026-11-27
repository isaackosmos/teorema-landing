import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APP_SLUGS, getAppContent, isAppSlug } from "@/content/apps";
import { AppLandingView } from "./AppLandingView";

type Props = { params: Promise<{ slug: string }> };

/** Only the nine known slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return APP_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isAppSlug(slug)) return {};
  const { meta } = await getAppContent(slug);

  return {
    title: meta.title,
    description: meta.description,
    // No canonical/og:url here: `metadataBase` still falls back to an assumed
    // domain (see app/layout.tsx), and a canonical pointing at the wrong host
    // is worse than none. Add them once NEXT_PUBLIC_SITE_URL is set per deploy.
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
 * One statically generated page per app. The content is loaded here, on
 * the server, and handed to the client view as a prop — so a page never
 * bundles the other apps' content.
 */
export default async function AppLandingPage({ params }: Props) {
  const { slug } = await params;
  if (!isAppSlug(slug)) notFound();
  const content = await getAppContent(slug);

  return <AppLandingView content={content} />;
}
