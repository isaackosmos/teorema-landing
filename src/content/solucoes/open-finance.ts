import { DEMO_CTA, TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Open Finance Teorema.
 *
 * Source: reference/solucoes/open-finance/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/open-finance/img";
const PRESENTATION_PDF = "/solucoes/open-finance/apresentacao.pdf";
const VIDEO = "/solucoes/open-finance/video-demonstracao.mp4";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/bfded97e-5abb-11f1-9c74-0242ac1b0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/open-finance-integrado-ao-erp-teorema-menos-processos-mais-tempo-para-o-financeiro/";

const square = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 1200 });

const hero = square("hero", "Open Finance Teorema: ambiente corporativo");
const validado = square("validado", "Open Finance Teorema validado na prática");

/** Slide titles of the original carousel, used in each page's alt text. */
const SLIDE_TITLES = [
  "Banco e ERP conectados",
  "O desafio financeiro",
  "Benefícios da integração",
  "Fluxo do processo",
  "Segurança e consentimento",
  "Do banco para o ERP",
  "Conciliação bancária",
  "Validada na prática",
  "Antes e depois",
  "Segurança e controle",
  "Ganhos da integração",
  "Orientações e suporte",
  "Conheça o Open Finance Teorema",
];

/** The 13 pages of the presentation, in order. */
const slides: AppImage[] = SLIDE_TITLES.map((title, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de ${SLIDE_TITLES.length}: ${title}`,
  width: 1600,
  height: 901,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "open-finance",
    name: "Open Finance Teorema",
    title: "Open Finance Teorema | Banco e ERP conectados",
    description:
      "Movimentações bancárias integradas à rotina de gestão. Consulte, confira e concilie no ERP Teorema com mais agilidade, segurança e controle.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como funciona", href: "#fluxo" },
    { label: "Segurança", href: "#seguranca" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Materiais", href: "#materiais" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas • Open Finance",
    headline: "Banco e ERP trabalhando juntos. *Mais tempo para o financeiro.*",
    subtitle:
      "Movimentações bancárias integradas à rotina de gestão. Consulte, confira e concilie no ERP Teorema com mais agilidade, segurança e controle.",
    note: "Uma solução utilizada e validada na prática pelo financeiro da própria Teorema Sistemas.",
    actions: [
      { label: "Conheça a apresentação", href: "#apresentacao" },
      { label: "Entenda o processo", href: "#fluxo" },
    ],
    chips: [
      "Banco e ERP integrados",
      "Menos processos manuais",
      "Conciliação mais ágil",
      "Autorização no banco",
      "Mais rastreabilidade",
    ],
    image: hero,
  },

  sections: [
    {
      type: "features",
      id: "beneficios",
      eyebrow: "Benefícios da integração",
      heading: "Menos retrabalho. *Mais produtividade.*",
      // The original section also has a "Leia o artigo no blog" button (BLOG_URL); the
      // features section has no actions, so the article is linked in "materiais" and the footer.
      description:
        "A integração aproxima as movimentações bancárias da gestão administrativa, sem exigir tantas etapas de consulta e movimentação manual de informações.",
      marker: "check",
      items: [
        { title: "Mais integração", description: "As informações bancárias passam a fazer parte dos processos de gestão." },
        { title: "Mais tempo", description: "Menos atividades repetitivas na rotina financeira." },
        { title: "Mais controle", description: "Conferência dos lançamentos com valores, datas e históricos." },
        {
          title: "Mais segurança",
          description: "Autorização realizada no ambiente oficial da instituição financeira.",
        },
      ],
    },
    {
      type: "steps",
      id: "fluxo",
      eyebrow: "Como funciona",
      heading: "Da autorização à conciliação, *em cinco etapas.*",
      description: "Um processo direto para conectar a informação bancária ao trabalho do financeiro.",
      steps: [
        { title: "Configurar", description: "A empresa prepara a integração no ambiente de gestão." },
        { title: "Autorizar", description: "O cliente consente no ambiente oficial do banco." },
        { title: "Sincronizar", description: "As movimentações autorizadas chegam ao ERP." },
        { title: "Conferir", description: "O financeiro compara os dados com os lançamentos." },
        { title: "Conciliar", description: "Automático quando há correspondência; manual quando exige análise." },
      ],
      note: "**O financeiro mantém o controle:** a integração reduz tarefas operacionais, mas a análise e as decisões continuam com a equipe.",
    },
    {
      type: "spotlight",
      id: "seguranca",
      eyebrow: "Segurança e consentimento",
      heading: "A autorização acontece no banco, *com segurança.*",
      description:
        "A autenticação ocorre no ambiente oficial da instituição financeira. As credenciais bancárias não ficam armazenadas no ERP Teorema.",
      images: [square("seguranca", "Integração Open Finance Teorema com segurança")],
      imageSide: "right",
      bullets: [
        "Autenticação realizada no ambiente bancário",
        "Consentimento concedido pelo cliente",
        "Sincronização das informações autorizadas",
        "Consulta e conciliação pelo ERP Teorema",
      ],
    },
    {
      type: "spotlight",
      id: "operacao",
      eyebrow: "No dia a dia do financeiro",
      heading: "Consultar. Conferir. *Conciliar.*",
      description:
        "O usuário seleciona a conta e o período, consulta as movimentações e acompanha as correspondências entre o banco e os lançamentos do ERP.",
      images: [{ ...hero, alt: "Banco e ERP trabalhando juntos" }],
      bullets: [
        "Entradas e saídas disponíveis para comparação",
        "Valores e históricos para análise",
        "Conciliação automática quando possível",
        "Tratamento manual para itens que exigem atenção",
      ],
    },
    {
      type: "spotlight",
      id: "pratica",
      eyebrow: "Validado na prática",
      heading: "Antes de chegar aos clientes, *a Teorema utilizou em sua operação.*",
      description:
        "O financeiro da Teorema passou pelas etapas de configuração, autorização, sincronização, conferência e conciliação. A experiência apoiou ajustes e a preparação da solução para o mercado.",
      images: [validado],
      imageSide: "right",
      bullets: [
        "Experiência real na rotina da Teorema",
        "Acompanhamento das equipes envolvidas",
        "Maior foco em análise e gestão",
      ],
    },
    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação comercial",
      heading: "Explore o Open Finance Teorema *em 13 páginas.*",
      description:
        "Avance pelos slides diretamente nesta landing page, selecione uma miniatura ou baixe a apresentação PDF.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Use as setas, selecione uma miniatura ou deslize no celular.",
    },
    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais oficiais",
      heading: "Tudo em *um único lugar.*",
      description: "Documentação, conteúdo editorial e apresentação comercial para conhecer a solução.",
      items: [
        {
          kind: "manual",
          title: "Manual técnico",
          description:
            "Orientações de configuração e utilização, disponíveis no portal da Teorema. O acesso pode exigir autenticação.",
          actions: [{ label: "Acessar manual oficial", href: MANUAL_URL, external: true }],
        },
        {
          kind: "blog",
          title: "Blog Teorema",
          description:
            "Conheça a implantação interna, os benefícios e a experiência do financeiro da empresa.",
          actions: [{ label: "Ler artigo completo", href: BLOG_URL, external: true }],
        },
        {
          kind: "presentation",
          title: "Apresentação em PDF",
          description:
            "13 páginas comerciais com o fluxo de operação, segurança, benefícios e experiência de uso.",
          actions: [{ label: "Baixar apresentação PDF", href: PRESENTATION_PDF, download: true }],
        },
      ],
    },
    {
      type: "video",
      id: "video",
      eyebrow: "Material em vídeo",
      heading: "Conheça a proposta do *Open Finance Teorema.*",
      src: VIDEO,
      // The original player uses the "validado na prática" picture as its poster.
      poster: validado,
    },
    {
      type: "cta",
      id: "contato",
      heading: "Menos processos manuais. *Mais tempo para seu negócio.*",
      description:
        "Conheça o Open Finance integrado ao ERP Teorema e fale com a equipe para saber mais sobre a solução.",
      actions: [{ label: "Fale com a Teorema", href: TEOREMA.demoUrl, external: true }],
    },
  ],

  footer: {
    description: "teorema.inf.br • Open Finance integrado ao ERP Teorema",
    links: [
      { label: "Blog", href: BLOG_URL, external: true },
      { label: "Manual", href: MANUAL_URL, external: true },
      { label: "Contato", href: TEOREMA.demoUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
