import type { AppImage } from "@/content/apps/types";
import type { SolutionLandingContent } from "./types";

/**
 * Conciliador de Cartões Teorema.
 *
 * Source: reference/solucoes/conciliador-cartoes/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/solucoes/conciliador-cartoes/img";
const PRESENTATION_PDF = "/solucoes/conciliador-cartoes/apresentacao.pdf";
const MANUAL_URL = "https://docs.teorema.inf.br/doc/5583e376-64de-11f1-8ea8-0242ac1a0002";
const BLOG_URL =
  "https://teorema.inf.br/blog/conciliador-de-cartoes-teorema-agilidade-seguranca-e-controle-dos-recebiveis/";

/** Square-ish illustrations (1200×900). */
const photo = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1200, height: 900 });
/** Wide screen captures (1600×893). */
const wide = (file: string, alt: string): AppImage => ({ src: `${IMG}/${file}.webp`, alt, width: 1600, height: 893 });

const hero = photo("hero", "Conciliador de Cartões Teorema");

/** The 13 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 13 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} da apresentação Conciliador de Cartões Teorema`,
  width: 1600,
  height: 900,
}));

const content: SolutionLandingContent = {
  meta: {
    slug: "conciliador-cartoes",
    name: "Conciliador de Cartões",
    title: "Conciliador de Cartões Teorema",
    description:
      "Automatize a conferência das suas vendas no cartão e elimine divergências financeiras. O Conciliador cruza automaticamente as informações do ERP com os extratos das adquirentes, identifica diferenças de taxas, prazos e antecipações, e garante total controle sobre o que foi vendido e o que foi recebido.",
    ogImage: hero,
  },

  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Pilares", href: "#pilares" },
    { label: "Como funciona", href: "#processo" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Materiais", href: "#materiais" },
  ],
  // The original header button points at the page's own #contato band.
  headerCta: { label: "Solicitar demonstração", href: "#contato" },

  hero: {
    eyebrow: "Teorema Sistemas • Financeiro",
    headline: "Conciliador de Cartões com *mais controle.*",
    subtitle:
      "Automatize a conferência das suas vendas no cartão e elimine divergências financeiras. O Conciliador cruza automaticamente as informações do ERP com os extratos das adquirentes, identifica diferenças de taxas, prazos e antecipações, e garante total controle sobre o que foi vendido e o que foi recebido.",
    note: "Mais precisão, menos retrabalho e fluxo de caixa previsível para sua empresa crescer com segurança.",
    actions: [
      { label: "Ver apresentação", href: "#apresentacao" },
      { label: "Conheça os benefícios", href: "#beneficios" },
    ],
    chips: ["Conciliação de vendas", "Taxas negociadas", "Agenda futura", "Chargebacks"],
    image: hero,
    floatingNote: { title: "Da venda ao recebimento com mais clareza" },
  },

  sections: [
    {
      type: "spotlight",
      id: "beneficios",
      eyebrow: "Benefícios da solução",
      heading: "Por que adotar o Conciliador de Cartões?",
      description:
        "A rotina fica mais simples, segura e produtiva quando a empresa acompanha vendas, taxas, recebimentos e divergências em um único ambiente.",
      images: [photo("painel", "Painel do conciliador")],
      imageSide: "right",
      items: [
        {
          title: "Mais controle",
          description: "Vendas, recebimentos e status conciliados em um painel único para consulta e gestão.",
        },
        {
          title: "Mais segurança",
          description: "Identifica diferenças, taxas incorretas e perdas silenciosas antes que impactem o caixa.",
        },
        {
          title: "Menos retrabalho",
          description: "Automatiza conferências que antes exigiam planilhas, comparações e conferência manual.",
        },
        {
          title: "Mais previsibilidade",
          description: "Mostra o que entra, quando entra e o que ainda precisa de tratamento.",
        },
      ],
    },
    {
      type: "spotlight",
      id: "problema",
      eyebrow: "O problema",
      heading: "O que a solução resolve no dia a dia",
      images: [photo("desafios", "Desafios do processo manual")],
      items: [
        {
          title: "Processo manual desgastante",
          description:
            "Conferir venda por venda no cartão, comparar taxas e validar datas de pagamento consome tempo e gera falhas humanas.",
        },
        {
          title: "Divergências silenciosas",
          description:
            "Taxas divergentes, cobranças indevidas, cancelamentos e perdas operacionais podem passar despercebidos.",
        },
        {
          title: "Menos visibilidade",
          description:
            "Sem conciliação estruturada, fica difícil saber quanto foi vendido, quanto foi recebido e o que ainda precisa ser tratado.",
        },
      ],
    },
    {
      type: "features",
      id: "pilares",
      eyebrow: "Os 4 pilares",
      heading: "Auditoria automática para vendas e recebíveis",
      description:
        "A solução atua de forma prática em quatro frentes que fortalecem a conferência financeira e a previsibilidade do negócio.",
      items: [
        {
          title: "Conciliação de vendas",
          description: "Verifica se a operadora reconheceu a venda registrada no ERP.",
        },
        {
          title: "Auditoria de taxas",
          description: "Compara a taxa cobrada com a taxa negociada para identificar divergências.",
        },
        {
          title: "Conciliação bancária",
          description: "Confere se o valor caiu efetivamente na conta e no prazo esperado.",
        },
        {
          title: "Aluguéis e ajustes",
          description: "Monitora cobranças extras, descontos e outros ajustes que afetam o resultado.",
        },
      ],
    },
    {
      // Second half of the original "pilares" section: image + closing text.
      type: "spotlight",
      heading: "Conferência organizada e rastreável",
      description:
        "Esses pilares transformam a conferência manual em uma auditoria contínua, clara e integrada à rotina financeira.",
      paragraphs: [
        "O resultado é mais domínio sobre taxas, recebimentos, vendas conciliadas e agenda futura do caixa.",
      ],
      images: [wide("pilares", "Quatro pilares da auditoria automática")],
    },
    {
      // The original's five-step flow sits beside an image, so it is a numbered spotlight.
      type: "spotlight",
      id: "processo",
      eyebrow: "Como funciona",
      heading: "Do cartão ao caixa, tudo mais organizado",
      images: [photo("processo", "Fluxo do processo do conciliador")],
      imageSide: "right",
      itemMarker: "number",
      items: [
        { title: "Venda no cartão" },
        { title: "Registro no ERP" },
        { title: "Leitura do extrato" },
        { title: "Conciliação automática" },
        { title: "Acompanhamento dos recebíveis" },
      ],
      note: "Menos planilhas, menos comparação manual e mais velocidade para validar vendas, recebimentos, taxas, chargebacks e cancelamentos.",
    },
    {
      type: "spotlight",
      id: "telas",
      eyebrow: "Telas da solução",
      heading: "Visibilidade total em uma única tela",
      description:
        "A solução reúne resumo de vendas e recebimentos, indicadores de divergências, monitoramento de chargebacks e controle de perdas operacionais em um painel claro e objetivo.",
      images: [wide("tela-consolidada", "Tela consolidada do conciliador")],
      imageSide: "right",
    },
    {
      type: "spotlight",
      id: "recuperacao",
      eyebrow: "Recuperação de receita",
      heading: "Monitoramento detalhado para agir rápido",
      description:
        "A solução compara a taxa contratada com a taxa efetivamente praticada, gera evidências para cobrança de reembolso e identifica vendas duplicadas, cancelamentos e inconsistências de processamento.",
      images: [wide("monitoramento", "Tela de monitoramento detalhado")],
      items: [
        {
          title: "Mais precisão financeira",
          description:
            "O time passa a agir rapidamente sobre o que está errado, evitando perdas silenciosas no fluxo de caixa.",
        },
      ],
    },
    {
      type: "presentation",
      eyebrow: "Apresentação comercial",
      heading: "Explore a solução em 13 páginas",
      description:
        "Você pode visualizar os slides diretamente nesta landing page e também baixar o PDF completo.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },
    {
      type: "materials",
      eyebrow: "Materiais de apoio",
      heading: "Links oficiais",
      description:
        "Use os materiais abaixo para complementar a apresentação comercial com conteúdo institucional e referência técnica da solução.",
      items: [
        {
          kind: "blog",
          title: "Artigo no blog",
          description:
            "Conteúdo comercial que apresenta os desafios do processo manual, os benefícios da solução e a visão clara sobre os recebíveis.",
          actions: [{ label: "Abrir artigo", href: BLOG_URL, external: true }],
        },
        {
          kind: "manual",
          title: "Manual técnico",
          description: "Referência técnica da solução para consulta das regras, telas e funcionamento operacional.",
          actions: [{ label: "Abrir manual", href: MANUAL_URL, external: true }],
        },
      ],
    },
    {
      type: "cta",
      eyebrow: "Tecnologia que transforma",
      heading: "Mais clareza sobre vendas, taxas e recebíveis",
      description:
        "Automatize a conferência das suas vendas no cartão, elimine divergências financeiras e fortaleça a previsibilidade do fluxo de caixa com o Conciliador de Cartões Teorema.",
      actions: [
        { label: "Conhecer o artigo", href: BLOG_URL, external: true },
        { label: "Ver manual técnico", href: MANUAL_URL, external: true },
      ],
    },
  ],

  footer: {
    description:
      "Conciliador de Cartões Teorema • Landing page comercial com apresentação navegável, links do blog e do manual técnico.",
    links: [],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
