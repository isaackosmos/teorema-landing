import { DEMO_CTA, TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Consulta de Placas (integração com a API Brasil).
 *
 * Source: reference/solucoes/consulta-placas/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/consulta-placas/img";
const PRESENTATION_PDF = "/solucoes/consulta-placas/apresentacao.pdf";
const VIDEO = "/solucoes/consulta-placas/video-demonstracao.mp4";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/7c048a98-8f57-11f1-9af0-0242ac1a0002";
const BLOG_URL = "https://teorema.inf.br/blog/consulta-de-placas-no-erp-teorema-agiliza-o-atendimento-na-oficina/";

/** Commercial illustrations (1200×675). */
const photo = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 675 });

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Consulta de placas e integração ao Teorema - imagem comercial",
  width: 1180,
  height: 785,
};

/** Captions of the 13 presentation pages, as the original slider shows them. */
const SLIDE_TITLES = [
  "Capa: Consulta de Placas",
  "O contexto da operação",
  "Mais tempo para o que importa",
  "O processo em cinco etapas",
  "Benefícios da integração",
  "Configuração da integração",
  "Mapeamento De/Para",
  "Imagem ilustrativa da solução",
  "Consulta no Teorema",
  "Menos digitação",
  "Campos preenchidos no sistema",
  "Regras e créditos",
  "Manual e contato",
];

