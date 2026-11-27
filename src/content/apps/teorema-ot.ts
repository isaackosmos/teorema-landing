import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema OT — Ordem de Transformação.
 *
 * Source: reference/mobilidade-apps/teorema-ot/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/mobilidade/teorema-ot/img";
const PRESENTATION_PDF = "/mobilidade/teorema-ot/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-ot/manual.pdf";
const VIDEO = "/mobilidade/teorema-ot/video-demonstracao.mp4";
const DOCS_URL = "https://docs.teorema.inf.br/doc/7480f690-c3f9-11f1-8786-0242ac1a0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/ot-2-ordem-de-transformacao-o-controle-da-producao-onde-ela-realmente-acontece/";
const MAPS_URL = "https://maps.app.goo.gl/uaFEerLhi7X55HP99";
/** WhatsApp link with the prefilled message of the original page. */
const WHATSAPP_LINK =
  "https://wa.me/554230354030?text=Ol%C3%A1%21%20Gostaria%20de%20agendar%20uma%20demonstra%C3%A7%C3%A3o%20do%20Teorema%20Ordem%20de%20Transforma%C3%A7%C3%A3o%20-%20OT.";

/** Portrait photo of the original hero, cropped the way the original page frames it. */
const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Operador no chão de fábrica utilizando o aplicativo Teorema Ordem de Transformação - OT no celular",
  width: 450,
  height: 560,
};

