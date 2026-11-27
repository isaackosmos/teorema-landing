import type { AppImage, AppLink, StoreId } from "./types";

/**
 * Data shared by the 9 app landings: Teorema contact details, shared
 * assets in `public/mobilidade/_shared/` and the few interface strings the
 * section components need (button labels, aria labels). Plain data only.
 *
 * Content files import from here instead of retyping phone numbers or URLs.
 */

export const TEOREMA = {
  name: "Teorema Sistemas",
  demoUrl: "https://teorema.inf.br/contato/",
  siteUrl: "https://teorema.inf.br/",
  blogUrl: "https://teorema.inf.br/blog/",
  phoneDisplay: "(42) 3035-4030",
  phoneHref: "tel:+554230354030",
  whatsappLink: "https://wa.me/554230354030",
  supportEmail: "suporte@teorema.inf.br",
  /** Google Maps embed used by most of the original pages. */
  mapEmbedSrc:
    "https://maps.google.com/maps?q=Rua%20Frei%20Caneca%201713%2C%20Santana%2C%20Guarapuava%2C%20PR%2C%20Brasil&z=16&output=embed",
} as const;

export const TEOREMA_LOGO: AppImage = {
  src: "/mobilidade/_shared/teorema-logo.png",
  alt: "Teorema Sistemas",
  width: 387,
  height: 83,
};

/** The header CTA every original page uses. */
export const DEMO_CTA: AppLink = {
  label: "Solicitar demonstração",
  href: TEOREMA.demoUrl,
  external: true,
};

/** Store icon + default wording, per store. */
export const STORES: Record<StoreId, { icon: AppImage; eyebrow: string; label: string }> = {
  googlePlay: {
    icon: { src: "/mobilidade/_shared/google-play.png", alt: "Google Play", width: 66, height: 77 },
    eyebrow: "Disponível no",
    label: "Google Play",
  },
  appStore: {
    icon: { src: "/mobilidade/_shared/app-store.png", alt: "App Store", width: 67, height: 76 },
    eyebrow: "Baixe na",
    label: "App Store",
  },
};

/** Interface strings of the shared section components (pt-BR). */
export const APP_UI = {
  openInNewTab: "Abrir em nova aba",
  previous: "Anterior",
  next: "Próxima",
  enlarge: "Ampliar",
  close: "Fechar",
  menu: "Menu",
  whatsappTooltip: "Fale pelo WhatsApp",
} as const;
