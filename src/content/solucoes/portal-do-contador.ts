import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Portal do Contador V3ndor.
 *
 * Source: reference/solucoes/portal-do-contador/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/portal-do-contador/img";
const PRESENTATION_PDF = "/solucoes/portal-do-contador/apresentacao.pdf";
const PORTAL_URL = "https://contabil.vendor.inf.br/login";
const APP_URL = "https://app.vendor.inf.br";
const VENDOR_URL = "https://vendor.inf.br";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/01a15403-72cf-722d-9ed4-8c67c88491d8";
const BLOG_URL =
  "https://teorema.inf.br/blog/portal-do-contador-v3ndor-simplifica-a-rotina-fiscal-de-empresas-e-contadores/";

const image = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1600, height: 900 });

const hero = image("hero", "Apresentação do Portal do Contador V3ndor");

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de 14 da apresentação do Portal do Contador`,
  width: 1600,
  height: 900,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "portal-do-contador",
    name: "Portal do Contador V3ndor",
    title: "Portal do Contador V3ndor | Teorema Sistemas",
    description:
      "Uma conexão mais simples entre empresas e escritórios contábeis: informações fiscais autorizadas, login próprio e documentos disponíveis em um só ambiente.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como funciona", href: "#processo" },
    { label: "Telas", href: "#telas" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Acesse o app", href: APP_URL, external: true },
  ],
  headerCta: { label: "Acessar portal", href: PORTAL_URL, external: true },

  hero: {
    eyebrow: "Teorema Sistemas • Integração fiscal",
    headline: "Portal do Contador *V3ndor*",
    subtitle:
      "Uma conexão mais simples entre empresas e escritórios contábeis: informações fiscais autorizadas, login próprio e documentos disponíveis em um só ambiente.",
    actions: [
      { label: "Acesse o Portal do Contador", href: PORTAL_URL, external: true },
      { label: "Acesse o app V3ndor", href: APP_URL, external: true },
      { label: "Entenda o processo", href: "#processo" },
    ],
    chips: [],
    image: hero,
  },

  sections: [
    {
      // The three cards under the hero image of the original.
      type: "highlights",
      items: [
        {
          marker: "✓",
          title: "Autonomia para o escritório",
          description: "Acesso direto às informações disponíveis dos clientes vinculados",
        },
        { marker: "✓", title: "Autorização pela empresa", description: "Vínculo realizado no V3ndor Praxis" },
        { marker: "✓", title: "Menos retrabalho", description: "Consulta, downloads e conferências mais práticas" },
      ],
    },
    {
      type: "features",
      id: "beneficios",
      eyebrow: "Visão comercial",
      heading: "Mais produtividade para os dois lados",
      description:
        "O Portal do Contador ajuda a reduzir as solicitações repetitivas de documentos, simplifica a conferência fiscal e mantém o acesso organizado.",
      marker: "check",
      items: [
        {
          title: "Para a empresa",
          description: "Continua trabalhando no Praxis e autoriza qual escritório consulta os dados fiscais.",
        },
        {
          title: "Para o contador",
          description: "Visualiza os clientes autorizados e consulta notas por período, com filtros e downloads.",
        },
        {
          title: "Para a rotina fiscal",
          description: "Mais organização dos documentos, redução de trabalho repetitivo e maior autonomia.",
        },
      ],
    },
    {
      // A feature grid rather than `steps`, to keep the original "01 — CADASTRO" labels.
      type: "features",
      id: "processo",
      eyebrow: "Fluxograma do processo",
      heading: "Como funciona a integração",
      description: "Do cadastro do escritório à consulta dos documentos, o processo tem três etapas claras.",
      items: [
        {
          tag: "Cadastro",
          title: "O escritório cria a conta",
          description:
            "Acesse o portal, selecione Cadastre seu escritório e informe os dados do CNPJ, contato e senha.",
        },
        {
          tag: "Autorização",
          title: "A empresa vincula",
          description: "No V3ndor Praxis, abra a aba Contador no cadastro da empresa e confirme o vínculo.",
        },
        {
          tag: "Consulta",
          title: "O contador acessa",
          description:
            "Entre no portal, abra Meus clientes, selecione o dossiê e consulte os arquivos disponíveis.",
        },
      ],
    },
    {
      type: "screens",
      frame: "window",
      id: "telas",
      eyebrow: "Conheça as funcionalidades",
      heading: "Do acesso ao acompanhamento fiscal",
      description:
        "Exemplos visuais da operação e das etapas do Portal do Contador, com base nos materiais da solução.",
      items: [
        {
          title: "Cadastro e entrada no portal",
          description:
            "O escritório se cadastra com CNPJ e passa a ter credenciais próprias. Não é necessário utilizar o login do ERP para consultar as informações fiscais autorizadas.",
          image: image("tela-cadastro-login", "Cadastro e tela de login do Portal do Contador"),
        },
        {
          title: "Vínculo autorizado pelo cliente",
          description:
            "A empresa realiza o vínculo na aba Contador do Praxis. O acesso pode ser alterado ou removido pela própria empresa.",
          image: image("tela-vinculo-praxis", "Vínculo do contador no V3ndor Praxis"),
        },
        {
          title: "Dashboard e Meus clientes",
          description:
            "O escritório acompanha indicadores fiscais e pendências, abre o dossiê de cada empresa, aplica filtros e consulta arquivos.",
          image: image("tela-dashboard-clientes", "Dashboard e listagem de clientes do portal"),
        },
      ],
    },
    {
      // The original closes this block with the sentence used here as the description.
      type: "features",
      id: "documentos",
      eyebrow: "Conferência e fechamento",
      heading: "Documentos à disposição do escritório",
      description:
        "A empresa controla o vínculo de acesso. O portal é de consulta, sem alteração das notas ou do cadastro empresarial.",
      marker: "check",
      items: [
        {
          title: "Notas de saída e entrada",
          description: "Visão das notas disponíveis no portal, com filtro por período, situação e outros campos.",
        },
        {
          title: "Downloads em XML e PDF",
          description: "Arquivos disponíveis individualmente ou, quando aplicável, em lote ZIP.",
        },
        {
          title: "Exportação das relações",
          description: "Relatórios em Excel e PDF a partir dos filtros aplicados na consulta.",
        },
      ],
    },
    {
      type: "presentation",
      eyebrow: "Apresentação comercial",
      heading: "Conheça a solução em 14 páginas",
      description:
        "Visualize a apresentação aqui mesmo, avance com as setas ou selecione diretamente uma página pelas miniaturas.",
      slides,
      pdf: { label: "Baixar PDF", href: PRESENTATION_PDF, download: true },
    },
    {
      // The manual and blog buttons under the original slider. The original has no card
      // titles; these reuse the wording of the buttons.
      type: "materials",
      id: "materiais",
      items: [
        {
          kind: "manual",
          title: "Manual técnico",
          actions: [{ label: "Consultar manual técnico", href: MANUAL_URL, external: true }],
        },
        {
          kind: "blog",
          title: "Blog oficial",
          actions: [{ label: "Ler o blog oficial", href: BLOG_URL, external: true }],
        },
      ],
    },
    {
      // The original's last two blocks: the "ecossistema V3ndor Praxis" card (here the
      // contact card) and the closing band.
      type: "cta",
      eyebrow: "Teorema Sistemas",
      heading: "Conheça o Portal do Contador V3ndor",
      description:
        "Mais organização para as empresas, mais autonomia para os contadores e um processo fiscal com menos tarefas repetitivas.",
      actions: [
        { label: "Acessar o portal", href: PORTAL_URL, external: true },
        { label: "Acesse o app V3ndor", href: APP_URL, external: true },
        { label: "Conhecer o V3ndor Praxis", href: VENDOR_URL, external: true },
        { label: "Falar com a Teorema", href: "https://teorema.inf.br", external: true },
      ],
      contactCard: {
        title: "Uma solução do ecossistema V3ndor Praxis",
        description:
          "O ERP V3ndor Praxis reúne recursos para a gestão empresarial e oferece integração com o Portal do Contador, facilitando a comunicação com escritórios contábeis. Com atualizações e suporte humanizado, a Teorema Sistemas acompanha a evolução do negócio.",
        actions: [{ label: "Acesse o app V3ndor Praxis — app.vendor.inf.br", href: APP_URL, external: true }],
      },
    },
  ],

  footer: {
    description: "Teorema Sistemas — Tecnologia que transforma a sua gestão.",
    links: [],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
