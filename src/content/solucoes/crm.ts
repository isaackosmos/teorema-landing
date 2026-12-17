import { DEMO_CTA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * V3ndor CRM. Reference content file for the solution landings: copy it
 * when filling in another solution.
 *
 * Source: reference/solucoes/crm/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/crm/img";
const PRESENTATION_PDF = "/solucoes/crm/apresentacao.pdf";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/d9cddd26-5b6f-11f1-8f8c-0242ac1a0002";
const VENDOR_URL = "https://vendor.inf.br";

const image = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 675 });

const hero = image("hero", "Negociação em andamento no V3ndor CRM");

/** The 12 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 12 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} da apresentação V3ndor CRM`,
  width: 1600,
  height: 900,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "crm",
    name: "V3ndor CRM",
    title: "V3ndor CRM — Teorema Sistemas | Manual atualizado",
    description:
      "O V3ndor CRM conecta pesquisa de empresas, negociações, marketing e inteligência comercial para transformar dados em ações e dar mais visibilidade à rotina da sua equipe.",
    ogImage: hero,
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Fluxo", href: "#fluxo" },
    { label: "Agenda", href: "#agenda" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas • Gestão comercial",
    headline: "Mais inteligência para prospectar. *Mais controle para vender.*",
    subtitle:
      "O V3ndor CRM conecta pesquisa de empresas, negociações, marketing e inteligência comercial para transformar dados em ações e dar mais visibilidade à rotina da sua equipe.",
    actions: [
      { label: "Ver apresentação", href: "#apresentacao" },
      { label: "Conheça o V3ndor", href: VENDOR_URL, external: true },
    ],
    chips: [
      "Prospecção inteligente",
      "Negociações acompanhadas",
      "Marketing integrado",
      "Dados de mercado",
      "Conexões societárias",
    ],
    image: hero,
  },

  sections: [
    {
      type: "spotlight",
      id: "recursos",
      heading: "Prospecção orientada por dados",
      description:
        "Pesquise empresas por segmento, atividade econômica, município e outros critérios para criar listas de contatos mais relevantes.",
      images: [image("prospeccao", "Busca por empresas no V3ndor CRM")],
      imageSide: "right",
      bullets: [
        "Filtros e seleção de empresas.",
        "Importação organizada de registros para negociação.",
        "Definição de responsável, origem e estratégia comercial.",
      ],
    },
    {
      type: "spotlight",
      heading: "Explore mercados antes de prospectar",
      description:
        "Mapas e rankings regionais ajudam a encontrar oportunidades em locais e atividades de interesse.",
      images: [image("mercados", "Explorar mercado por estado e município")],
      bullets: [
        "Pesquisa por atividade econômica.",
        "Visão por estado e município.",
        "Informações para planejar a abordagem comercial.",
      ],
    },
    {
      type: "spotlight",
      heading: "Negociações acompanhadas de ponta a ponta",
      description:
        "Comentários, ações, anexos e etapas do funil mantêm o histórico organizado e facilitam o relacionamento com os prospects e clientes.",
      images: [image("hero", "Dados de negociação no CRM")],
      imageSide: "right",
      bullets: [
        "Histórico de interações.",
        "Registro de objeções e próximos passos.",
        "Informações reunidas em um único fluxo.",
      ],
    },
    {
      type: "spotlight",
      id: "agenda",
      eyebrow: "CRM • Agenda",
      heading: "Agenda: compromissos e próximos passos organizados",
      description:
        "Organize tarefas e interações com clientes e prospects em um só lugar. A agenda apoia a continuidade das negociações e o alinhamento do time comercial.",
      images: [image("agenda", "Esquema da rotina de Agenda do CRM, sem simular uma tela real")],
      imageSide: "right",
      bullets: [
        "Compromissos e tarefas por tipo de contato, como ligação, visita e e-mail.",
        "Registro e acompanhamento das interações.",
        "Rotina integrada ao processo comercial.",
      ],
      actions: [{ label: "Consulte no manual a nova tela da Agenda", href: MANUAL_URL, external: true }],
      note: "Fluxo esquemático criado a partir do manual oficial.",
    },
    {
      type: "spotlight",
      heading: "Marketing: campanhas e resultados integrados ao CRM",
      description:
        "Campanhas com indicadores de entrega, abertura e cliques ajudam a equipe a compreender e aperfeiçoar as ações de relacionamento.",
      images: [
        image(
          "marketing",
          "Painel ilustrativo dos indicadores e recursos de Marketing conforme manual atualizado",
        ),
      ],
    },
    {
      type: "spotlight",
      heading: "Conexões societárias",
      description:
        "Uma visão das relações entre empresas, sócios e estabelecimentos amplia o contexto para análises e prospecções mais qualificadas.",
      images: [image("conexoes", "Rede de conexões societárias no V3ndor CRM")],
      imageSide: "right",
      bullets: [
        "Pesquisa por pessoas e empresas.",
        "Informações de estabelecimentos vinculados.",
        "Melhor contexto para abordar potenciais clientes.",
      ],
    },
    {
      type: "features",
      id: "recursos-adicionais",
      heading: "Mais recursos confirmados no manual",
      description:
        "O CRM dispõe de dashboards de análise, visualizações em Grid e Kanban, ações em massa e integração com o módulo Vendas, quando utilizado.",
      marker: "check",
      items: [
        { title: "Análise e dashboards", description: "Informações de vendas e oportunidades." },
        { title: "Grid e Kanban", description: "Negociações por status ou estágio." },
        { title: "Ações em massa", description: "Comentários, ações e atualização de contatos." },
        { title: "Integração com Vendas", description: "Geração de pedidos no CRM para quem usa o módulo." },
      ],
    },
    {
      type: "steps",
      id: "fluxo",
      heading: "Como o processo comercial se conecta",
      description:
        "Seis etapas, com a Agenda integrada ao acompanhamento de oportunidades e o Marketing apoiando o relacionamento.",
      steps: [
        { title: "Pesquisar", description: "Segmentos e empresas" },
        { title: "Importar", description: "Prospects e dados" },
        { title: "Qualificar", description: "Enquete e score" },
        { title: "Negociar", description: "Pipeline e Kanban" },
        { title: "Agendar", description: "Tarefas e contatos" },
        { title: "Relacionar", description: "Campanhas e follow-up" },
      ],
    },
    {
      type: "presentation",
      heading: "Apresentação comercial",
      description: "Navegue pelas 12 páginas atualizadas aqui, sem sair da landing page.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },
    {
      type: "cta",
      heading: "Conheça o V3ndor CRM",
      description: "Solicite uma demonstração e veja o processo comercial em funcionamento.",
      actions: [
        { label: "Visitar V3ndor", href: VENDOR_URL, external: true },
        // TODO revisar com marketing: o slug "teste-1" parece provisório; confirmar a URL do artigo.
        { label: "Ler o blog", href: "https://teorema.inf.br/blog/teste-1/", external: true },
        { label: "Consultar manual atualizado", href: MANUAL_URL, external: true },
      ],
    },
  ],

  footer: {
    description: "V3ndor CRM • Teorema Sistemas — apresentação comercial",
    links: [],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