const slides: AppImage[] = SLIDE_TITLES.map((title, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de ${SLIDE_TITLES.length}: ${title}`,
  width: 1600,
  height: 900,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "consulta-placas",
    name: "Consulta de Placas",
    title: "Consulta de Placas | Teorema Sistemas",
    description:
      "A integração com a API Brasil permite consultar informações do veículo e preencher os campos definidos pela empresa, diretamente no Teorema.",
    ogImage: hero,
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#fluxo" },
    { label: "Fluxograma", href: "#processo-detalhado" },
    { label: "Telas do manual", href: "#telas" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Blog", href: BLOG_URL, external: true },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Consulta de Placas",
    headline: "Digite a placa. *O Teorema busca os dados.*",
    subtitle:
      "A integração com a API Brasil permite consultar informações do veículo e preencher os campos definidos pela empresa, diretamente no Teorema.",
    note: "Para rotinas de Ordem de Serviço e Cadastro de Equipamentos.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça o processo", href: "#fluxo" },
    ],
    chips: [
      "Consulta integrada ao Teorema",
      "Menos digitação",
      "Cadastro de Equipamentos",
      "Ordem de Serviço",
      "De/Para configurável",
    ],
    image: hero,
    floatingNote: { title: "Da placa aos dados do veículo" },
  },

  sections: [
    {
      type: "features",
      id: "recursos",
      eyebrow: "Por que Consulta de Placas",
      heading: "Mais agilidade em cada atendimento.",
      description:
        "Uma funcionalidade que organiza dados veiculares e reduz o preenchimento manual com informações disponíveis na integração.",
      items: [
        {
          tag: "Consulta",
          title: "Identificação pela placa",
          description: "Informe a placa para consultar os dados disponíveis por meio da API Brasil.",
        },
        {
          tag: "Cadastro",
          title: "Menos digitação",
          description: "Informações retornadas podem preencher os campos definidos no Teorema.",
        },
        {
          tag: "Operação",
          title: "Dentro do sistema",
          description: "Utilização na Ordem de Serviço e no Cadastro de Equipamentos.",
        },
        {
          tag: "Configuração",
          title: "De/Para flexível",
          description: "Cada empresa escolhe quais dados retornados serão aproveitados.",
        },
        {
          tag: "Compatibilidade",
          title: "Dois padrões de placa",
          description: "A funcionalidade aceita placas antigas e Mercosul, com normalização de caracteres.",
        },
        {
          tag: "Gestão",
          title: "Rotina mais organizada",
          description: "Facilita a identificação do veículo e a padronização do preenchimento.",
        },
      ],
    },
    {
      type: "steps",
      id: "fluxo",
      eyebrow: "Visão geral",
      heading: "Da placa ao cadastro, em cinco etapas.",
      description: "Um fluxo integrado, com configuração específica para a empresa.",
      steps: [
        { title: "Acessar", description: "Abra a Ordem de Serviço ou o Cadastro de Equipamentos." },
        { title: "Informar", description: "Digite a placa do veículo." },
        { title: "Consultar", description: "O Teorema solicita os dados à API Brasil." },
        { title: "Receber", description: "A API retorna os dados disponíveis." },
        { title: "Preencher", description: "O De/Para direciona os dados aos campos configurados." },
      ],
      note: "**Uma placa. Mais informações. Menos digitação.** Mais praticidade para o atendimento, sem sair do Teorema.",
    },
    {
      type: "spotlight",
      id: "ganho-operacional",
      eyebrow: "Ganho operacional",
      heading: "Mais tempo para o que importa.",
      description:
        "A identificação do veículo pode começar pela placa, evitando repetir informações que já estejam disponíveis para consulta.",
      images: [photo("mais-tempo", "Mais tempo para o que importa, imagem comercial")],
      imageSide: "right",
      items: [
        { title: "Consulta simplificada", description: "menos campos preenchidos manualmente." },
        { title: "Organização", description: "dados direcionados aos campos do cadastro ou da OS." },
        { title: "Praticidade", description: "o processo continua dentro do sistema Teorema." },
      ],
      // The original places this link at the end of the "Visão geral" steps block.
      actions: [{ label: "Consultar manual oficial", href: MANUAL_URL, external: true }],
    },
    {
      type: "spotlight",
      id: "integracao",
      eyebrow: "Integração inteligente",
      heading: "Dados do veículo, conectados ao atendimento.",
      description:
        "Consulte informações disponíveis pela API Brasil e aproveite esses dados conforme o mapeamento definido pela empresa.",
      images: [photo("integracao", "Integração e benefícios da consulta por placa")],
      items: [
        { title: "Configuração própria", description: "a empresa define seu De/Para." },
        { title: "Consulta prática", description: "iniciada na Ordem de Serviço ou no Cadastro de Equipamentos." },
        { title: "Mais informações", description: "chassi, marca, modelo e outros dados, quando disponíveis." },
      ],
    },
    {
      type: "spotlight",
      id: "automacao",
      eyebrow: "Automação do preenchimento",
      heading: "Menos tarefas repetitivas. Mais controle.",
      description:
        "Ao reduzir a redigitação, a consulta ajuda a tornar o atendimento mais rápido e padronizado.",
      images: [photo("automacao", "Comparação comercial entre cadastro manual e consulta integrada")],
      imageSide: "right",
      items: [
        { title: "Padronização", description: "aproveitamento dos campos configurados." },
        { title: "Fluxo contínuo", description: "consulta e preenchimento no próprio Teorema." },
        { title: "Clareza", description: "dados disponíveis organizados para o usuário." },
      ],
    },
    {
      // The original flowchart: two inputs (operator + company setup) feed steps 03–07.
      type: "steps",
      id: "processo-detalhado",
      eyebrow: "Mapa do processo",
      heading: "Como a Consulta de Placas funciona.",
      description:
        "A configuração da empresa e a placa informada alimentam a consulta; os campos recebem os dados que a integração disponibilizar.",
      steps: [
        {
          title: "Placa do veículo",
          description: "**Informação do operador:** Digite a placa antiga ou Mercosul na rotina de trabalho.",
        },
        {
          title: "Token e De/Para",
          description:
            "**Configuração da empresa:** Integração habilitada e campos mapeados para receber dados.",
        },
        {
          title: "Consulta pela API Brasil",
          description:
            "O Teorema verifica a cota, quando aplicável, e envia a solicitação à API Brasil para buscar informações do veículo.",
        },
        {
          title: "Resposta da API",
          description: "O serviço retorna os dados disponíveis para a placa consultada.",
        },
        {
          title: "De/Para dos campos",
          description: "As informações retornadas são associadas aos campos escolhidos.",
        },
        {
          title: "Cadastro ou OS",
          description: "O Teorema preenche os campos de Identificação configurados.",
        },
        {
          title: "Atendimento",
          description: "O operador segue com os dados disponíveis organizados na rotina.",
        },
      ],
      note: "**Resultado:** menos preenchimento manual e mais agilidade no atendimento. Os dados disponíveis dependem da API Brasil e da configuração da empresa.",
    },
    {
      type: "screens",
      frame: "window",
      id: "telas",
      eyebrow: "Telas reais do manual técnico",
      heading: "Veja o recurso nas telas do Teorema.",
      description:
        "As capturas reais do sistema estão reunidas neste único espaço, para apoiar a demonstração e a consulta técnica.",
      items: [
        {
          title: "Configuração, consulta e preenchimento dos dados.",
          description:
            "O manual mostra as etapas da integração: token, mapeamento dos campos, pesquisa da placa e resultado no Cadastro de Equipamentos e na Ordem de Serviço.",
          image: {
            src: `${IMG}/tela-retorno-api.webp`,
            alt: "Tela real de retorno de dados da API Brasil no Teorema",
            width: 1322,
            height: 652,
          },
        },
        {
          title: "01 · Configuração da API",
          description: "Parâmetros Gerais, habilitação e token.",
          image: { src: `${IMG}/tela-token.webp`, alt: "Tela real de configuração do token", width: 1321, height: 704 },
        },
        {
          title: "02 · Mapeamento De/Para",
          description: "Escolha dos campos que receberão os dados.",
          image: {
            src: `${IMG}/tela-de-para.webp`,
            alt: "Tela real de configuração De/Para",
            width: 1317,
            height: 702,
          },
        },
        {
          title: "03 · Cadastro de Equipamentos",
          description: "Consulta e preenchimento das informações disponíveis.",
          image: {
            src: `${IMG}/tela-cadastro-equipamentos.webp`,
            alt: "Tela real do Cadastro de Equipamentos",
            width: 1312,
            height: 646,
          },
        },
        {
          title: "04 · Consulta na OS",
          description: "Pesquisa a partir do atendimento.",
          image: {
            src: `${IMG}/tela-consulta-os.webp`,
            alt: "Tela real da consulta pela Ordem de Serviço",
            width: 1316,
            height: 646,
          },
        },
      ],
      note: "Manual operacional: consulte as orientações de habilitação, configuração do token, De/Para, cotas e utilização da funcionalidade.",
    },
    {
      type: "presentation",
      eyebrow: "Apresentação comercial",
      heading: "Explore a solução em 13 páginas.",
      description:
        "Navegue pela apresentação diretamente nesta página. Use as setas ou selecione uma miniatura, sem abrir o leitor de PDF.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Passe as páginas com as setas do teclado ou deslize na tela do celular.",
    },
    {
      type: "materials",
      eyebrow: "Manual oficial e apresentação",
      heading: "Conheça a solução e suas configurações.",
      description:
        "A documentação orienta o uso da Consulta de Placas pela API Brasil. A apresentação reúne o processo e os benefícios para a operação.",
      // The original block has buttons only; the card titles reuse the page's own labels.
      items: [
        {
          kind: "presentation",
          title: "Apresentação comercial",
          actions: [{ label: "Baixar apresentação (PDF)", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          title: "Manual oficial",
          actions: [{ label: "Consultar manual oficial", href: MANUAL_URL, external: true }],
        },
        {
          kind: "blog",
          title: "Blog Teorema",
          actions: [{ label: "Ler artigo no blog", href: BLOG_URL, external: true }],
        },
      ],
    },
    {
      type: "faq",
      eyebrow: "Dúvidas frequentes",
      heading: "O que você precisa saber.",
      items: [
        {
          question: "A consulta aceita placa Mercosul?",
          answer: "Sim. O manual contempla placas antigas e Mercosul, com normalização do que foi digitado.",
        },
        {
          question: "Quais dados podem ser retornados?",
          answer:
            "Dados como chassi, marca, modelo, versão, ano e combustível podem estar disponíveis, dependendo do retorno da API Brasil.",
        },
        {
          question: "Precisa configurar a integração?",
          answer: "Sim. O manual descreve a habilitação, a configuração do token e o De/Para, específicos para a empresa.",
        },
        {
          question: "Consultas consomem créditos?",
          answer: "Sim. As consultas reais à API Brasil consomem créditos, inclusive durante testes.",
        },
      ],
    },
    {
      // The original blog teaser: two paragraphs, a "Na prática, o que muda no atendimento?"
      // checklist, two links and a disclaimer. No section type takes all of it without an
      // image, so the checklist becomes a feature grid and the paragraphs its description.
      // Not carried over: the "Na prática..." subheading, the "Ler artigo completo no blog"
      // and "Ver telas reais do processo" links (both destinations are elsewhere on the page)
      // and the disclaimer below (its content is in the FAQ and the process note):
      // "As consultas à API Brasil consomem créditos. A disponibilidade dos dados varia conforme
      // o retorno da consulta. Consulte o manual oficial para as condições de uso."
      type: "features",
      id: "blog",
      eyebrow: "Novidade no blog Teorema",
      heading: "Consulta de Placas no ERP Teorema agiliza o atendimento na oficina.",
      description:
        "Na rotina de uma oficina, identificar o veículo é uma das primeiras etapas do atendimento. Com a Consulta de Placas, o atendente informa a placa na Ordem de Serviço ou no Cadastro de Equipamentos e aproveita os dados disponíveis sem precisar redigitá-los. A integração com a API Brasil pode retornar informações como chassi, marca, modelo, versão, ano e combustível. O preenchimento acontece conforme os campos definidos pela empresa no De/Para, para dar mais fluidez e consistência ao cadastro.",
      marker: "check",
      items: [
        {
          title: "Atendimento mais ágil",
          description:
            "Consulte os dados enquanto abre a Ordem de Serviço, sem alternar entre ferramentas para copiar informações.",
        },
        {
          title: "Menos digitação repetida",
          description:
            "O preenchimento dos campos mapeados reduz transcrições e ajuda na padronização dos registros.",
        },
        {
          title: "Integração configurável",
          description:
            "O De/Para define os dados aproveitados. A ativação depende da licença e da configuração da empresa.",
        },
      ],
    },
    {
      type: "video",
      eyebrow: "Conheça o processo",
      heading: "Veja a consulta em funcionamento.",
      description: "Demonstração do material técnico disponibilizado pela Teorema Sistemas.",
      src: VIDEO,
    },
    {
      type: "cta",
      eyebrow: "Teorema Sistemas",
      heading: "Menos digitação. Mais agilidade no atendimento.",
      description:
        "Entre em contato com nossa equipe para conhecer a Consulta de Placas integrada ao Teorema e entender as opções de habilitação.",
      actions: [
        { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
        { label: "Ler o manual técnico", href: MANUAL_URL, external: true },
      ],
      contactCard: {
        title: "Teorema Sistemas",
        lines: ["Rua Frei Caneca, 1713 · Santana · Guarapuava/PR"],
        actions: [{ label: "teorema.inf.br/contato", href: TEOREMA.demoUrl, external: true }],
      },
    },
  ],

  footer: {
    description:
      "Consulta de Placas integrada ao Teorema • Informações veiculares a partir da placa, com uso da API Brasil.",
    links: [],
    copyright: "© {year} Teorema Sistemas. Material demonstrativo comercial.",
  },
};

export default content;
