import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { AppFooterContent, AppImage } from "@/content/apps/types";
import { linkProps } from "./primitives";

/**
 * Footer of an app landing: logo with the page's tagline, the footer
 * links of the original page and the copyright line. The shared `Footer`
 * is not used here because its grid is built around three titled link
 * columns plus a labelled contact column, which these pages don't have.
 */
export function AppFooter({ logo, content }: { logo: AppImage; content: AppFooterContent }) {
  const copyright = content.copyright.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="border-t border-gray-100 bg-white">
      <Container className="grid gap-8 py-10 lg:grid-cols-2 lg:items-start">
        <div>
          <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-10 w-auto" />
          <p className="mt-4 max-w-md text-body-xs leading-relaxed text-muted">{content.description}</p>
        </div>
        <div className="lg:text-right">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm font-semibold text-ink lg:justify-end">
            {content.links.map((link) => (
              <a key={link.label} {...linkProps(link)} className="transition hover:text-brand">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 text-body-xs text-muted">{copyright}</div>
        </div>
      </Container>
    </footer>
  );
}
