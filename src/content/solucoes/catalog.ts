import { TEOREMA } from "@/content/apps/shared";
import type { AppImage } from "@/content/apps/types";
import type { SolutionCatalogContent, SolutionCatalogEntry, SolutionCatalogTarget } from "./types";

/**
 * /solucoes — the catalog of the Teorema solutions.
 *
 * Source: reference/solucoes/_hub/index.html (marketing's
 * "Solucoes_Teorema_Completo_Autonomo.html"). Its header reproduces the
 * teorema.inf.br menu; that belongs to the institutional site and is not
 * part of this page. The copy is marketing's — reword nothing.
 *
 * The card pictures in public/solucoes/_cards/ are the same files K13 uses
 * for the cards on teorema.inf.br/produtos-e-solucoes.
 */

const CARDS = "/solucoes/_cards";

const card = (file: string, name: string): AppImage => ({
  src: `${CARDS}/${file}.webp`,
  alt: `Ilustração de ${name}`,
  width: 840,
  height: 472,
});

const entry = (
  file: string,
  name: string,
  description: string,
  target: SolutionCatalogTarget,
): SolutionCatalogEntry => ({ name, description, image: card(file, name), target });

const landing = (slug: Extract<SolutionCatalogTarget, { kind: "landing" }>["slug"]) =>
  ({ kind: "landing", slug }) as const;

const content: SolutionCatalogContent = {
  title: "Soluções Teorema | Teorema Sistemas",
  description: "Conheça as soluções Teorema e explore os materiais disponíveis.",
  ogImage: { src: `${CARDS}/og.webp`, alt: "Mosaico das soluções Teorema", width: 1200, height: 630 },

  nav: [
    { label: "Conheça nossas soluções", href: "#solucoes" },
    { label: "Mobilidade Apps", href: "https://teorema.inf.br/mobilidade-apps/", external: true },
  ],
  headerCta: { label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true },

  hero: {
    breadcrumb: {
      parent: { label: "Soluções", href: "https://teorema.inf.br/produtos-e-solucoes/", external: true },
      current: "Soluções Teorema",
    },
    headline: "Soluções Teorema",
    subtitle:
      "Tecnologia que acompanha a sua operação. Conheça cada solução e navegue em suas páginas para acessar manuais técnicos, apresentações, simulações e demonstrações disponíveis, diretamente em nosso site.",
    actions: [{ label: "Escolha sua solução para navegar", href: "#solucoes" }],
    mosaicLabel: "Soluções Teorema",
  },

  solutions: {
    heading: "Conheça nossas soluções",
    description: "Escolha uma solução e explore os materiais disponíveis em sua página.",
    cardCta: "Navegue nessa solução",
    soonBadge: "Em breve",
    soonLabel: "Página em breve",
    // Order of the original catalog.
    entries: [
      entry(
        "analise-cadastral",
        "Análise Cadastral",
        "Avalie clientes e apoie decisões de crédito no fluxo comercial integrado ao ERP.",
        landing("analise-cadastral"),
      ),
      entry(
        "ciot-ff-digital",
        "CIOT FF Digital",
        "Emita o CIOT no ERP Teorema por meio da integração com a FF Digital.",
        landing("ciot-ff-digital"),
      ),
      entry(
        "compras",
        "Compras",
        "Organize requisições, cotações, aprovações e pedidos em um fluxo conectado.",
        landing("compras"),
      ),
      entry(
        "conciliador-cartoes",
        "Conciliador de Cartões",
        "Concilie vendas no cartão e identifique divergências nos recebíveis.",
        landing("conciliador-cartoes"),
      ),
      entry(
        "consulta-placas",
        "Consulta Placas",
        "Consulte dados de veículos pela placa, com integração ao ERP Teorema.",
        landing("consulta-placas"),
      ),
      entry("crm", "CRM", "Organize relacionamentos, negociações e a rotina comercial.", landing("crm")),
      entry(
        "dash-comissoes",
        "Dash Comissões",
        "Acompanhe indicadores e resultados de comissões em dashboards.",
        { kind: "external", href: "https://www.teorema.tec.br/manual/index.html" },
      ),
      entry(
        "gestao-pessoal",
        "Gestão de Pessoal",
        "Automatize cálculos e rotinas da folha de pagamento.",
        landing("gestao-pessoal"),
      ),
      entry(
        "open-finance",
        "Open Finance",
        "Conecte banco e ERP para apoiar sua rotina financeira.",
        landing("open-finance"),
      ),
      entry(
        "plataforma-dash",
        "Plataforma Dash",
        "Visualize dados e indicadores em painéis gerenciais.",
        { kind: "external", href: "https://www.teorema.tec.br/" },
      ),
      entry(
        "portal-do-contador",
        "Portal do Contador",
        "Organize o acesso a informações e arquivos contábeis.",
        landing("portal-do-contador"),
      ),
      entry(
        "romaneio",
        "Romaneio",
        "Controle pesagem, carregamentos, saldos e faturamento.",
        landing("romaneio"),
      ),
      entry("v3ndor", "V3ndor", "Apoie vendas externas e a rotina comercial com mobilidade.", { kind: "soon" }),
      entry(
        "v3ndor-praxis",
        "V3ndor Praxis",
        "ERP 100% web para integrar os processos de gestão empresarial.",
        { kind: "external", href: "https://www.vendor.inf.br/" },
      ),
    ],
  },

  footer: {
    description: "Tecnologia que transforma a sua gestão",
    links: [{ label: "Site institucional", href: TEOREMA.siteUrl, external: true }],
    copyright: "© {year} Teorema Sistemas",
  },
};

export default content;
