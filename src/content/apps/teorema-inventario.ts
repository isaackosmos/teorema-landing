import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Inventário — contagem de estoque no celular.
 *
 * Source: reference/mobilidade-apps/teorema-inventario/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 * This page is shorter than the others: no app screens, no FAQ, no carousel
 * and no separate CTA band (the contact card sits beside the map). Add nothing
 * that the original page doesn't have.
 */

const IMG = "/mobilidade/teorema-inventario/img";
const PRESENTATION_PDF = "/mobilidade/teorema-inventario/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-inventario/manual.pdf";
const BLOG_URL = "https://teorema.inf.br/blog/novo-app-inventario-teorema-o-estoque-na-palma-da-mao/";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=br.inf.teorema.inv4";
const APP_STORE_URL = "https://apps.apple.com/br/app/teorema-invent%C3%A1rio/id6814505572";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR";

/** Every illustration of this page is a 1200×675 marketing piece. */
const image = (name: string, alt: string): AppImage => ({
  src: `${IMG}/${name}.webp`,
  alt,
  width: 1200,
  height: 675,
});

const hero = image("hero", "Teorema Inventário em operação no estoque");

const content: AppLandingContent = {
  meta: {
    slug: "teorema-inventario",
    name: "Teorema Inventário",
    title: "Teorema Inventário | Estoque na palma da mão",
    description:
      "Com o Teorema Inventário, a contagem sai do papel e vai direto para a operação. Localize produtos, leia códigos, conte quantidades, trabalhe com lotes e sincronize tudo com o ERP — inclusive quando a internet falha.",
    ogImage: hero,
    stores: { googlePlay: GOOGLE_PLAY_URL, appStore: APP_STORE_URL },
  },

  nav: [
    { label: "Solução", href: "#solucao" },
    { label: "Benefícios", href: "#beneficios" },
    { label: "Materiais", href: "#materiais" },
    { label: "Contato", href: "#visite" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade para estoque",
    headline: "O inventário acontece *onde o estoque está.*",
    subtitle:
      "Com o **Teorema Inventário**, a contagem sai do papel e vai direto para a operação. Localize produtos, leia códigos, conte quantidades, trabalhe com lotes e sincronize tudo com o ERP — inclusive quando a internet falha.",
    actions: [
      { label: "Conheça a solução", href: "#materiais" },
      { label: "Ler artigo no blog", href: BLOG_URL, external: true },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Baixar aplicativo", label: "Google Play", description: "Android" },
      { store: "appStore", eyebrow: "Baixar aplicativo", label: "App Store", description: "iPhone" },
    ],
    chips: [
      "Leitura por câmera, código e busca",
      "Inventário com ou sem espelho",
      "Sincronização automática com o ERP",
      "Contagem offline com segurança",
    ],
    image: hero,
    floatingNote: {
      title: "Mais mobilidade",
      description: "O sistema vai até o local do estoque, reduz redigitação e aproxima o estoque físico do ERP.",
    },
  },

  sections: [
    {
      type: "spotlight",
      id: "solucao",
      eyebrow: "Flexível no dia a dia",
      heading: "O aplicativo *acompanha* a operação.",
      description:
        "No inventário com espelho, os itens previstos no ERP aparecem como pendentes para conferência. No inventário sem espelho, o operador encontra produtos e inclui itens durante a própria contagem. A lógica se adapta à rotina da empresa, e não o contrário.",
      images: [image("operacao", "O inventário se adapta à operação")],
      itemMarker: "number",
      items: [
        {
          title: "Encontre o produto do seu jeito",
          description:
            "Use a câmera do celular, leitor de coletor, digitação do código, lista de itens pendentes ou busca no cadastro.",
        },
        {
          title: "Apontou? Atualizou.",
          description:
            "Informe a quantidade e escolha se deseja substituir a contagem anterior, acumular a nova leitura ou usar o modo “Sempre 1”.",
        },
        {
          title: "Lotes e histórico",
          description:
            "Distribua quantidades por lote, identifique vencimentos e corrija leituras específicas sem refazer todo o trabalho.",
        },
      ],
    },

    {
      type: "features",
      id: "beneficios",
      // Plain cards on the original page: no numbers, no icons.
      marker: "none",
      eyebrow: "Benefícios práticos",
      heading: "Mais agilidade, mais controle e *menos retrabalho.*",
      description:
        "O Teorema Inventário foi pensado para simplificar conferências em depósitos, galpões, câmaras frias, áreas rurais e qualquer ambiente em que a mobilidade faça diferença.",
      items: [
        {
          title: "Integração direta com o ERP",
          description:
            "O operador usa o mesmo usuário do ERP, escolhe a empresa e acessa os inventários disponíveis para contagem sem depender de planilhas paralelas.",
        },
        {
          title: "Mais de um operador ao mesmo tempo",
          description:
            "Várias pessoas podem trabalhar em paralelo. O aplicativo avisa se outro operador já contou o item e mantém o total acumulado organizado.",
        },
        {
          title: "Menos erro de transcrição",
          description:
            "A informação nasce no local onde o produto está. Isso reduz papel, redigitação, deslocamentos até o computador e divergências.",
        },
      ],
    },

    // Second half of the original "Benefícios" section.
    {
      type: "spotlight",
      eyebrow: "Continuidade operacional",
      heading: "Sem internet? *A contagem continua.*",
      description:
        "Antes de iniciar o trabalho, a opção **Sincronizar Agora** baixa os itens, lotes e inventários necessários para o aparelho. Depois disso, o operador pode seguir com a conferência mesmo sem sinal.",
      images: [image("offline", "Sem internet a contagem continua")],
      items: [
        {
          title: "Offline de verdade",
          description:
            "É possível abrir inventários, localizar produtos, ler códigos, contar itens, trabalhar com lotes e corrigir informações sem conexão.",
        },
        {
          title: "Sincronização segura",
          description:
            "Quando a internet retorna, os dados são enviados automaticamente ao ERP. O aplicativo só considera a informação transmitida após a confirmação do sistema.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Resumo do processo",
      heading: "Do estoque para o ERP, *sem complicação.*",
      description:
        "Uma jornada simples para manter o inventário em movimento, com informações organizadas e prontas para análise.",
      steps: [
        {
          title: "Selecionar inventário",
          description: "O operador entra com o usuário do ERP, escolhe a empresa e acessa os inventários disponíveis.",
        },
        {
          title: "Localizar produto",
          description:
            "Encontre o item por código, câmera, lista, busca ou coletor. Em inventários sem espelho, novos itens podem ser incluídos.",
        },
        {
          title: "Contar e conferir",
          description:
            "Informe quantidade, distribua por lote quando necessário e aproveite recursos como histórico, acumular ou substituir contagens.",
        },
        {
          title: "Sincronizar",
          description:
            "Com internet, o envio ao ERP acontece automaticamente. Sem internet, o trabalho segue e sincroniza assim que a conexão voltar.",
        },
      ],
    },

    {
      type: "materials",
      id: "materiais",
      // The original section is three cards beside a picture, with no heading of
      // its own.
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação comercial",
          title: "Veja cada etapa mais de perto.",
          description:
            "Baixe a apresentação comercial do Teorema Inventário com o fluxo completo do aplicativo, benefícios operacionais e visão geral da solução.",
          // The picture the original page shows beside the three cards.
          image: image(
            "materiais",
            "Inventário no armazém com conferência e leitura de códigos pelo celular, imagem ilustrativa",
          ),
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Manual operacional",
          title: "Manual oficial do aplicativo",
          description:
            "Acesse o manual com as telas reais do app e instruções de uso. Os dados sensíveis foram protegidos para compartilhamento.",
          actions: [{ label: "Baixar manual em PDF", href: MANUAL_PDF, download: true }],
        },
        {
          kind: "blog",
          eyebrow: "Material complementar",
          title: "Artigo do blog e links de download",
          description:
            "Quer explorar mais? Use os atalhos para abrir o artigo do blog e instalar o aplicativo diretamente pela loja do seu dispositivo.",
          actions: [
            { label: "Ler artigo no blog", href: BLOG_URL, external: true },
            { label: "Google Play", href: GOOGLE_PLAY_URL, external: true },
            { label: "App Store", href: APP_STORE_URL, external: true },
          ],
        },
      ],
    },

    {
      type: "visit",
      id: "visite",
      // The original closes with a contact card beside the map and no section
      // heading: everything is in the card.
      card: {
        eyebrow: "Teorema Sistemas · Guarapuava",
        title: "Fale com a equipe",
        description:
          "Se quiser entender como o Teorema Inventário se encaixa na sua operação, nosso time pode apresentar o fluxo, os recursos do aplicativo e a integração com o ERP.",
        rows: [
          { label: "Telefone / WhatsApp:", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "Endereço:", value: "Rua Frei Caneca, 1713 · Santana · Guarapuava/PR · CEP 85070-170" },
          { label: "Contato comercial:", value: "teorema.inf.br/contato", href: TEOREMA.demoUrl },
        ],
        actions: [
          { label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true },
          { label: "Como chegar", href: MAPS_URL, external: true },
        ],
      },
      map: {
        embedSrc: TEOREMA.mapEmbedSrc,
        title: "Mapa da Teorema Sistemas",
        link: { label: "Abrir localização no Google Maps", href: MAPS_URL, external: true },
      },
    },
  ],

  footer: {
    description:
      "Teorema Inventário · Landing page comercial com links de download, apresentação em PDF, manual e acesso ao artigo oficial do blog.",
    links: [
      // "#topo" on the original page; this page has no such anchor, and "#" scrolls to the top.
      { label: "Voltar ao topo", href: "#" },
      { label: "Materiais do aplicativo", href: "#materiais" },
      { label: "teorema.inf.br", href: TEOREMA.siteUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
