import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Autorizador — aprovações do ERP no celular.
 *
 * Source: reference/mobilidade-apps/teorema-autorizador/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 *
 * On the original page the "Baixar apresentação / manual" buttons point at
 * `#materiais` and download through a script; here they link the real PDFs.
 * The page has no separate "Baixar app" section: the store links live in
 * the hero and in "Materiais", as on the original.
 */

const IMG = "/mobilidade/teorema-autorizador/img";
const PRESENTATION_PDF = "/mobilidade/teorema-autorizador/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-autorizador/manual.pdf";
const BLOG_URL = "https://teorema.inf.br/blog/liberacao-remota-autorizador/";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=br.inf.teorema.autorizador5";
const APP_STORE_URL = "https://apps.apple.com/br/app/teorema-autorizador/id6838466691";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Gestor em uma cafeteria ao ar livre analisando uma solicitação no celular, com a interface de aprovação do Teorema Autorizador em destaque",
  width: 766,
  height: 702,
};

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Teorema Autorizador: página ${i + 1} da apresentação oficial`,
  width: 1172,
  height: 659,
}));

/** Screens 2–8 are 415×900; the first one (first access) is 420×894. */
const screen = (n: number, alt: string): AppImage => ({
  src: `${IMG}/tela-${String(n).padStart(2, "0")}.webp`,
  alt,
  width: n === 1 ? 420 : 415,
  height: n === 1 ? 894 : 900,
});

const content: AppLandingContent = {
  meta: {
    slug: "teorema-autorizador",
    name: "Teorema Autorizador",
    // TODO revisar com marketing: "Landing Page Completa" parece título de trabalho
    // do arquivo, não um <title> pensado para busca/compartilhamento.
    title: "Teorema Autorizador | Landing Page Completa",
    description:
      "Com o Teorema Autorizador, as solicitações chegam ao celular com contexto para análise. O decisor consulta detalhes, compara informações e aprova ou reprova o processo com agilidade.",
    ogImage: hero,
    stores: {
      googlePlay: GOOGLE_PLAY_URL,
      appStore: APP_STORE_URL,
    },
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#funcionamento" },
    { label: "Telas", href: "#telas" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Materiais", href: "#materiais" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade corporativa",
    headline: "O gestor decide. *A operação continua.*",
    subtitle:
      "Com o **Teorema Autorizador**, as solicitações chegam ao celular com contexto para análise. O decisor consulta detalhes, compara informações e aprova ou reprova o processo com agilidade.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta", href: "#apresentacao" },
      { label: "Ler artigo no blog", href: BLOG_URL, external: true },
      { label: "Ver materiais do Autorizador", href: "#materiais" },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Baixar aplicativo", label: "Disponível no Google Play" },
      { store: "appStore", eyebrow: "Versão iPhone", label: "Disponível na App Store" },
    ],
    chips: ["Solicitações comerciais", "Pedidos de compra", "Cotações", "Requisições", "Financeiro"],
    // A foto do original já traz a interface do app composta; não há mockup separado.
    image: hero,
  },

  sections: [
    {
      type: "highlights",
      items: [
        { marker: "05+", description: "frentes de aprovação reunidas em um só aplicativo." },
        { marker: "01", description: "fluxo contínuo entre análise, decisão e registro no sistema." },
        { marker: "ERP", description: "apoio ao processo com dados de contexto para o gestor decidir." },
      ],
    },

    {
      type: "features",
      id: "recursos",
      eyebrow: "Recursos do aplicativo",
      heading: "Mais *agilidade* para aprovar sem perder o contexto.",
      description:
        "O Teorema Autorizador foi pensado para apoiar decisões do dia a dia, aproximando o processo de aprovação das informações que realmente importam.",
      items: [
        {
          title: "Solicitações em um só lugar",
          description:
            "Centralize solicitações comerciais, pedidos de compra, cotações, requisições e autorizações financeiras em uma mesma rotina de consulta.",
        },
        {
          title: "Análise com contexto",
          description:
            "Visualize mensagens, valores, itens, observações e limites antes de aprovar ou reprovar cada solicitação.",
        },
        {
          title: "Decisão imediata",
          description:
            "Responda ao processo no próprio celular, reduzindo esperas e ajudando a operação a seguir com mais fluidez.",
        },
        {
          title: "Consulta por filtros",
          description:
            "Pesquise documentos, aplique filtros e priorize as análises conforme empresa, valor, data ou situação.",
        },
        {
          title: "Financeiro na rotina",
          description:
            "Acompanhe autorizações e títulos de borderô com visão resumida dos dados financeiros e decisão rápida.",
        },
        {
          title: "Primeiro acesso guiado",
          description:
            "O app orienta a identificação da empresa, configuração do servidor, credenciais de acesso e cadastro do aparelho.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Fluxo de uso",
      heading: "Da solicitação ao registro, um *caminho claro* para a decisão.",
      description:
        "O Teorema Autorizador organiza o processo em etapas simples, ajudando o responsável a analisar e responder com segurança.",
      steps: [
        {
          title: "Solicitação",
          description:
            "O processo é enviado ao ERP e disponibilizado ao autorizador com as informações essenciais para consulta.",
        },
        {
          title: "Consulta",
          description:
            "O usuário localiza o documento, acessa os detalhes e entende rapidamente o contexto da solicitação.",
        },
        {
          title: "Conferência",
          description:
            "Valores, itens, observações, fornecedor, solicitante e limites podem ser verificados antes da resposta.",
        },
        {
          title: "Decisão",
          description:
            "A aprovação ou reprovação ocorre no aplicativo, no momento em que a análise estiver concluída.",
        },
        {
          title: "Registro",
          description:
            "A resposta fica registrada no fluxo do sistema, ajudando a operação a seguir com mais organização e controle.",
        },
      ],
    },

    {
      type: "spotlight",
      eyebrow: "Visão geral do processo",
      heading: "Uma ferramenta para decidir com *informação organizada.*",
      description:
        "O aplicativo foi desenhado para reduzir a distância entre o que precisa ser aprovado e quem precisa decidir. Em poucos toques, o autorizador consulta dados, observa exceções e devolve uma resposta ao processo.",
      images: [
        {
          src: `${IMG}/fluxo.webp`,
          alt: "Visão geral do fluxo do Teorema Autorizador sem cortes",
          width: 1334,
          height: 750,
        },
      ],
      items: [
        {
          title: "Mais clareza",
          description: "Os principais dados ficam concentrados em uma única jornada de consulta.",
        },
        {
          title: "Mais velocidade",
          description: "A decisão pode acontecer no celular, sem depender de uma rotina fixa no computador.",
        },
        {
          title: "Mais controle",
          description: "Pedidos, cotações, requisições e financeiro seguem o mesmo padrão de acompanhamento.",
        },
      ],
    },

    {
      type: "screens",
      id: "telas",
      eyebrow: "Telas do aplicativo",
      heading: "Etapas que mostram o Autorizador *em uso.*",
      description:
        "Seleção de telas para evidenciar o primeiro acesso, filtros, análise e decisão no cotidiano do aplicativo.",
      items: [
        {
          title: "Primeiro acesso",
          description:
            "Identificação da empresa, configuração do servidor e preparação inicial do ambiente do usuário.",
          image: screen(1, "Configuração do servidor no primeiro acesso do Teorema Autorizador"),
        },
        {
          title: "Pedidos pendentes",
          description:
            "Lista de pedidos com busca e ações rápidas para o autorizador localizar o que precisa de decisão.",
          image: screen(2, "Lista de pedidos de compra no Teorema Autorizador"),
        },
        {
          title: "Consulta por filtros",
          description:
            "Opções para refinar a visualização e priorizar documentos conforme a necessidade da análise.",
          image: screen(3, "Tela de filtros dos pedidos de compra no Teorema Autorizador"),
        },
        {
          title: "Análise da solicitação",
          description: "Mensagem, detalhes e ações de reprovação ou autorização organizados na mesma tela.",
          image: screen(4, "Tela de análise de solicitação no Teorema Autorizador"),
        },
        {
          title: "Dados do pedido",
          description:
            "Visão geral, itens e limites ajudam o responsável a decidir com base nas informações do ERP.",
          image: screen(5, "Detalhes completos de pedido de compra no Teorema Autorizador"),
        },
        {
          title: "Requisições",
          description: "Consulta detalhada das requisições para que a aprovação seja feita com mais contexto.",
          image: screen(6, "Requisição de compra aberta no Teorema Autorizador"),
        },
        {
          title: "Financeiro",
          description:
            "Visualização de autorizações e borderôs com acesso ágil aos títulos e aos valores envolvidos.",
          image: screen(7, "Tela de autorizador financeiro no Teorema Autorizador"),
        },
        {
          title: "Títulos de borderô",
          description:
            "Aprovação até o último título, com conferência antes da decisão final no processo financeiro.",
          image: screen(8, "Detalhes de título de borderô no Teorema Autorizador"),
        },
      ],
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação oficial",
      heading: "Conheça o aplicativo com uma *apresentação pronta para uso.*",
      // TODO revisar com marketing: a frase compara com as apresentações do OT e do
      // Uptime — parece observação interna de produção, não texto para o visitante.
      description:
        "O mesmo padrão visual utilizado nas apresentações do OT e do Uptime, agora adaptado ao Teorema Autorizador.",
      slides,
      pdf: { label: "Baixar apresentação", href: PRESENTATION_PDF, download: true },
      note: "A apresentação evidencia o que é o Teorema Autorizador, para que serve e como o processo acontece do primeiro acesso até a decisão registrada.",
    },

    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais e downloads",
      heading: "Links de apoio para apresentar, baixar e compartilhar.",
      // TODO revisar com marketing: este bloco fala com quem divulga o app
      // ("Disponibilize...", "divulgação comercial", "padrão aprovado para os demais
      // aplicativos"), não com o cliente final; e cita só o "aplicativo Android"
      // embora a página também ofereça a App Store.
      description:
        "Disponibilize o Teorema Autorizador com apresentação pronta, manual operacional, acesso ao aplicativo Android e um artigo comercial para aprofundar a solução.",
      // No original os seis cards abaixo são links inteiros, sem rótulo de botão
      // próprio; os rótulos das ações repetem textos que já existem na página.
      items: [
        {
          kind: "presentation",
          title: "Apresentação Teorema Autorizador",
          description:
            "PDF com 14 páginas, estrutura visual alinhada ao padrão aprovado para os demais aplicativos.",
          actions: [{ label: "Baixar apresentação", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          title: "Manual operacional do aplicativo",
          description: "Material técnico com telas, etapas de acesso, filtros, análise e decisão dentro do fluxo.",
          actions: [{ label: "Baixar manual operacional", href: MANUAL_PDF, download: true }],
        },
        {
          kind: "store",
          title: "Baixar no Google Play",
          description: "Aplicativo oficial do Teorema Autorizador para Android.",
          actions: [{ label: "Baixar no Google Play", href: GOOGLE_PLAY_URL, external: true }],
        },
        {
          kind: "store",
          title: "Baixar na App Store",
          description: "Aplicativo Teorema Autorizador para iPhone.",
          actions: [{ label: "Baixar na App Store", href: APP_STORE_URL, external: true }],
        },
        {
          kind: "store",
          title: "Link do aplicativo para Android",
          description: "Acesso direto à página do Teorema Autorizador na Google Play.",
          actions: [{ label: "Baixar no Google Play", href: GOOGLE_PLAY_URL, external: true }],
        },
        {
          kind: "blog",
          title: "Artigo no blog Teorema",
          description: "Conteúdo de apoio para divulgação comercial e aprofundamento da solução.",
          actions: [{ label: "Ler artigo no blog", href: BLOG_URL, external: true }],
        },
      ],
    },

    {
      type: "faq",
      id: "duvidas",
      eyebrow: "Perguntas frequentes",
      heading: "O Autorizador merece *respostas claras.*",
      description: "Informações rápidas para entender o app e posicionar a solução com consistência.",
      items: [
        {
          question: "Para que serve o Teorema Autorizador?",
          answer:
            "O aplicativo apoia a análise e a decisão de processos enviados pelo ERP, permitindo aprovar ou reprovar solicitações diretamente no celular.",
        },
        {
          question: "Quais tipos de processo o aplicativo atende?",
          answer:
            "Solicitações comerciais, pedidos de compra, cotações, requisições de compra e autorizações financeiras, incluindo títulos de borderô.",
        },
        {
          question: "Como acontece o primeiro acesso?",
          answer:
            "O usuário informa a empresa, configura o servidor, entra com as credenciais e conclui o cadastro do aparelho para começar a utilizar o app.",
        },
        {
          question: "Como faço para baixar o aplicativo?",
          answer:
            "O link para Android está disponível nesta landing page e leva direto à página oficial do aplicativo no Google Play. Para iPhone, utilize o botão da App Store disponível nesta página.",
        },
        {
          question: "É possível analisar os detalhes antes de decidir?",
          answer:
            "Sim. O app apresenta informações de contexto, itens, observações, valores, limites e mensagens para apoiar a decisão.",
        },
        {
          question: "Existe material pronto para apresentação?",
          answer:
            "Sim. Nesta página você pode baixar a apresentação em PDF, o manual operacional e acessar o artigo do blog da Teorema.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Fale com a Teorema Sistemas",
      heading: "Mais contexto para decidir. *Mais controle para a operação.*",
      description:
        "Conheça o Teorema Autorizador e veja como a rotina de aprovações pode ganhar mobilidade, clareza e agilidade no dia a dia da empresa.",
      actions: [
        { label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true },
        { label: "Ler artigo no blog", href: BLOG_URL, external: true },
      ],
      contactCard: {
        title: "Estamos prontos para atender",
        rows: [
          { label: "Telefone comercial", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "E-mail de suporte", value: TEOREMA.supportEmail, href: `mailto:${TEOREMA.supportEmail}` },
          { label: "Guarapuava · Paraná", value: "Rua Frei Caneca, 1713 · Santana · CEP 85070-170" },
        ],
        actions: [{ label: "Abrir formulário de contato", href: TEOREMA.demoUrl, external: true }],
      },
    },

    {
      type: "visit",
      id: "visite",
      eyebrow: "Sede principal · Guarapuava/PR",
      heading: "Visite nossa *unidade.*",
      description: "O mapa abaixo já aponta diretamente para a localização da Teorema Sistemas em Guarapuava.",
      card: {
        eyebrow: "Teorema Sistemas",
        title: "Nosso endereço",
        lines: ["Rua Frei Caneca, 1713", "Santana · Guarapuava/PR", "CEP 85070-170"],
        rows: [
          { label: "Telefone:", value: TEOREMA.phoneDisplay },
          { label: "E-mail:", value: TEOREMA.supportEmail },
        ],
        actions: [
          {
            label: "Como chegar",
            href: "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR",
            external: true,
          },
        ],
      },
      map: {
        // Embed desta página (difere do TEOREMA.mapEmbedSrc usado pelas demais).
        embedSrc:
          "https://www.google.com/maps?q=Rua%20Frei%20Caneca%201713%2C%20Santana%2C%20Guarapuava%20PR&z=16&output=embed",
        title: "Mapa da Teorema Sistemas em Guarapuava",
      },
    },
  ],

  footer: {
    description: "Teorema Autorizador · Aprovações corporativas com contexto, análise e decisão no celular.",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Como funciona", href: "#funcionamento" },
      { label: "Telas", href: "#telas" },
      { label: "Apresentação", href: "#apresentacao" },
      { label: "Materiais", href: "#materiais" },
      { label: "Contato", href: TEOREMA.demoUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
