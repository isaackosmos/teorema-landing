import type { Metadata } from "next";
import catalog from "@/content/solucoes/catalog";
import { SolucoesCatalogView } from "./SolucoesCatalogView";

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

/** Catalog of the Teorema solutions. Each card leads to /solucoes/<slug> or to an external page. */
export default function SolucoesCatalogPage() {
  return <SolucoesCatalogView content={catalog} />;
}
