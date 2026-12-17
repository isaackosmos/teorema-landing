import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Processo de Compras.
 *
 * Source: reference/solucoes/compras/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/compras/img";
const PRESENTATION_PDF = "/solucoes/compras/apresentacao.pdf";
// TODO revisar com marketing: "Solicitar demonstração" e "Falar com a Teorema" apontam para a home
// (https://teorema.inf.br), não para a página de contato usada pelas outras landings.
const DEMO_URL = "https://teorema.inf.br";
const SOLUTION_URL = "https://teorema.inf.br/solucoes/processo-de-compras-teorema/";
const MANUAL_AUTORIZACOES_URL = "https://docs.teorema.inf.br/doc/22b06680-8fff-11f1-bc72-0242ac1a0002";
const MANUAL_PROCESSO_URL = "https://docs.teorema.inf.br/doc/1d3867e6-89c1-11f1-a129-0242ac1a0002";
const MANUAL_COTACAO_URL = "https://docs.teorema.inf.br/doc/92fc11be-64bc-11f1-a45c-0242ac1a0002";

const image = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 675 });

const hero = image("hero", "Ambiente de gestão de compras com indicadores e visualização do almoxarifado");

/** The 15 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 15 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de 15 da apresentação Processo de Compras Teorema`,
  width: 1536,
  height: 864,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "compras",
    name: "Processo de Compras",
    title: "Processo de Compras | Teorema Sistemas",
    description:
      "Mais controle, mais economia e mais estratégia. Da requisição ao pedido final, organize decisões, cotações, aprovações e fornecedores em um fluxo conectado.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Fluxo", href: "#processo" },
    { label: "Cotações", href: "#cotacao" },
    { label: "Telas do manual", href: "#telas" },
    { label: "Apresentação", href: "#apresentacao" },
  ],
  headerCta: { label: "Solicitar demonstração", href: DEMO_URL, external: true },

  hero: {
    eyebrow: "Teorema Sistemas · Gestão de compras",
    headline: "Transforme seu processo de *compras.*",
    subtitle:
      "Mais controle, mais economia e mais estratégia. Da requisição ao pedido final, organize decisões, cotações, aprovações e fornecedores em um fluxo conectado.",
    actions: [
      { label: "Solicitar demonstração", href: DEMO_URL, external: true },
      { label: "Conhecer o processo", href: "#processo" },
    ],
    chips: ["Requisições organizadas", "Aprovações configuráveis", "Cotações com fornecedores", "Pedidos rastreáveis"],
    image: hero,
  },

  sections: [
    {
      type: "features",
      id: "beneficios",
      eyebrow: "Visão de negócio",
      heading: "Mais movimento exige mais controle.",
      description:
        "Solicitações dispersas, cotações em diferentes canais e decisões sem histórico tornam a compra mais trabalhosa. A solução Teorema conecta informações e responsabilidades para reduzir essas fricções.",
      items: [
        {
          title: "Rastreabilidade",
          description:
            "Da necessidade inicial até a formalização do pedido, com informações organizadas e histórico da operação.",
        },
        {
          title: "Agilidade",
          description:
            "Mais rapidez para localizar, analisar e encaminhar solicitações, cotações e autorizações.",
        },
        {
          title: "Controle estratégico",
          description: "Compare preços, prazos e condições com critérios claros antes de decidir.",
        },
      ],
    },
    {
      type: "steps",
      id: "processo",
      eyebrow: "Fluxograma do processo",
      heading: "Do pedido interno à compra aprovada.",
      description:
        "Uma sequência clara de etapas ajuda a integrar almoxarifado, Compras e gestores sem transformar o trabalho em mais controles manuais.",
      steps: [
        { title: "Requisição", description: "Registre a necessidade, os itens, a quantidade e a justificativa." },
        { title: "Autorização", description: "Encaminhe o documento segundo as regras da empresa." },
        { title: "Cotação", description: "Selecione fornecedores e organize propostas recebidas." },
        { title: "Comparação", description: "Avalie preços, prazos e condições de fornecimento." },
        { title: "Pedido final", description: "Formalize a compra aprovada e mantenha o histórico." },
        { title: "Acompanhamento", description: "Consulte status, decisões e documentos do processo." },
      ],
      note: "O fluxo e as permissões são parametrizados conforme as regras de cada empresa.",
    },
    {
      type: "spotlight",
      id: "integracao",
      eyebrow: "Integração entre setores",
      heading: "Almoxarifado, Compras e fornecedores conectados.",
      description:
        "O processo de compras apoia o trabalho dos setores envolvidos, da identificação da necessidade à avaliação da proposta.",
      images: [image("almoxarifado", "Equipe do almoxarifado conferindo informações e materiais")],
      bullets: [
        "Mais clareza sobre o que precisa ser comprado.",
        "Registro de propostas, custos e prazos de fornecedores.",
        "Visão dos responsáveis pelas etapas de autorização.",
      ],
    },
    {
      type: "spotlight",
      id: "cotacao",
      eyebrow: "Cotações e decisões",
      heading: "Mais inteligência na escolha de fornecedores.",
      description:
        "Selecione fornecedores, reúna os custos e analise as condições antes da geração dos pedidos. A autorização de cotações pode seguir alçadas e grupos definidos pela empresa.",
      images: [image("cotacao", "Gestão de compras em escritório moderno próximo ao estoque")],
      imageSide: "right",
      bullets: [
        "Comparação de preço e prazo por item.",
        "Formalização das condições e registro da decisão.",
        "Autorização ou reprovação conforme responsabilidades.",
      ],
      actions: [{ label: "Manual de autorizações", href: MANUAL_AUTORIZACOES_URL, external: true }],
    },
    {
      type: "screens",
      id: "telas",
      frame: "window",
      eyebrow: "Telas técnicas do manual",
      heading: "Conheça o processo por dentro do sistema.",
      description:
        "Capturas do manual de cotação de compras fornecido (referência aprovada em 2022). Estão reunidas aqui, em um único lugar, separadas das imagens institucionais. O layout das versões atuais pode variar.",
      items: [
        {
          title: "Inclusão de itens",
          image: { src: `${IMG}/tela-inclusao-itens.webp`, alt: "Manual: inclusão de itens", width: 1010, height: 1110 },
        },
        {
          title: "Seleção de fornecedores",
          image: {
            src: `${IMG}/tela-selecao-fornecedores.webp`,
            alt: "Manual: seleção de fornecedores",
            width: 1010,
            height: 1030,
          },
        },
        {
          title: "Análise da cotação",
          image: { src: `${IMG}/tela-analise-cotacao.webp`, alt: "Manual: análise e comparação", width: 1010, height: 1100 },
        },
        {
          title: "Geração de pedidos",
          image: { src: `${IMG}/tela-geracao-pedidos.webp`, alt: "Manual: geração de pedidos", width: 1010, height: 1080 },
        },
      ],
    },
    // The three manual links under the screens in the original.
    {
      type: "materials",
      id: "manuais",
      items: [
        {
          kind: "manual",
          title: "Manual de autorização de cotações (2026)",
          actions: [{ label: "Manual", href: MANUAL_AUTORIZACOES_URL, external: true }],
        },
        {
          kind: "manual",
          title: "Manual do processo completo",
          actions: [{ label: "Manual", href: MANUAL_PROCESSO_URL, external: true }],
        },
        {
          kind: "manual",
          title: "Manual de cotação de compras",
          actions: [{ label: "Manual", href: MANUAL_COTACAO_URL, external: true }],
        },
      ],
    },
    {
      type: "presentation",
      eyebrow: "Apresentação institucional",
      heading: "Explore a solução em 15 páginas.",
      description:
        "Visualize uma página por vez. Use as setas ou os pontos para navegar pelas 15 páginas, sem sair desta tela.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },
    {
      type: "cta",
      eyebrow: "Teorema Sistemas",
      heading: "Compras mais organizadas começam por um processo claro.",
      description:
        "Conheça a solução e converse com nossa equipe para verificar as possibilidades de implantação e configuração no seu ambiente.",
      actions: [
        { label: "Falar com a Teorema", href: DEMO_URL, external: true },
        { label: "Conhecer a solução", href: SOLUTION_URL, external: true },
      ],
    },
  ],

  footer: {
    description:
      "Teorema Sistemas · Processo de Compras. Imagens institucionais ilustrativas; telas técnicas identificadas na seção do manual.",
    links: [
      { label: "Solução oficial", href: SOLUTION_URL, external: true },
      { label: "Manual", href: MANUAL_AUTORIZACOES_URL, external: true },
    ],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