/** The 14 pages of the presentation, in order, with the captions of the original carousel. */
const slides: AppImage[] = [
  "Capa: Teorema Ordem de Transformação – OT",
  "Visão geral do processo",
  "Primeiro acesso ao aplicativo",
  "Seleção do processo de produção",
  "Abertura de uma nova transformação",
  "Registro de entradas, saídas, perdas e quebras",
  "Controle de lotes e rastreabilidade",
  "Paradas de máquina e tempo de produção",
  "Acompanhamento por máquina",
  "Sincronização e operação offline",
  "Finalização da transformação",
  "Impressão de etiquetas",
  "Configuração da impressão no servidor",
  "Conheça o aplicativo e solicite uma demonstração",
].map((caption, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1}: ${caption}`,
  width: 1280,
  height: 720,
}));

const content: AppLandingContent = {
  meta: {
    slug: "teorema-ot",
    name: "Teorema OT",
    title: "Teorema Ordem de Transformação - OT | Controle da produção",
    description:
      "Com o Teorema Ordem de Transformação - OT, cada apontamento nasce onde a operação acontece. Mais visibilidade por máquina, rastreabilidade por lote e informações organizadas do início ao fim.",
    ogImage: hero,
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.ot2",
      appStore: "https://apps.apple.com/br/app/teorema-ot/id6819391613",
    },
    whatsappLink: WHATSAPP_LINK,
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#funcionamento" },
    { label: "Vídeo", href: "#video" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Baixar app", href: "#downloads" },
    { label: "Contato", href: "#contato" },
    { label: "Visite-nos", href: "#visite" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade industrial",
    headline: "A produção acontece. *O controle acompanha.*",
    subtitle:
      "Com o **Teorema Ordem de Transformação - OT**, cada apontamento nasce onde a operação acontece. Mais visibilidade por máquina, rastreabilidade por lote e informações organizadas do início ao fim.",
    // The original hero has no store buttons: it links to the download section instead.
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta", href: "#funcionamento" },
      { label: "Ler o blog", href: BLOG_URL, external: true },
      { label: "Baixe o aplicativo para Android ou iPhone", href: "#downloads" },
    ],
    chips: ["Controle por máquina", "Lotes e etiquetas", "Apontamentos no celular"],
    image: hero,
    imageLabel: { eyebrow: "Tecnologia na linha de produção", title: "Mais informação em cada etapa." },
    floatingNote: {
      title: "Produção conectada",
      description: "Informação do chão de fábrica até a gestão.",
    },
  },

  sections: [
    {
      type: "highlights",
      items: [
        { marker: "01", description: "fluxo integrado para acompanhar a transformação" },
        { marker: "06+", description: "etapas de controle e acompanhamento da operação" },
        // On the original page the product name itself is the marker; it is too long
        // for the marker slot, so it goes in the title.
        {
          marker: "OT",
          title: "Ordem de Transformação - OT",
          description: "mobilidade, apontamentos e rastreabilidade",
        },
      ],
    },

    {
      type: "features",
      id: "recursos",
      eyebrow: "Funcionalidades da solução",
      heading: "Mais controle no chão de fábrica. *Mais clareza na gestão.*",
      description:
        "Uma ferramenta pensada para acompanhar, controlar e identificar cada etapa da produção, com registros próximos da rotina dos operadores.",
      // Icon cards, as on the original page.
      marker: "icon",
      items: [
        {
          icon: "factory",
          title: "Transformações por máquina",
          description: "Acompanhe operações abertas e identifique máquina, operador e andamento em cada etapa.",
        },
        {
          icon: "clipboard-list",
          title: "Apontamentos na operação",
          description: "Registre entradas, saídas, perdas e quebras diretamente no chão de fábrica.",
        },
        {
          icon: "layers",
          title: "Lotes e rastreabilidade",
          description: "Selecione os lotes utilizados, informe quantidades e acompanhe os saldos dos itens.",
        },
        {
          icon: "tag",
          title: "Etiquetas integradas",
          description: "Identifique os produtos e complemente o controle de lotes com impressão de etiquetas.",
        },
        {
          icon: "clock",
          title: "Paradas e movimentações",
          description: "Registre paradas, encerre uma operação e dê sequência à próxima com mais organização.",
        },
        {
          icon: "shield-check",
          title: "Do início à finalização",
          description: "Inicie, acompanhe, finalize e reabra transformações conforme o fluxo da produção.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Fluxo da transformação",
      heading: "Do primeiro apontamento à *operação concluída.*",
      description:
        "A Ordem de Transformação - OT organiza a jornada da transformação em um processo intuitivo, acompanhando as informações que surgem ao longo do trabalho.",
      steps: [
        { title: "Iniciar", description: "Turno, máquina e jornada dão início à transformação." },
        { title: "Acompanhar", description: "Visualize as operações abertas e o andamento por máquina." },
        { title: "Apontar", description: "Registre entradas, saídas, perdas, quebras e paradas." },
        { title: "Identificar", description: "Associe os lotes e acompanhe as quantidades utilizadas." },
        { title: "Etiquetar", description: "Imprima etiquetas e mantenha os itens identificados." },
        { title: "Finalizar", description: "Conclua a transformação e organize o histórico da operação." },
      ],
    },

    {
      type: "spotlight",
      id: "mobilidade",
      eyebrow: "A informação nasce na operação",
      heading: "Produção conectada *desde o início.*",
      description:
        "Ao iniciar uma transformação, o operador informa turno, máquina e jornada. O aplicativo identifica automaticamente a data de abertura e o operador, enquanto os apontamentos acompanham a movimentação dos materiais e a evolução do trabalho.",
      paragraphs: [
        "Na funcionalidade **Transformações por Máquinas**, é possível visualizar as operações abertas, identificar eventos e registrar paradas ou a finalização de cada etapa.",
      ],
      images: [
        {
          src: `${IMG}/operacao.webp`,
          alt: "Material ilustrativo oficial do Teorema Ordem de Transformação - OT: início da transformação por turno, máquina e jornada",
          width: 780,
          height: 780,
        },
      ],
      bullets: [
        "Menos distância entre o registro e a realidade da fábrica",
        "Informações organizadas por equipamento",
        "Identificação e histórico dos lotes",
        "Mais praticidade na operação diária",
      ],
      actions: [{ label: "Veja o vídeo da Ordem de Transformação - OT", href: "#video" }],
      storeLinks: true,
    },

    {
      type: "download",
      id: "downloads",
      eyebrow: "Mobilidade para sua indústria",
      heading: "Teorema Ordem de Transformação - OT no seu celular. *Baixe aqui e aproveite.*",
      description:
        "Leve os apontamentos para onde a transformação acontece. Escolha a loja do seu dispositivo e conheça o aplicativo Teorema Ordem de Transformação - OT.",
      badges: [
        {
          store: "googlePlay",
          eyebrow: "Disponível no",
          label: "Google Play",
          description: "Para Android",
          // This button of the original page carries "&hl=pt_BR".
          href: "https://play.google.com/store/apps/details?id=br.inf.teorema.ot2&hl=pt_BR",
        },
        { store: "appStore", eyebrow: "Disponível na", label: "App Store", description: "Para iPhone" },
      ],
      // Decorative on the original page (empty alt), shown inside a device frame.
      images: [{ src: `${IMG}/download.webp`, alt: "", width: 440, height: 780 }],
      note: "Antes de instalar, confira se o desenvolvedor exibido na loja é **Teorema Sistemas**. Para configurar a integração com sua operação, fale com nossa equipe.",
      helpLink: {
        label: "Precisa de ajuda ou quer uma demonstração? Fale conosco",
        href: TEOREMA.demoUrl,
        external: true,
      },
    },

    {
      type: "video",
      id: "video",
      eyebrow: "Assista à demonstração",
      heading: "Veja a produção onde ela realmente acontece.",
      description:
        "Conheça na prática o fluxo da Ordem de Transformação: abertura da transformação, acompanhamento por máquina, apontamentos, lotes, etiquetas e finalização.",
      src: VIDEO,
      poster: {
        src: `${IMG}/video-poster.webp`,
        alt: "Vídeo de demonstração do Teorema Ordem de Transformação - OT",
        width: 800,
        height: 800,
      },
      bullets: [
        "O aplicativo na rotina do operador",
        "Registros durante a produção",
        "Lotes, identificação e rastreabilidade",
      ],
      caption: "Vídeo demonstrativo fornecido pela Teorema Sistemas",
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Conheça a ferramenta na prática",
      heading: "Da abertura à finalização. *Veja cada etapa.*",
      description:
        "Explore a apresentação do **Teorema Ordem de Transformação - OT**, com 14 páginas e telas reais do aplicativo, mostrando cada etapa do processo produtivo. Avance pelos slides abaixo e conheça a ferramenta em detalhes.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Navegue pelas setas ou deslize para os lados no celular. Para ampliar, abra a apresentação em PDF.",
    },

    {
      type: "materials",
      id: "materiais",
      // On the original page these two cards close the presentation section and
      // have no heading of their own.
      items: [
        {
          kind: "presentation",
          title: "Apresentação do aplicativo",
          description:
            "Conheça as 14 páginas com as telas de acesso, apontamentos, lotes, máquinas, sincronização e etiquetas.",
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          title: "Manual operacional do seu App",
          description:
            "Consulte as orientações detalhadas de operação, configuração, apontamentos e impressão de etiquetas.",
          actions: [
            { label: "Baixe o manual operacional aqui", href: DOCS_URL, external: true },
            // The original page only links the Docs manual. The PDF comes from the same
            // marketing package (README: "Use os dois"); the label is the one the other
            // app pages use for it.
            { label: "Baixar manual em PDF", href: MANUAL_PDF, download: true },
          ],
        },
      ],
      // The blog article is linked from the hero on the original page; repeated here
      // with the same label so it sits with the other materials.
      footerLink: { label: "Ler o blog", href: BLOG_URL, external: true },
    },

    {
      type: "quotes",
      eyebrow: "Tecnologia próxima da operação",
      heading: "Construído para a realidade *de quem produz.*",
      description:
        "Da consultoria à implantação, a Teorema valoriza o entendimento dos processos e o acompanhamento dos clientes.",
      items: [
        {
          quote:
            "Quanto mais simples for registrar o que está acontecendo na operação, melhor será a informação que chega para a gestão.",
          name: "Anderson Silvestre",
          role: "Analista de Implantação · Teorema Sistemas",
        },
        {
          quote:
            "Agora temos as informações em tempo real. Conseguimos corrigir os lançamentos que estavam sendo feitos de forma errada.",
          name: "Fabrízio Chemim",
          role: "Vinagres Chemim · Ponta Grossa (PR)",
        },
      ],
    },

    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Perguntas frequentes",
      heading: "Sua produção merece respostas *claras.*",
      description:
        "As principais dúvidas sobre o Teorema Ordem de Transformação - OT e como começar a utilizar a ferramenta.",
      items: [
        {
          question: "O que é o Teorema Ordem de Transformação - OT?",
          answer:
            "É o aplicativo de Ordem de Transformação da Teorema Sistemas, criado para registrar e acompanhar etapas da produção diretamente na operação, aproximando o chão de fábrica da gestão.",
        },
        {
          question: "É possível acompanhar a produção por máquina?",
          answer:
            "Sim. A funcionalidade Transformações por Máquinas permite consultar operações abertas, identificar máquinas e operadores e registrar eventos da transformação.",
        },
        {
          question: "Quais informações podem ser apontadas?",
          answer:
            "Durante a transformação, é possível registrar entradas, saídas, perdas, quebras e paradas, além de trabalhar com informações de lotes e etiquetas.",
        },
        {
          question: "O aplicativo pode trabalhar sem conexão?",
          answer:
            "O Teorema Ordem de Transformação - OT tem recursos para apontamentos sem internet. As condições de operação e sincronização devem ser verificadas com a equipe de implantação conforme a configuração da empresa.",
        },
        {
          question: "Como solicitar uma demonstração?",
          answer:
            "Utilize os botões de contato desta página para conversar pelo WhatsApp com a Teorema, ligar para (42) 3035-4030 ou acessar o formulário oficial de contato.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Vamos transformar a sua produção?",
      heading: "Mais informação. Mais controle. *Mais resultados.*",
      description:
        "Conheça o Teorema Ordem de Transformação - OT e descubra como a tecnologia pode acompanhar a realidade da sua operação. Nossa equipe está pronta para apresentar as funcionalidades e entender as necessidades da sua empresa.",
      actions: [{ label: "Agendar uma demonstração", href: TEOREMA.demoUrl, external: true }],
      contactCard: {
        title: "Fale com a Teorema Sistemas",
        rows: [
          { label: "Telefone e WhatsApp comercial", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          {
            label: "E-mail de suporte da Teorema",
            value: TEOREMA.supportEmail,
            href: `mailto:${TEOREMA.supportEmail}`,
          },
          { label: "Rua Frei Caneca, 1713 · Santana · 85070-170", value: "Guarapuava, Paraná" },
        ],
        actions: [
          { label: "Conversar pelo WhatsApp", href: WHATSAPP_LINK, external: true },
          { label: "Abrir formulário de contato", href: TEOREMA.demoUrl, external: true },
        ],
      },
    },

    {
      type: "visit",
      id: "visite",
      eyebrow: "Sede principal · Guarapuava/PR",
      heading: "Visite nossa *unidade.*",
      description:
        "Um time próximo de você, com atendimento presencial, rede de agentes e suporte remoto para todo o Brasil.",
      card: {
        eyebrow: "Teorema Sistemas",
        title: "Estamos aqui para receber você.",
        lines: ["Rua Frei Caneca, 1713 — Santana", "CEP 85070-170 · Guarapuava, Paraná · Brasil"],
        rows: [
          { label: "Telefone e WhatsApp", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "E-mail", value: TEOREMA.supportEmail, href: `mailto:${TEOREMA.supportEmail}` },
          {
            label: "Atendimento",
            value: "Segunda a sexta: 8h30–12h e 13h30–18h · Sábado (plantão): 8h30–12h",
          },
        ],
        actions: [
          { label: "Ver localização no Google Maps", href: MAPS_URL, external: true },
          { label: "Fale conosco", href: TEOREMA.demoUrl, external: true },
        ],
      },
      map: {
        // The embed of this page's original, which differs from TEOREMA.mapEmbedSrc.
        embedSrc:
          "https://www.google.com/maps?q=Rua%20Frei%20Caneca%201713%2C%20Santana%2C%20Guarapuava%2C%20Paran%C3%A1%2C%20Brasil&output=embed",
        title: "Localização da Teorema Sistemas em Guarapuava",
        link: { label: "Visitar no Google Maps", href: MAPS_URL, external: true },
      },
    },
  ],

  footer: {
    description: "Teorema Ordem de Transformação - OT · Tecnologia que transforma a sua gestão.",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Como funciona", href: "#funcionamento" },
      { label: "Vídeo", href: "#video" },
      { label: "Baixar app", href: "#downloads" },
      { label: "Visite nossa unidade", href: "#visite" },
      { label: "Site Teorema", href: TEOREMA.siteUrl, external: true },
      { label: "Privacidade", href: "https://teorema.inf.br/politica/", external: true },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
