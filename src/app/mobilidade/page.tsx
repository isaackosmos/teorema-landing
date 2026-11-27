import type { Metadata } from "next";
import catalog from "@/content/apps/catalog";
import { MobilidadeCatalogView } from "./MobilidadeCatalogView";

export const metadata: Metadata = {
  title: catalog.title,
  description: catalog.description,
  openGraph: {
    title: catalog.title,
    description: catalog.description,
    type: "website",
    locale: "pt_BR",
    siteName: "Teorema Sistemas",
    images: [
      {
        url: catalog.ogImage.src,
        width: catalog.ogImage.width,
        height: catalog.ogImage.height,
        alt: catalog.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: catalog.title,
    description: catalog.description,
    images: [catalog.ogImage.src],
  },
};

/** Catalog of the nine app landings. Each card links to /mobilidade/<slug>. */
export default function MobilidadeCatalogPage() {
  return <MobilidadeCatalogView content={catalog} />;
}
