import { DEMO_CTA, TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Romaneio Teorema.
 *
 * Source: reference/solucoes/romaneio/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/romaneio/img";
const PRESENTATION_PDF = "/solucoes/romaneio/apresentacao.pdf";
const BLOG_URL = "https://teorema.inf.br/blog/romaneio-teorema-mais-controle-do-carregamento-ao-faturamento/";

const campaign = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 800 });

const CAMPAIGN_CAPTION = { title: "Imagem ilustrativa da campanha comercial." };

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Visão ilustrativa do processo Romaneio Teorema em operação de agregados",
  width: 1200,
  height: 675,
};

/** Slide titles of the original carousel, used in each page's alt text. */
const SLIDE_TITLES = [
  "Visão geral do Romaneio Teorema",
  "Contexto da operação",
  "Fluxo operacional",
  "Pesagem integrada",
  "Pedidos e condições comerciais",
  "Saldos a faturar",
  "Fechamento flexível",
  "Contratos e empenhos",
  "Visão gerencial",
  "Benefícios práticos",
  "Experiência de mercado",
  "Visão da campanha",
  "Conheça a solução",
];

/** The 13 pages of the presentation, in order. */
const slides: AppImage[] = SLIDE_TITLES.map((title, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de ${SLIDE_TITLES.length}: ${title}`,
  width: 1600,
  height: 900,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "romaneio",
    name: "Romaneio Teorema",
    title: "Romaneio Teorema | Do carregamento ao faturamento",
    description:
      "O Romaneio Teorema integra o registro de cargas, pedidos, contratos e saldos a faturar, trazendo mais clareza para a gestão de operações com grande movimentação.",
    ogImage: hero,
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#fluxo" },
    { label: "Fluxograma", href: "#processo-detalhado" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Agregados e mineração",
    headline: "Do carregamento ao faturamento. *Tudo conectado.*",
    subtitle:
      "O Romaneio Teorema integra o registro de cargas, pedidos, contratos e saldos a faturar, trazendo mais clareza para a gestão de operações com grande movimentação.",
    note: "Para pedreiras, mineradoras, concreteiras e distribuidoras de agregados.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça o processo", href: "#fluxo" },
    ],
    chips: [
      "Integração com pesagem",
      "Registro de carregamentos",
      "Pedidos e contratos",
      "Saldos a faturar",
      "Fechamento flexível",
    ],
    image: hero,
    imageLabel: { title: "Da pesagem ao faturamento" },
  },

  sections: [
    {
      type: "features",
      id: "recursos",
      eyebrow: "Por que Romaneio",
      heading: "Mais controle em cada etapa *da operação.*",
      description:
        "Pedidos, condições comerciais, pesagens e faturamento reunidos no mesmo processo, com menos controles paralelos.",
      items: [
        {
          tag: "Pesagem",
          title: "Integração com balança",
          description:
            "O peso pode ser capturado diretamente pelo sistema quando há integração configurada, diminuindo lançamentos manuais.",
        },
        {
          tag: "Carregamentos",
          title: "Registros vinculados",
          description:
            "Relacione a movimentação ao cliente, produto, pedido e condições comerciais correspondentes.",
        },
        {
          tag: "Comercial",
          title: "Negociação flexível",
          description:
            "Atenda pedidos com quantidade definida ou retiradas contínuas, conforme a forma de negociar.",
        },
        {
          tag: "Saldos",
          title: "Entregue, mas não faturado",
          description: "Visualize carregamentos pendentes e confira o que ainda precisa entrar no fechamento.",
        },
        {
          tag: "Fechamento",
          title: "Períodos configuráveis",
          description: "Organize o faturamento quinzenal, mensal ou conforme a política comercial acordada.",
        },
        {
          tag: "Gestão",
          title: "Visão gerencial",
          description:
            "Acompanhe registros e utilize relatórios e recursos de auditoria conforme a configuração da operação.",
        },
      ],
    },
    {
      type: "steps",
      id: "fluxo",
      eyebrow: "Visão geral",
      heading: "Da pesagem ao faturamento, *em cinco etapas.*",
      description: "Um fluxo conectado, desenhado para acompanhar a movimentação real do pátio.",
      steps: [
        { title: "Pesagem", description: "Registre a carga e capture o peso pela balança integrada, quando disponível." },
        { title: "Romaneio", description: "Documente a movimentação de cada carregamento." },
        { title: "Pedido", description: "Associe cliente, produto, preços e condições da negociação." },
        { title: "Saldo", description: "Acompanhe o que já saiu e ainda não foi faturado." },
        { title: "Fechamento", description: "Fature no período definido pela empresa ou contrato." },
      ],
      // The original note box also has a "Leia no blog oficial ↗" button (BLOG_URL); steps
      // have no actions, so the article is linked in "materiais" and "contato".
      note: "**Do pátio à gestão. Sem perder o histórico.** Mais informação durante a rotina, menos conferência manual no fechamento.",
    },
    {
      type: "spotlight",
      eyebrow: "Integração operacional",
      heading: "Cada pesagem faz parte *da história da carga.*",
      description:
        "O Romaneio pode receber informações da balança rodoviária, reduzindo a necessidade de digitação manual e a chance de divergências.",
      images: [campaign("pesagem", "Material visual ilustrativo sobre segurança e controle de cargas")],
      imageSide: "right",
      imageCaption: CAMPAIGN_CAPTION,
      items: [
        {
          title: "Peso capturado",
          description: "informação vinculada ao processo quando a integração está disponível.",
        },
        { title: "Movimentação registrada", description: "dados associados à operação e ao carregamento." },
        { title: "Consultas organizadas", description: "histórico disponível para conferência e acompanhamento." },
      ],
    },
    {
      type: "spotlight",
      eyebrow: "Saldos a faturar",
      heading: "Tudo o que foi entregue, *sob controle até o faturamento.*",
      description:
        "Visualize as cargas já entregues e ainda pendentes de cobrança. Ao faturar, a carga deixa de compor o saldo em aberto.",
      images: [campaign("saldos", "Campanha visual: saldos a faturar")],
      imageCaption: CAMPAIGN_CAPTION,
      items: [
        { title: "Identifique pendências", description: "não perca o histórico das entregas." },
        { title: "Conferência centralizada", description: "acompanhe cliente, produto, preço e pedido." },
        {
          title: "Fechamento com clareza",
          description: "reduza controles paralelos e conferências de comprovantes.",
        },
      ],
    },
    {
      type: "spotlight",
      eyebrow: "Flexibilidade comercial",
      heading: "Negociações diferentes. *Controle no mesmo sistema.*",
      description:
        "O Romaneio permite organizar contratos, pedidos e períodos de fechamento respeitando a rotina de cada negócio.",
      images: [campaign("flexibilidade", "Campanha ilustrativa de pedidos contratos e faturamento")],
      imageSide: "right",
      imageCaption: CAMPAIGN_CAPTION,
      items: [
        {
          title: "Pedidos por volume",
          description: "com quantidade definida ou retiradas contínuas, conforme a operação.",
        },
        {
          title: "Contratos e empenhos",
          description: "condições separadas por negociação, inclusive no fornecimento público.",
        },
        { title: "Fechamento por período", description: "quinzenal, mensal ou conforme o acordo comercial." },
      ],
    },
    {
      // The original is a flowchart: two inputs ("Dados que alimentam a operação":
      // "Origem da carga" → Pesagem do caminhão, "Dados comerciais" → Pedido e contrato)
      // converge on 03 Registro do Romaneio, then 04–07 in sequence. Rendered as 7 steps;
      // the small input labels have no slot in the steps section.
      type: "steps",
      id: "processo-detalhado",
      eyebrow: "Mapa do processo",
      heading: "Como o Romaneio conecta *cada etapa.*",
      description:
        "Da pesagem à cobrança, acompanhe o caminho da carga e saiba o que permanece pendente de faturamento.",
      steps: [
        {
          title: "Pesagem do caminhão",
          description: "Registro do peso, com captura pela balança integrada quando disponível.",
        },
        {
          title: "Pedido e contrato",
          description: "Cliente, produto, preço, volume e condições comerciais da negociação.",
        },
        {
          title: "Registro do Romaneio",
          description:
            "Cada carregamento é documentado e vinculado às informações da operação e à negociação correspondente.",
        },
        {
          title: "Carga entregue",
          description: "A movimentação é registrada e pode ser acompanhada no histórico.",
        },
        {
          title: "Saldos a faturar",
          description: "As cargas entregues e ainda não faturadas permanecem identificadas.",
        },
        {
          title: "Fechamento",
          description: "Apuração quinzenal, mensal ou em outro período previsto na negociação.",
        },
        { title: "Faturamento", description: "Os romaneios faturados deixam de compor o saldo pendente." },
      ],
      note: "**Resultado:** mais rastreabilidade entre a carga e a cobrança, com menos controles paralelos e conferências manuais.",
    },
    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação comercial",
      heading: "Explore a solução *em 13 páginas.*",
      description:
        "Uma apresentação objetiva com o fluxo, os diferenciais e as imagens comerciais do Romaneio Teorema. Navegue sem sair desta página.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      // The original also has "Leia o artigo no blog oficial ↗" (BLOG_URL) under the
      // carousel; the presentation section has a single link, so the article is in "materiais".
      note: "Use as setas, as miniaturas ou deslize a imagem no celular.",
    },
    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais para conhecer a solução",
      heading: "Apresentação comercial e *informações oficiais.*",
      description:
        "Acesse a apresentação e leia o conteúdo publicado pela equipe Teorema sobre o Romaneio.",
      // On the original page these are two plain buttons with no card titles; the
      // titles below reuse wording from the same page.
      items: [
        {
          kind: "presentation",
          title: "Apresentação comercial",
          actions: [{ label: "Baixar apresentação (PDF)", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "blog",
          title: "Blog oficial",
          actions: [{ label: "Ler matéria no blog", href: BLOG_URL, external: true }],
        },
      ],
    },
    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Dúvidas frequentes",
      heading: "O que você *precisa saber.*",
      items: [
        {
          question: "O Romaneio pode se integrar à balança rodoviária?",
          answer:
            "Sim. A solução prevê essa possibilidade, conforme a integração adotada e as condições técnicas da operação.",
        },
        {
          question: "É possível trabalhar com pedidos de volume sem limite fechado?",
          answer:
            "Segundo o conteúdo institucional, dependendo da operação, o pedido pode permitir retiradas contínuas sem quantidade previamente definida.",
        },
        {
          question: "Como funciona o recurso Saldos a Faturar?",
          answer:
            "Ele acompanha os carregamentos que já aconteceram, mas que ainda não foram faturados. O saldo é atualizado quando ocorre o faturamento correspondente.",
        },
        {
          question: "O fechamento pode ser quinzenal ou mensal?",
          answer: "Sim. O período pode acompanhar a política comercial ou o contrato firmado com o cliente.",
        },
        {
          question: "O sistema atende contratos e empenhos públicos?",
          answer:
            "O conteúdo institucional descreve a separação de pedidos e condições negociadas, inclusive em operações com licitações, contratos e empenhos.",
        },
      ],
    },
    {
      // On the original page the closing section is a light band with a picture, not a
      // dark CTA band, so it stays a spotlight to keep the image.
      type: "spotlight",
      id: "contato",
      eyebrow: "Teorema Sistemas",
      heading: "Da mina ao resultado. *Com mais clareza na gestão.*",
      description:
        "Fale com nossa equipe e veja como o Romaneio Teorema pode atender às particularidades da sua operação.",
      images: [campaign("contato", "Campanha comercial de integração do Romaneio")],
      imageSide: "right",
      imageCaption: { title: "Imagem promocional ilustrativa." },
      actions: [
        { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
        { label: "Ler o artigo completo", href: BLOG_URL, external: true },
      ],
    },
  ],

  footer: {
    // The original footer has the tagline plus an address block ("Teorema Sistemas" +
    // address + contact link); the address goes after the tagline.
    description:
      "Romaneio Teorema · Solução para operações com grande movimentação de cargas. Material comercial com imagens ilustrativas. Teorema Sistemas · Rua Frei Caneca, 1713 · Santana · Guarapuava/PR",
    links: [{ label: "teorema.inf.br/contato", href: TEOREMA.demoUrl, external: true }],
    copyright: "© {year} Teorema Sistemas. Material demonstrativo comercial.",
  },
};

export default content;
