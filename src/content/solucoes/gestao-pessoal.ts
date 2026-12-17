import { TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Folha de Pagamento Teorema (Gestão de Pessoal).
 *
 * Source: reference/solucoes/gestao-pessoal/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/gestao-pessoal/img";
const PRESENTATION_PDF = "/solucoes/gestao-pessoal/apresentacao.pdf";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/2d04c464-64df-11f1-bad2-0242ac1a0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/folha-de-pagamento-teorema-sistemas-seguranca-automacao-e-controle-total-da-gestao-de-pessoas/";

const photo = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1050, height: 660 });

const hero = photo("hero", "Ambiente de gestão de pessoal ilustrativo inspirado no material da Teorema");

/** Slide titles of the original carousel, used in each page's alt text. */
const SLIDE_TITLES = [
  "Folha de Pagamento Teorema",
  "Por que evoluir",
  "Um ambiente integrado",
  "Rotinas essenciais",
  "Conferência e cálculos",
  "Integração contábil e financeira",
  "Fechamento estruturado",
  "Holerites e relatórios",
  "Atualizações legais",
  "Produtividade para o RH",
  "Suporte especializado",
  "Conteúdos oficiais",
  "Solicite uma demonstração",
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
    slug: "gestao-pessoal",
    name: "Folha de Pagamento Teorema",
    title: "Folha de Pagamento Teorema | Gestão de Pessoal",
    description:
      "Automatize cálculos de salários, encargos, férias, rescisões e 13º com informações conectadas à contabilidade e ao financeiro. Uma rotina mais organizada para o RH.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Recursos", href: "#rotinas" },
    { label: "Fluxograma", href: "#fluxo" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Materiais", href: "#materiais" },
  ],
  // On the original page the header button scrolls to the closing CTA.
  headerCta: { label: "Solicitar demonstração", href: "#contato" },

  hero: {
    eyebrow: "Teorema Sistemas • Gestão de Pessoal",
    headline: "Folha de Pagamento com *mais segurança e controle.*",
    subtitle:
      "Automatize cálculos de salários, encargos, férias, rescisões e 13º com informações conectadas à contabilidade e ao financeiro. Uma rotina mais organizada para o RH.",
    note: "Tecnologia, atualizações contínuas e suporte especializado para acompanhar a rotina da sua empresa.",
    actions: [
      { label: "Conheça a apresentação", href: "#apresentacao" },
      { label: "Entenda o processo", href: "#fluxo" },
    ],
    chips: [
      "Folha mensal e 13º",
      "Férias e rescisões",
      "Encargos e cálculos",
      "Integração financeira",
      "Holerites digitais",
    ],
    image: hero,
    imageLabel: { title: "Imagem de campanha • uso ilustrativo" },
  },

  sections: [
    {
      type: "spotlight",
      id: "beneficios",
      eyebrow: "Por que a Folha Teorema?",
      heading: "Mais precisão para o RH. *Menos retrabalho.*",
      description:
        "A solução organiza a gestão da folha de pagamento e ajuda a equipe a manter seus processos claros, rastreáveis e conectados ao ERP.",
      images: [
        {
          src: `${IMG}/diagrama-folha.webp`,
          alt: "Diagrama conceitual das etapas do módulo de Folha de Pagamento",
          width: 1260,
          height: 700,
        },
      ],
      imageSide: "right",
      items: [
        { title: "Cálculos centralizados", description: "Folha mensal, encargos e demais eventos em um fluxo único." },
        {
          title: "Mais segurança operacional",
          description: "Avisos e validações apoiam a conferência antes do fechamento.",
        },
        {
          title: "Integração entre setores",
          description: "Lançamentos contábeis e financeiros gerados a partir das rotinas de folha.",
        },
        {
          title: "Evolução contínua",
          description: "Releases frequentes e documentação para acompanhar as rotinas.",
        },
      ],
    },
    {
      type: "features",
      id: "rotinas",
      eyebrow: "Funcionalidades",
      heading: "Do cálculo ao fechamento, *tudo mais organizado.*",
      description:
        "As operações descritas no manual técnico incluem movimentos, cálculos, controles, relatórios e integrações.",
      items: [
        { title: "Folha mensal", description: "Processamento por competência, eventos, consultas, filtros e avisos." },
        { title: "Adiantamentos e 13º", description: "Movimentos de adiantamento e primeira parcela do 13º salário." },
        { title: "Férias e rescisões", description: "Rotinas específicas para cálculo e efeitos no Contas a Pagar." },
        {
          title: "Folha complementar",
          description: "Tratamento de diferenças salariais e pagamentos complementares.",
        },
        { title: "Relatórios e holerites", description: "Relatórios do movimento, recibos em PDF e envio por e-mail." },
        {
          title: "Integração e rateio",
          description: "Geração de lançamentos contábeis, programação financeira e parametrizações.",
        },
      ],
    },
    {
      type: "steps",
      id: "fluxo",
      eyebrow: "Fluxograma do processo",
      heading: "Cinco etapas para uma rotina *mais controlada.*",
      description: "Representação resumida com base nas etapas documentadas do Movimento de Folha.",
      steps: [
        { title: "Preparar", description: "Selecionar a competência e a empresa e organizar os movimentos." },
        { title: "Calcular", description: "Processar eventos, valores e encargos previstos nas rotinas." },
        { title: "Conferir", description: "Analisar avisos e resolver impedimentos antes do fechamento." },
        { title: "Fechar", description: "Confirmar o fechamento da competência conforme as regras." },
        { title: "Integrar", description: "Gerar contabilização, programação financeira e demonstrativos." },
      ],
      // On the original page these are four chips under the steps.
      note: "Fechamento com conferência • Lançamentos por lote • Contas a Pagar • Relatórios e holerites",
    },
    {
      type: "spotlight",
      eyebrow: "Integração contábil e financeira",
      heading: "Informações do RH *mais próximas do financeiro.*",
      description:
        "A geração contábil e financeira conecta os eventos da folha aos lançamentos por lote, ao Contas a Pagar e às parametrizações por departamento e rateios, conforme o manual.",
      images: [photo("integracao", "Equipe de gestão em ambiente corporativo")],
      items: [
        {
          title: "Menos digitação repetida",
          description: "Informações geradas a partir da operação de folha, reduzindo etapas manuais.",
        },
        {
          title: "Mais previsibilidade",
          description: "Dados organizados para conferências contábeis e programação de pagamentos.",
        },
      ],
    },
    {
      type: "spotlight",
      eyebrow: "Conformidade e evolução",
      heading: "Preparada para acompanhar *mudanças na legislação.*",
      description:
        "A Teorema informa que mantém atualizações frequentes e disponibiliza notas de versão para orientar ajustes nas rotinas trabalhistas, previdenciárias, tributárias e de arquivos oficiais.",
      images: [photo("conformidade", "Profissional realizando atendimento especializado em ambiente corporativo")],
      imageSide: "right",
      bullets: ["Regras de cálculo", "Avisos e consistências", "Releases semanais", "Apoio especializado"],
      note: "As obrigações e as configurações devem ser verificadas conforme a legislação vigente e o enquadramento de cada empresa.",
    },
    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação comercial",
      heading: "Explore a Folha Teorema *em 13 páginas.*",
      description: "Navegue diretamente na landing page, por setas e miniaturas, ou baixe o PDF.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Use as setas, clique nas miniaturas ou deslize a imagem no celular.",
    },
    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais oficiais",
      heading: "Artigo e manual para *conhecer a solução.*",
      description:
        "Consulte os materiais da própria Teorema para aprofundar a apresentação comercial e conhecer os procedimentos documentados.",
      items: [
        {
          kind: "blog",
          title: "Artigo no blog",
          description: "Segurança, automação e controle total da gestão de pessoas.",
          actions: [{ label: "Ler publicação", href: BLOG_URL, external: true }],
        },
        {
          kind: "manual",
          title: "Manual técnico",
          description: "Rotinas do Movimento de Folha, cálculos, fechamento, integrações e recibos.",
          actions: [{ label: "Acessar manual", href: MANUAL_URL, external: true }],
        },
      ],
    },
    {
      type: "cta",
      id: "contato",
      heading: "Sua folha mais organizada. *Seu RH com mais confiança.*",
      description:
        "Conheça a Folha de Pagamento Teorema Sistemas e descubra como conectar processos, reduzir retrabalho e melhorar o controle da gestão de pessoas.",
      actions: [
        { label: "Entre em contato com a equipe", href: TEOREMA.demoUrl, external: true },
        { label: "Conheça o artigo", href: BLOG_URL, external: true },
      ],
    },
  ],

  footer: {
    description: "Teorema Sistemas • Folha de Pagamento",
    links: [{ label: "teorema.inf.br", href: TEOREMA.siteUrl, external: true }],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
