import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * V3ndor — aplicativo móvel de vendas (Teorema Vendor nas lojas). Não é o
 * ERP V3ndor Praxis de /vendor-praxis: outro produto, outra família de página.
 *
 * Source: reference/mobilidade-apps/v3ndor/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 *
 * The original "#materiais" block (slide carousel + three cards) is split
 * into a `presentation` section and a `materials` section, like the pilot.
 */

const IMG = "/mobilidade/v3ndor/img";
const PRESENTATION_PDF = "/mobilidade/v3ndor/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/v3ndor/manual.pdf";
const DOCS_URL = "https://docs.teorema.inf.br/doc/1fb37f78-64dd-11f1-93fa-0242ac1a0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/plataforma-teorema-v3ndor-gestao-comercial-integrada-e-inteligente/";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Profissional de vendas utilizando o celular na operação comercial",
  width: 760,
  height: 810,
};

/** Real app screens, all 420×647. */
const screen = (file: string, alt: string): AppImage => ({
  src: `${IMG}/${file}.webp`,
  alt,
  width: 420,
  height: 647,
});

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} da apresentação comercial do V3ndor`,
  width: 1100,
  height: 619,
}));

const content: AppLandingContent = {
  meta: {
    slug: "v3ndor",
    name: "V3ndor",
    title: "V3ndor | Vendas e clientes em um só fluxo",
    description:
      "Com o V3ndor, a equipe comercial organiza visitas, consulta informações de clientes, produtos e preços e registra pedidos em campo, com integração à gestão da empresa.",
    ogImage: hero,
    // The original header and footer use the V3ndor logo instead of Teorema's.
    logo: { src: `${IMG}/logo.webp`, alt: "V3ndor", width: 1554, height: 388 },
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.vendor.vendor",
      appStore: "https://apps.apple.com/br/app/teorema-vendor/id6451153440",
    },
  },

  nav: [
    { label: "Solução", href: "#solucao" },
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Como funciona", href: "#etapas" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "V3ndor · Mobilidade comercial",
    headline: "Seu comercial em movimento. *Seu processo sob controle.*",
    subtitle:
      "Com o V3ndor, a equipe comercial organiza visitas, consulta informações de clientes, produtos e preços e registra pedidos em campo, com integração à gestão da empresa.",
    actions: [
      { label: "Conheça a ferramenta", href: "#solucao" },
      { label: "Ler artigo no blog", href: BLOG_URL, external: true },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Disponível no", label: "Google Play" },
      { store: "appStore", eyebrow: "Baixe na", label: "App Store" },
    ],
    chips: ["Agenda CRM", "Clientes e financeiro", "Itens e preços", "Pedidos e recebimentos"],
    image: hero,
    phone: screen("tela-pedido", "Tela real protegida de criação de pedido no V3ndor"),
    // The eyebrow is the label that sits over the photo on the original page.
    floatingNote: {
      eyebrow: "Mais mobilidade na rotina de vendas",
      title: "Venda em campo",
      description: "Consulta, atendimento e pedido",
    },
  },

  sections: [
    {
      type: "spotlight",
      id: "solucao",
      eyebrow: "Do atendimento ao pedido",
      heading: "Da visita ao fechamento, *mais informação para vender.*",
      description:
        "O V3ndor reúne as principais etapas da rotina de vendas em campo. Antes de registrar o pedido, o vendedor pode consultar o cliente, acompanhar o atendimento e selecionar itens conforme as condições comerciais da empresa.",
      images: [
        screen("tela-agenda", "Tela real da agenda do V3ndor com informações de clientes protegidas"),
        screen("tela-cliente", "Tela real do cliente no V3ndor com dados protegidos"),
      ],
      imageKind: "screen",
      imageSide: "right",
      items: [
        {
          title: "Visitas organizadas",
          description: "Compromissos da agenda CRM, informações de atendimento e rotas para planejar o dia.",
        },
        {
          title: "Informação comercial na hora da negociação",
          description: "Clientes, históricos disponíveis, condições e consultas de itens e preços.",
        },
        {
          title: "Pedidos dentro do mesmo fluxo",
          description:
            "Escolha do cliente, inclusão de produtos, quantidades e observações até salvar ou sincronizar.",
        },
      ],
    },

    {
      type: "features",
      id: "funcionalidades",
      eyebrow: "Recursos que fazem diferença",
      heading: "Um aplicativo para *a rotina real de vendas.*",
      description:
        "Os recursos apresentados abaixo fazem parte das telas e do processo comercial documentados para o V3ndor.",
      marker: "icon",
      items: [
        {
          icon: "calendar",
          title: "Agenda e visitas",
          description: "Visualize compromissos, registre atendimentos e organize o percurso da equipe comercial.",
        },
        {
          icon: "users",
          title: "Carteira de clientes",
          description: "Consulte dados cadastrais, contatos e histórico disponível no sistema.",
        },
        {
          icon: "package",
          title: "Produtos e preços",
          description:
            "Localize itens e consulte tabelas de preços e disponibilidade conforme configurações do sistema.",
        },
        {
          icon: "plus",
          title: "Emissão de pedidos",
          description: "Selecione empresa, cliente, vendedor, condição de pagamento e inclua itens com quantidades.",
        },
        {
          icon: "wallet",
          title: "Recebimentos",
          description: "Registre valores e formas de pagamento nas rotinas de recebimento disponíveis.",
        },
        {
          icon: "map-pin",
          title: "Rotas e acompanhamento",
          description: "Consulte pontos e visitas no mapa e acompanhe a organização dos atendimentos externos.",
        },
      ],
    },

    {
      type: "steps",
      id: "etapas",
      eyebrow: "Como funciona",
      heading: "Da consulta à sincronização. *Um fluxo conectado.*",
      description:
        "Conheça as etapas principais do processo comercial, com os registros de atendimento e de pedidos realizados pelo aplicativo.",
      steps: [
        { title: "Acessar", description: "Abra o app e entre no ambiente da empresa." },
        { title: "Planejar", description: "Consulte agenda, visitas e informações da rota." },
        { title: "Consultar", description: "Verifique clientes, histórico, produtos e preços." },
        { title: "Montar", description: "Crie pedidos com itens, quantidades e condições." },
        { title: "Conferir", description: "Revise valores, dados e observações." },
        { title: "Sincronizar", description: "Envie os dados ao sistema quando houver conexão." },
      ],
      note: "**Trabalho em campo:** a geração de pedidos pode ocorrer sem internet após a configuração e a sincronização necessárias. O envio dos pedidos ao sistema requer conexão; o manual diferencia as opções de apenas salvar e sincronizar.",
    },

    {
      type: "spotlight",
      id: "pedido",
      eyebrow: "Venda sem perder contexto",
      heading: "Informação para negociar. *Controle para finalizar.*",
      description:
        "No momento do pedido, o vendedor consulta itens, seleciona condições e verifica o resumo antes da confirmação. As informações comerciais ficam registradas na mesma rotina, com menos necessidade de controles paralelos.",
      images: [
        screen("tela-produto", "Consulta de produto e preço no V3ndor, tela real com dados protegidos"),
        screen("tela-pedido", "Tela de pedido do V3ndor, dados protegidos"),
      ],
      imageKind: "screen",
      imageSide: "left",
      items: [
        {
          title: "Condições do pedido",
          description: "Empresa, cliente, vendedor, condição de pagamento e operação ficam reunidos no lançamento.",
        },
        {
          title: "Produtos e quantidades",
          description: "Inclua os itens e revise os valores de acordo com a tabela selecionada.",
        },
        {
          title: "Salvar ou sincronizar",
          description: "Após a conferência, escolha o encaminhamento adequado do pedido.",
        },
      ],
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Material comercial oficial",
      heading: "Veja cada etapa *mais de perto.*",
      description:
        "Explore a apresentação do V3ndor com 14 páginas, telas reais do aplicativo e o processo comercial explicado do início ao fim. Navegue pelas páginas ou baixe o PDF para compartilhar.",
      slides,
      pdf: { label: "Baixar PDF", href: PRESENTATION_PDF, download: true },
      // Title and subtitle of the carousel box on the original page.
      note: "Apresentação V3ndor · Processo comercial · 14 páginas",
    },

    {
      type: "materials",
      id: "materiais",
      // Sem título próprio: os três cards pertencem ao mesmo bloco da apresentação acima.
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação",
          title: "Material pronto para apresentar.",
          description:
            "Apresentação comercial completa, com navegação, telas reais e foco nas operações do V3ndor.",
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Manual operacional",
          title: "Conheça os procedimentos.",
          description:
            "Consulte a documentação oficial de referência do aplicativo, com orientações de acesso, pedidos e sincronização.",
          actions: [
            { label: "Consultar manual online", href: DOCS_URL, external: true },
            // O original só linka o Docs; o PDF do manual veio na pasta do marketing
            // (reference/mobilidade-apps/README.md: "use os dois"). O rótulo segue o
            // do piloto, porque a página original não tem um para este botão.
            { label: "Baixar manual em PDF", href: MANUAL_PDF, download: true },
          ],
        },
        {
          kind: "blog",
          eyebrow: "Blog V3ndor",
          title: "Gestão comercial integrada.",
          description:
            "Conheça o artigo sobre a plataforma V3ndor, suas soluções e a integração entre vendas e gestão empresarial.",
          actions: [{ label: "Ler artigo no blog", href: BLOG_URL, external: true }],
        },
      ],
      // TODO revisar com marketing: a frase fala do "pacote ZIP da landing page", que
      // não existe na página publicada — aqui o manual é baixado pelo botão do card.
      note: "O pacote ZIP da landing page também inclui o manual fornecido para esta apresentação.",
    },

    {
      type: "cta",
      // "contato" (o padrão deste tipo) é a seção seguinte, como no original.
      id: "demonstracao",
      eyebrow: "Leve o comercial mais longe",
      heading: "Mais mobilidade para vender. *Mais organização para gerir.*",
      description:
        "Veja como o V3ndor pode apoiar sua equipe de vendas e conectar a operação de campo às informações do sistema.",
      actions: [{ label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true }],
    },

    {
      type: "visit",
      id: "contato",
      eyebrow: "Fale conosco",
      heading: "Conheça o V3ndor *na prática.*",
      description:
        "Converse com a equipe da Teorema Sistemas, tire dúvidas e agende uma demonstração. Você também pode visitar a unidade em Guarapuava.",
      card: {
        title: "Contato comercial",
        description:
          "Atendimento para conhecer a plataforma e entender como o aplicativo se encaixa na operação de vendas.",
        rows: [
          { label: "Telefone:", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "Endereço:", value: "Rua Frei Caneca, 1713 – Santana, Guarapuava – PR, Brasil" },
          { label: "Site:", value: "teorema.inf.br/contato", href: TEOREMA.demoUrl },
        ],
        actions: [{ label: "Agendar demonstração", href: TEOREMA.demoUrl, external: true }],
      },
      map: {
        embedSrc: TEOREMA.mapEmbedSrc,
        title: "Localização da Teorema Sistemas em Guarapuava",
        link: {
          label: "Abrir localização no Google Maps",
          href: "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR%20Brasil",
          external: true,
        },
      },
    },
  ],

  footer: {
    description: "V3ndor · Aplicativo de mobilidade comercial integrado ao ecossistema Teorema Sistemas.",
    // "#top" leva ao topo do documento sem depender de um id (o original usa "#inicio").
    links: [{ label: "Voltar ao início ↑", href: "#top" }],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
