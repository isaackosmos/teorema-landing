import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Printer — conector de impressão Bluetooth para quem usa o V3ndor.
 * Só Android: não existe App Store nem manual.pdf; o "manual" é o guia de
 * configuração no Docs Teorema.
 *
 * Source: reference/mobilidade-apps/teorema-printer/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 *
 * The original "#materiais" block (slide carousel + two cards) is split
 * into a `presentation` section and a `materials` section, like the pilot.
 */

const IMG = "/mobilidade/teorema-printer/img";
const PRESENTATION_PDF = "/mobilidade/teorema-printer/apresentacao.pdf";
const PLAY_URL = "https://play.google.com/store/apps/details?id=br.inf.teorema.vendorprinter";
const DOCS_URL = "https://docs.teorema.inf.br/doc/98b22caa-64e0-11f1-af81-0242ac1a0002";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR%20Brasil";

/** The one real screen of the app; the original page shows it twice, with different alts. */
const screen = (alt: string): AppImage => ({
  src: `${IMG}/hero-tela.webp`,
  alt,
  width: 410,
  height: 869,
});

const heroScreen = screen(
  "Tela real do Teorema Printer mostrando finalizar aplicativo, checar permissão Bluetooth e testar impressão",
);

/** The 2 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 2 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} da apresentação Teorema Printer`,
  width: 1400,
  height: 788,
}));

const content: AppLandingContent = {
  meta: {
    slug: "teorema-printer",
    name: "Teorema Printer",
    title: "Teorema Printer | A impressão acompanha sua venda",
    description:
      "O Teorema Printer conecta a plataforma V3ndor a impressoras térmicas Datecs compatíveis, por Bluetooth. Uma solução prática para imprimir DANFE e boletos direto da rotina comercial.",
    // The hero has no photo: its image is the app screen.
    // The hero has no photo (only a portrait app screen), so the landscape cover slide is the share image.
    ogImage: slides[0],
    stores: {
      googlePlay: PLAY_URL,
    },
  },

  nav: [
    { label: "Solução", href: "#solucao" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Baixar app", href: "#baixar" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade e impressão",
    headline: "A impressão *acompanha sua venda.*",
    subtitle:
      "O **Teorema Printer** conecta a plataforma **V3ndor** a impressoras térmicas **Datecs compatíveis**, por Bluetooth. Uma solução prática para imprimir **DANFE e boletos** direto da rotina comercial.",
    note: "Exclusivo para quem utiliza a plataforma V3ndor · Android",
    // The original hero has no store badges: its primary button is the Play link.
    actions: [
      { label: "Baixar no Google Play", href: PLAY_URL, external: true },
      { label: "Conheça a ferramenta ↓", href: "#apresentacao" },
      { label: "Guia de configuração", href: DOCS_URL, external: true },
    ],
    chips: ["Conexão Bluetooth", "Impressoras Datecs", "DANFE e boletos", "Integração com V3ndor"],
    phone: heroScreen,
    brandMark: {
      src: `${IMG}/v3ndor-logo.webp`,
      alt: "V3ndor, plataforma integrada ao Teorema Printer",
      width: 1554,
      height: 388,
    },
    floatingNote: {
      eyebrow: "Tela real do aplicativo",
      title: "Conecte e imprima",
      description: "Mais agilidade para quem trabalha com o V3ndor.",
    },
  },

  sections: [
    {
      type: "features",
      id: "solucao",
      eyebrow: "Vantagens da solução",
      heading: "Do V3ndor à impressão, *sem complicar a rotina.*",
      description:
        "Um aplicativo complementar pensado para quem já utiliza a solução de vendas da Teorema e precisa imprimir documentos com uma impressora térmica Bluetooth compatível.",
      items: [
        {
          title: "V3ndor integrado",
          description:
            "O Teorema Printer funciona em conjunto com a plataforma V3ndor, apoiando as impressões necessárias à operação comercial.",
        },
        {
          title: "Impressão de documentos",
          description:
            "Mais praticidade para imprimir DANFE e boletos gerados na plataforma, utilizando dispositivos compatíveis.",
        },
        {
          title: "Conexão Bluetooth",
          description:
            "A comunicação com impressoras térmicas Datecs compatíveis acontece por Bluetooth, sem precisar de cabo entre o celular e a impressora.",
        },
      ],
    },

    {
      type: "spotlight",
      id: "ferramenta",
      eyebrow: "Simples e funcional",
      heading: "Uma ferramenta para *imprimir com praticidade.*",
      description:
        "O aplicativo foi desenvolvido como uma ponte entre a rotina do V3ndor e a impressora térmica, com comandos diretos para conferir a conexão e testar a impressão.",
      images: [screen("Tela original do aplicativo Teorema Printer")],
      imageKind: "screen",
      imageSide: "left",
      imageCaption: { title: "Captura real do Teorema Printer para Android." },
      items: [
        {
          title: "Permissão Bluetooth",
          description: "A tela do aplicativo permite verificar a permissão de Bluetooth do dispositivo.",
        },
        {
          title: "Teste de impressão",
          description: "Um comando próprio ajuda a testar o funcionamento da impressão após a configuração.",
        },
        {
          title: "Orientação oficial",
          description:
            "O guia de configuração Datecs Vendor da Teorema reúne as orientações necessárias para preparar a integração.",
        },
      ],
    },

    {
      type: "steps",
      id: "como-funciona",
      eyebrow: "Funcionamento",
      heading: "Três etapas para *levar a impressão à operação.*",
      description:
        "O fluxo é simples, respeitando a configuração do aplicativo, o dispositivo Android e a impressora térmica compatível.",
      steps: [
        {
          title: "Utilize o V3ndor",
          description: "É necessário utilizar a plataforma V3ndor da Teorema, integrada ao processo de vendas.",
        },
        {
          title: "Configure a conexão",
          description:
            "Instale o Printer no Android e siga o guia oficial para conectar a impressora Datecs compatível via Bluetooth.",
        },
        {
          title: "Teste e imprima",
          description:
            "Verifique a permissão Bluetooth, realize o teste e utilize a impressão de DANFE e boletos conforme os recursos disponíveis no sistema.",
        },
      ],
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Materiais do aplicativo",
      heading: "Conheça o Teorema Printer *de perto.*",
      description:
        "Navegue pelas duas páginas da apresentação comercial e acesse os materiais oficiais para instalar e configurar o aplicativo.",
      slides,
      pdf: { label: "Baixar PDF", href: PRESENTATION_PDF, download: true },
    },

    {
      type: "materials",
      id: "materiais",
      // Sem título próprio: os dois cards pertencem ao mesmo bloco da apresentação acima.
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação comercial",
          title: "Da conexão à impressão",
          description:
            "Apresentação em duas páginas sobre a integração V3ndor, impressoras Datecs e as principais funções do Teorema Printer.",
          actions: [
            { label: "Baixar PDF", href: PRESENTATION_PDF, download: true },
            // No original este botão abre o slide ampliado; aqui leva ao carrossel.
            { label: "Ver apresentação", href: "#apresentacao" },
          ],
        },
        {
          kind: "docs",
          eyebrow: "Guia oficial de configuração",
          title: "Como configurar a impressora",
          description:
            "Acesse a documentação **Configuração Impressora Datecs Vendor** para consultar o procedimento oficial da Teorema.",
          actions: [{ label: "Abrir guia no Docs", href: DOCS_URL, external: true }],
        },
      ],
    },

    {
      type: "download",
      id: "baixar",
      eyebrow: "Disponível para Android",
      heading: "Leve o Teorema Printer para a sua rotina.",
      description:
        "Se sua empresa utiliza a plataforma V3ndor e precisa realizar impressões por Bluetooth com impressoras Datecs compatíveis, instale o aplicativo pela loja oficial.",
      card: {
        title: "Teorema Printer",
        description:
          "Download oficial pelo Google Play. O aplicativo é um complemento para usuários V3ndor e está disponível para **Android**.",
      },
      // Só Android: nenhum badge de App Store.
      badges: [{ store: "googlePlay", eyebrow: "Baixar no", label: "Google Play" }],
      // TODO revisar com marketing: a frase cita o "levantamento de aplicativos", um
      // documento interno. Talvez o público deva ler apenas que o app é só para Android.
      note: "Não há link de versão para iPhone informado no levantamento de aplicativos.",
    },

    {
      type: "visit",
      id: "contato",
      eyebrow: "Teorema Sistemas",
      heading: "Conte com a Teorema para *seguir conectado.*",
      description:
        "Fale com nossa equipe para conhecer a integração ou visitar nossa unidade em Guarapuava, no Paraná.",
      card: {
        title: "Fale com nossa equipe",
        description: "Nosso time está disponível para orientar sobre os produtos e o uso da plataforma V3ndor.",
        rows: [
          { label: "Telefone / WhatsApp", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "Endereço", value: "Rua Frei Caneca, 1713 · Santana · Guarapuava/PR · CEP 85070-170" },
        ],
        actions: [
          { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
          { label: "Como chegar", href: MAPS_URL, external: true },
        ],
      },
      map: {
        embedSrc: TEOREMA.mapEmbedSrc,
        title: "Localização da Teorema Sistemas em Guarapuava, Paraná",
        link: { label: "Abrir no Google Maps", href: MAPS_URL, external: true },
      },
    },
  ],

  footer: {
    // TODO revisar com marketing: "a impressora ilustrada" era um desenho em SVG no
    // hero do original (sem arquivo de imagem), que a página nova não reproduz.
    description:
      "Teorema Printer · Conector de impressão Bluetooth para quem utiliza a plataforma V3ndor. As imagens de interface são capturas reais do aplicativo; a impressora ilustrada é meramente representativa.",
    // "#top" leva ao topo do documento sem depender de um id (o original usa "#inicio").
    links: [
      { label: "Voltar ao início", href: "#top" },
      { label: "Apresentação", href: "#apresentacao" },
      { label: "Site da Teorema", href: TEOREMA.siteUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
