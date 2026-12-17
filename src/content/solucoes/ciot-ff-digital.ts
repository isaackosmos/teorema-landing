import { TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * CIOT integrado (FF Digital).
 *
 * Source: reference/solucoes/ciot-ff-digital/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/ciot-ff-digital/img";
const PRESENTATION_PDF = "/solucoes/ciot-ff-digital/apresentacao.pdf";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/d468f550-7a1e-11f1-9b1a-0242ac1a0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/teorema-sistemas-homologa-integracao-com-o-ciot-ff-digital-disponibiliza-emissao-diretamente-pelo-erp/";

const image = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 675 });

const hero = image("hero", "Transporte rodoviário e integração digital do CIOT");

/** Slide titles of the original carousel, in order. */
const SLIDE_TITLES = [
  "CIOT integrado ao ERP Teorema",
  "Por que integrar o CIOT?",
  "O que é o CIOT?",
  "Fluxograma em cinco etapas",
  "Teorema e FF Digital",
  "Emissão integrada no ERP",
  "Gestão centralizada",
  "Segurança e conformidade",
  "Implantação acompanhada",
  "Tecnologia e suporte",
  "Materiais oficiais",
  "Benefícios resumidos",
  "Solicite a ativação",
];

/** The 13 pages of the presentation, in order. */
const slides: AppImage[] = SLIDE_TITLES.map((title, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} de ${SLIDE_TITLES.length}: ${title}`,
  width: 1500,
  height: 844,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "ciot-ff-digital",
    name: "CIOT integrado",
    title: "Integração CIOT | Teorema Sistemas",
    description:
      "A integração permite que sua empresa faça o processo de emissão diretamente no ERP Teorema, com menos retrabalho, mais segurança e informações centralizadas.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Fluxograma", href: "#fluxograma" },
    { label: "FF Digital", href: "#parceria" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Materiais", href: "#materiais" },
  ],
  headerCta: { label: "Solicitar demonstração", href: "#contato" },

  hero: {
    eyebrow: "Teorema Sistemas • Gestão de transporte",
    headline: "Seu ERP já está preparado para emitir *CIOT.*",
    subtitle:
      "A integração permite que sua empresa faça o processo de emissão diretamente no ERP Teorema, com menos retrabalho, mais segurança e informações centralizadas.",
    actions: [
      { label: "Conheça a apresentação", href: "#apresentacao" },
      { label: "Acessar manual técnico", href: MANUAL_URL, external: true },
    ],
    chips: ["Emissão dentro do ERP", "Menos retrabalho", "Integração homologada", "Suporte especializado"],
    image: hero,
    // The original shows the FF Digital logo here; the note carries its name.
    floatingNote: { eyebrow: "Em parceria com", title: "FF Digital" },
  },

  sections: [
    {
      type: "features",
      id: "beneficios",
      eyebrow: "Benefícios",
      heading: "Mais agilidade para sua operação.",
      description:
        "A rotina torna-se mais simples, integrada e organizada quando as informações permanecem no ambiente que a equipe já utiliza.",
      marker: "check",
      items: [
        {
          title: "Menos digitação",
          description: "O sistema envia automaticamente os dados da operação para geração do CIOT.",
        },
        { title: "Mais produtividade", description: "Redução de tarefas repetitivas e maior velocidade na rotina." },
        { title: "Gestão centralizada", description: "CT-e, MDF-e e CIOT vinculados à operação." },
        { title: "Mais segurança", description: "Processo integrado com a instituição homologada pela ANTT." },
      ],
    },
    {
      type: "spotlight",
      heading: "Tudo acontece no mesmo ambiente.",
      description:
        "A emissão do CIOT é incorporada ao ERP e retorna com o código vinculado à operação, apoiando consultas, auditorias e gestão do transporte.",
      images: [image("mesmo-ambiente", "Painel ilustrativo de integração de transporte e CIOT")],
    },
    {
      type: "steps",
      id: "fluxograma",
      eyebrow: "Fluxograma do processo",
      heading: "Do CT-e ao CIOT em cinco etapas.",
      description:
        "Uma sequência objetiva, sem exigir acesso a plataformas externas para a rotina de emissão integrada.",
      steps: [
        { title: "CT-e", description: "Registre os dados fiscais e operacionais da viagem." },
        { title: "MDF-e", description: "Emita o manifesto no fluxo habitual do ERP." },
        { title: "Integração", description: "O ERP transmite os dados à FF Digital." },
        { title: "Geração", description: "A FF Digital processa e gera o CIOT." },
        { title: "Retorno", description: "O CIOT volta ao ERP vinculado à operação." },
      ],
      note: "O resultado é uma rotina de transporte com informações centralizadas para controle e acompanhamento.",
    },
    {
      type: "spotlight",
      id: "parceria",
      eyebrow: "Parceria homologada",
      heading: "Teorema Sistemas + *FF Digital.*",
      description:
        "A FF Digital é uma instituição homologada pela Agência Nacional de Transportes Terrestres (ANTT). A integração permite um fluxo conectado desde a emissão do CT-e e do MDF-e até a geração do CIOT, conforme divulgado pela Teorema Sistemas.",
      images: [image("parceria", "Representação visual da integração da gestão de transporte")],
      imageSide: "right",
      actions: [{ label: "Saiba mais no blog oficial", href: BLOG_URL, external: true }],
    },
    {
      type: "spotlight",
      id: "implantacao",
      eyebrow: "Implantação",
      heading: "Ativação com acompanhamento especializado.",
      description: "**A equipe Teorema acompanha o processo.**",
      images: [image("implantacao", "Equipe técnica trabalhando na integração")],
      itemMarker: "number",
      items: [
        { title: "O cliente contrata a FF Digital e recebe login e token." },
        { title: "A equipe Teorema configura os parâmetros necessários no ERP." },
        { title: "São realizados os testes de comunicação e as validações." },
        { title: "A funcionalidade fica pronta para utilização após a confirmação do funcionamento." },
      ],
    },
    {
      type: "presentation",
      eyebrow: "Apresentação comercial",
      heading: "Explore a solução em 13 páginas.",
      description:
        "Navegue pelos slides dentro da própria página ou baixe o PDF revisado para compartilhar com a equipe e os clientes.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Use as setas, as miniaturas ou deslize a imagem no celular.",
    },
    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais oficiais",
      heading: "Informações e orientações em um só lugar.",
      items: [
        {
          kind: "manual",
          title: "Manual técnico",
          description:
            "Descrição da integração, etapas do processo e orientações para ativação da funcionalidade.",
          actions: [{ label: "Acessar manual técnico", href: MANUAL_URL, external: true }],
        },
        {
          kind: "blog",
          title: "Artigo no blog",
          description:
            "Conheça o anúncio da homologação com a FF Digital e os benefícios apresentados pela Teorema.",
          actions: [{ label: "Ler artigo oficial", href: BLOG_URL, external: true }],
        },
        {
          kind: "presentation",
          title: "Apresentação em PDF",
          description: "Material comercial revisado, com imagens profissionais e fluxograma do processo.",
          actions: [{ label: "Visualizar as 13 páginas", href: "#apresentacao" }],
        },
      ],
    },
    {
      type: "cta",
      heading: "Ative a emissão de CIOT no ERP Teorema.",
      description: "Mais praticidade e segurança, com configuração e acompanhamento da equipe.",
      actions: [{ label: "Fale com a equipe", href: TEOREMA.demoUrl, external: true }],
    },
  ],

  footer: {
    description: "Teorema Sistemas • Gestão de Transporte",
    links: [{ label: "teorema.inf.br", href: TEOREMA.siteUrl, external: true }],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
