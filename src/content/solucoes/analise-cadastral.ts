import { TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Análise Cadastral (V3ndor).
 *
 * Source: reference/solucoes/analise-cadastral/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 *
 * The original hero has no photo (only a 3-step diagram, rendered here as
 * the highlights band), so the hero shows the presentation cover.
 */

const IMG = "/solucoes/analise-cadastral/img";
const PRESENTATION_PDF = "/solucoes/analise-cadastral/apresentacao.pdf";
const BLOG_URL =
  "https://teorema.inf.br/blog/analise-cadastral-seguranca-inteligencia-e-confianca-em-cada-venda/";

/** The 11 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 11 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de 11 da apresentação comercial`,
  width: 1280,
  height: 720,
}));

const hero = slides[0];

const content: SolutionLandingContent = {
  meta: {
    slug: "analise-cadastral",
    name: "Análise Cadastral",
    title: "Análise Cadastral | V3ndor • Teorema Sistemas",
    description:
      "Segurança, inteligência e confiança em cada venda. Avalie clientes, organize a análise de crédito e tome decisões com mais agilidade, diretamente no fluxo comercial.",
    ogImage: hero,
    // The original's "V3ndor powered by Teorema" logo has white lettering for a dark
    // header; on this white header it disappears, so the default Teorema logo is used.
  },

  nav: [
    { label: "A solução", href: "#solucao" },
    { label: "Como funciona", href: "#funcionamento" },
    { label: "Resultados", href: "#resultados" },
    { label: "Apresentação", href: "#apresentacao" },
  ],
  headerCta: { label: "Fale conosco", href: TEOREMA.whatsappLink, external: true },

  hero: {
    eyebrow: "V3ndor · Solução integrada ao ERP Teorema",
    headline: "Análise *Cadastral*",
    subtitle:
      "Segurança, inteligência e confiança em cada venda. Avalie clientes, organize a análise de crédito e tome decisões com mais agilidade, diretamente no fluxo comercial.",
    note: "ERP Teorema + consultas via API + dados em tempo real.",
    actions: [
      { label: "Entenda como funciona", href: "#funcionamento" },
      { label: "Ver apresentação", href: "#apresentacao" },
    ],
    chips: [],
    image: hero,
    imageLabel: { title: "Da informação à decisão" },
  },

  sections: [
    // Hero diagram "Da informação à decisão".
    {
      type: "highlights",
      items: [
        { marker: "01", title: "Consultar", description: "Situação cadastral do cliente" },
        { marker: "02", title: "Analisar", description: "Crédito e limite personalizado" },
        { marker: "03", title: "Decidir", description: "Parecer registrado no ERP" },
      ],
    },
    // Strip under the hero.
    {
      type: "highlights",
      items: [
        { marker: "✓", title: "Vendas mais ágeis", description: "Menos etapas manuais" },
        { marker: "✓", title: "Decisões mais seguras", description: "Informações para avaliar o crédito" },
        { marker: "✓", title: "Controle e rastreabilidade", description: "Registros centralizados no ERP" },
      ],
    },
    {
      type: "features",
      id: "solucao",
      tone: "white",
      eyebrow: "O desafio e a solução",
      heading: "Vender é importante. Receber também.",
      description:
        "A inadimplência pode comprometer a saúde financeira da empresa. A Análise Cadastral integra informações ao processo de vendas, reduzindo a dependência de consultas manuais e dados dispersos.",
      marker: "none",
      items: [
        {
          title: "Inadimplência",
          description: "Uma venda não paga representa risco para o caixa e para o crescimento sustentável.",
        },
        {
          title: "Informações dispersas",
          description: "Planilhas e documentos isolados dificultam a organização e a recuperação das consultas.",
        },
        {
          title: "Decisões inconsistentes",
          description: "Processos manuais podem gerar erros, duplicidade e atrasos na avaliação de crédito.",
        },
      ],
    },
    // "Antes" × "Com a Análise Cadastral" comparison, one section per column.
    {
      type: "features",
      id: "antes",
      tone: "white",
      eyebrow: "Antes",
      heading: "Consultas fragmentadas",
      marker: "none",
      items: [
        { title: "Informações em arquivos separados" },
        { title: "Processos manuais e retrabalho" },
        { title: "Menos padronização nas decisões" },
      ],
    },
    {
      type: "features",
      id: "com-analise-cadastral",
      tone: "white",
      eyebrow: "Com a Análise Cadastral",
      heading: "Informações *integradas*",
      marker: "check",
      items: [
        { title: "Consultas automatizadas e centralizadas" },
        { title: "Registro das informações no ERP Teorema" },
        { title: "Crédito integrado ao fluxo de vendas" },
      ],
    },
    {
      type: "steps",
      id: "funcionamento",
      tone: "tint",
      eyebrow: "Como funciona na prática",
      heading: "Da consulta à decisão, dentro da venda",
      description:
        "O processo começa no orçamento ou pedido e acompanha a rotina comercial sem exigir consultas isoladas.",
      steps: [
        {
          title: "Pedido ou orçamento",
          description: "O analista acessa a situação cadastral do cliente diretamente a partir do processo de venda.",
        },
        {
          title: "Consulta e análise",
          description: "Verifica as informações e pode atualizar o cadastro diretamente no ERP Teorema.",
        },
        { title: "Limite de crédito", description: "Define um teto personalizado conforme o histórico do cliente." },
        { title: "Decisão", description: "Aprova ou reprova, com registro automático do resultado no ERP." },
      ],
      note: "O parecer fica registrado na análise cadastral e nas observações internas do pedido, favorecendo a rastreabilidade.",
    },
    // Original: three API sources → "ERP Teorema / Análise Cadastral" diagram.
    {
      type: "steps",
      id: "integracoes",
      tone: "white",
      eyebrow: "Integrações",
      heading: "Informações conectadas em tempo real",
      description:
        "As integrações via API apoiam a avaliação cadastral e de crédito com informações centralizadas no ERP.",
      steps: [
        { title: "SEFAZ", description: "Informações cadastrais" },
        { title: "Receita Federal", description: "Consulta via Teorema API (TEOAPI)" },
        { title: "SPC Brasil", description: "Informações para análise de crédito" },
        {
          title: "ERP Teorema · Análise Cadastral",
          description:
            "Consultas, análise de crédito, atualização cadastral, limites e registro da decisão no processo de vendas.",
        },
      ],
      // TODO revisar com marketing: a própria página diz que a integração Serasa não foi confirmada.
      note: "Serasa: integração prevista no material institucional de 2025. A disponibilidade atual não foi confirmada nesta apresentação.",
    },
    {
      type: "features",
      id: "beneficios",
      tone: "tint",
      eyebrow: "Benefícios",
      heading: "Mais eficiência para vender com segurança",
      description: "Uma solução que contribui para o equilíbrio entre vendas e crédito.",
      marker: "check",
      items: [
        { title: "Agilidade nas vendas", description: "Menos etapas manuais na avaliação do cliente." },
        { title: "Análise de crédito", description: "Mais informações para apoiar a concessão de crédito." },
        { title: "Redução de custos", description: "Menos retrabalho e exposição a perdas por inadimplência." },
        { title: "Rastreabilidade", description: "Consultas e decisões organizadas no ERP." },
      ],
    },
    // The original's before/after bars are rendered as text; its fine print
    // ("Fonte: ...") follows the intro, as features have no note.
    {
      type: "features",
      id: "resultados",
      tone: "white",
      eyebrow: "Resultados relatados",
      heading: "Impacto em diferentes setores",
      description:
        "Casos de implantação divulgados pela Teorema Sistemas demonstram ganhos na gestão de crédito. Fonte: artigo institucional da Teorema Sistemas e material comercial fornecido. As barras representam os limites aproximados informados. Resultados de casos de implantação, não garantia de desempenho.",
      marker: "none",
      items: [
        {
          title: "Comércio e varejo",
          description:
            "**< 3% ao mês** · Antes: quase 20% · Depois: menos de 3% · Queda da inadimplência relatada em menos de seis meses.",
        },
        {
          title: "Indústrias",
          description:
            "**70% de redução nos atrasos** · Após a padronização da análise de crédito integrada ao ERP.",
        },
        {
          title: "Distribuidoras de alimentos",
          description:
            "**Em segundos — Parecer cadastral por pedido.** · O relato institucional aponta calotes praticamente zerados após a implantação.",
        },
      ],
    },
    // Summaries (not literal quotes) of the blog testimonials, so not a quotes section.
    {
      type: "features",
      id: "visao",
      tone: "tint",
      eyebrow: "Visão da Teorema",
      heading: "Tecnologia que nasce da realidade do cliente",
      description: "Síntese dos depoimentos publicados no blog institucional.",
      marker: "none",
      items: [
        {
          title: "Gustavo Ribas de Campos Pinto",
          description:
            "**Diretor de Inovação** · Destaca o impacto da análise de crédito na redução de riscos e na confiança das equipes comerciais.",
        },
        {
          title: "Eliane Scavronski",
          description:
            "**Consultora de Implantação** · Ressalta a facilidade de implantação e a integração da ferramenta à rotina das empresas.",
        },
      ],
    },
    {
      type: "presentation",
      eyebrow: "Apresentação comercial",
      heading: "Conheça a Análise Cadastral em detalhes",
      description:
        "Navegue pelas 11 páginas da apresentação ou visualize e salve o PDF completo, sem sair desta página.",
      slides,
      pdf: { label: "Baixar PDF", href: PRESENTATION_PDF, download: true },
    },
    {
      type: "materials",
      id: "blog",
      items: [
        {
          kind: "blog",
          eyebrow: "Blog institucional",
          title: "Segurança, inteligência e confiança em cada venda",
          description:
            "Leia o artigo completo e conheça a solução, os casos de implantação e a visão dos especialistas da Teorema.",
          actions: [{ label: "Ler artigo completo", href: BLOG_URL, external: true }],
        },
      ],
    },
    {
      type: "cta",
      eyebrow: "Fale com a Teorema",
      heading: "Venda com mais confiança.",
      description: "Conheça a Análise Cadastral e descubra como integrar crédito e vendas à sua operação.",
      actions: [
        { label: `WhatsApp ${TEOREMA.phoneDisplay}`, href: TEOREMA.whatsappLink, external: true },
        { label: "Acessar site", href: TEOREMA.siteUrl, external: true },
      ],
    },
  ],

  footer: {
    description: "Análise Cadastral · V3ndor",
    links: [
      { label: "teorema.inf.br", href: TEOREMA.siteUrl, external: true },
      { label: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
    ],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
