import { TEOREMA } from "./shared";
import type { AppCatalogContent, AppCatalogEntry, AppSlug } from "./types";

/**
 * /mobilidade — the catalog of the nine app landings.
 *
 * Source: reference/mobilidade-apps/_hub/content.md + links.json. The hub
 * mock-up also reproduces the teorema.inf.br chrome (site menu and the
 * "Produtos e soluções" carousel); that belongs to the institutional site
 * and is not part of this page. The copy is marketing's — reword nothing.
 */

const IMG = "/mobilidade/_shared/catalogo";

const entry = (
  slug: AppSlug,
  name: string,
  category: string,
  description: string,
  alt: string,
  width: number,
  height: number,
): AppCatalogEntry => ({
  slug,
  name,
  category,
  description,
  image: { src: `${IMG}/${slug}.webp`, alt, width, height },
});

const heroImage = {
  src: `${IMG}/hero.webp`,
  alt: "Mosaico com os nove aplicativos Teorema",
  width: 1200,
  height: 896,
};

const content: AppCatalogContent = {
  title: "Mobilidade Apps | Teorema Sistemas",
  description:
    "Tecnologia que acompanha a sua operação. Conheça cada aplicativo e acesse as versões oficiais para Android e iPhone quando escolher a solução.",
  ogImage: heroImage,

  nav: [
    { label: "Aplicativos Teorema", href: "#catalogo" },
    { label: "Como baixar com segurança", href: "#download-seguro" },
  ],
  headerCta: { label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true },

  hero: {
    breadcrumb: {
      parent: { label: "Soluções", href: "https://teorema.inf.br/produtos-e-solucoes/", external: true },
      current: "Mobilidade Apps",
    },
    headline: "Mobilidade Apps",
    subtitle:
      "Tecnologia que acompanha a sua operação. Conheça cada aplicativo e acesse as versões oficiais para Android e iPhone quando escolher a solução.",
    actions: [
      { label: "Escolha seu app para baixar", href: "#catalogo" },
      { label: "Como baixar com segurança", href: "#download-seguro" },
    ],
    image: heroImage,
  },

  apps: {
    heading: "Aplicativos Teorema",
    description:
      "Conheça os aplicativos Teorema e clique em uma solução para abrir sua página completa, com recursos, apresentação e acesso às lojas oficiais.",
    cardCta: "Conheça a solução",
    cardHint: "Abra a landing page do aplicativo",
    // Order of the original catalog.
    entries: [
      entry(
        "v3ndor",
        "V3ndor",
        "Vendas externas",
        "Organize visitas, consulte clientes, produtos e preços, registre pedidos e acompanhe a rotina comercial.",
        "Profissional de vendas usando um celular durante atendimento externo (imagem ilustrativa)",
        337,
        190,
      ),
      entry(
        "teorema-service",
        "Teorema Service",
        "Ordens de serviço",
        "Acompanhe ordens de serviço, peças, checklist, assinatura e orçamentos, com a integração de Consulta de Placas no ERP.",
        "Técnico de manutenção usando celular junto a equipamentos industriais (imagem ilustrativa)",
        340,
        191,
      ),
      entry(
        "teorema-autorizador",
        "Teorema Autorizador",
        "Aprovações do ERP",
        "Analise e aprove solicitações comerciais, pedidos de compra, cotações, requisições e demandas financeiras pelo celular.",
        "Gestor utilizando celular fora do escritório para acompanhar decisões (imagem ilustrativa)",
        374,
        208,
      ),
      entry(
        "teorema-ot",
        "Teorema OT",
        "Transformação",
        "Acompanhe transformações e máquinas, registre apontamentos, entradas, saídas, paradas e lotes na produção.",
        "Operadora industrial acompanhando máquinas e apontamentos pelo celular (imagem ilustrativa)",
        337,
        190,
      ),
      entry(
        "teorema-op",
        "Teorema OP",
        "Produção",
        "Registre a produção, consumo de materiais, paradas, perdas, quebras e movimentações de estoque.",
        "Operador de fábrica acompanhando ordens de produção em dispositivo móvel (imagem ilustrativa)",
        340,
        191,
      ),
      entry(
        "teorema-inventario",
        "Teorema Inventário",
        "Estoque",
        "Conte produtos e lotes pelo celular ou coletor, usando câmera, código ou lista, inclusive sem internet.",
        "Operador de depósito lendo códigos de produtos para contagem de estoque (imagem ilustrativa)",
        374,
        203,
      ),
      entry(
        "teorema-consulta-precos",
        "Teorema Consulta Preços",
        "Preços e estoque",
        "Consulte preços, ofertas e estoque por produto ou código de barras diretamente no ponto de venda.",
        "Profissional de loja consultando preços de produtos com celular (imagem ilustrativa)",
        337,
        190,
      ),
      entry(
        "teorema-uptime",
        "Teorema Uptime",
        "Controle de tempo",
        "Registre o tempo de execução dos serviços em ordens de serviço e manutenção, inclusive sem conexão.",
        "Técnico de manutenção registrando tempo de atendimento com celular (imagem ilustrativa)",
        342,
        192,
      ),
      entry(
        "teorema-printer",
        "Teorema Printer",
        "Impressão",
        "Utilize o V3ndor com impressoras térmicas Bluetooth Datecs para imprimir DANFE e boletos em campo.",
        "Impressora térmica portátil imprimindo documento ao lado de smartphone (imagem ilustrativa)",
        374,
        192,
      ),
    ],
  },

  safeDownload: {
    heading: "Como baixar seu app com segurança",
    description: "Use os links oficiais desta página para encontrar a versão atual do aplicativo.",
    steps: [
      {
        title: "Escolha a loja do seu aparelho.",
        description: "Use Google Play (Android) ou App Store (iPhone) no cartão do aplicativo.",
      },
      {
        title: "Confira o desenvolvedor.",
        description: "Procure por Teorema Sistemas na ficha do aplicativo antes de instalar.",
      },
      {
        title: "Instale pela loja oficial.",
        description:
          "Toque em Instalar ou Obter. Evite arquivos APK e links desconhecidos enviados por mensagem.",
      },
    ],
    action: { label: "Ver os aplicativos para baixar", href: "#catalogo" },
    storeCard: {
      store: "Google Play",
      badge: "Aplicativo oficial",
      logo: { src: `${IMG}/v3ndor-logo.webp`, alt: "Logo oficial V3ndor", width: 1554, height: 388 },
      developer: "Desenvolvedor: Teorema Sistemas",
      // TODO revisar com marketing: a nota "5/5" está no cartão ilustrativo do catálogo
      // original; confirmar se corresponde à avaliação real do V3ndor na Google Play.
      rating: 5,
      ratingLabel: "5/5",
      note: "Antes de instalar, confira o desenvolvedor na loja oficial.",
      caption: "Na loja, confira o desenvolvedor antes de tocar em Instalar.",
    },
  },

  footer: {
    description: "Tecnologia que transforma a sua gestão",
    links: [{ label: "Suporte Teorema", href: "https://teorema.inf.br/suporte/", external: true }],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
