import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Uptime — apontamento de tempo em OS e OSM.
 *
 * Source: reference/mobilidade-apps/teorema-uptime/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 * On this page "Baixar app" comes before "Telas do app", as on the original.
 */

const IMG = "/mobilidade/teorema-uptime/img";
const PRESENTATION_PDF = "/mobilidade/teorema-uptime/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-uptime/manual.pdf";
const DOCS_URL = "https://docs.teorema.inf.br/doc/a4bcba2a-c3e9-11f1-b20a-0242ac1a0002";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Profissional de manutenção usando o celular em ambiente industrial",
  width: 1080,
  height: 810,
};

/** Real app screens, in the order of the original "Telas" tabs. */
const screen = (n: number, alt: string): AppImage => ({
  src: `${IMG}/tela-0${n}.webp`,
  alt,
  width: 383,
  height: 850,
});

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Teorema Uptime: página ${i + 1} de 14 da apresentação operacional`,
  width: 1162,
  height: 654,
}));

const content: AppLandingContent = {
  meta: {
    slug: "teorema-uptime",
    name: "Teorema Uptime",
    title: "Teorema Uptime | Tempo de serviço, controle na operação",
    description:
      "Com o Teorema Uptime, o operador aponta o tempo de execução de serviços em OS e OSM diretamente no celular. Da abertura ao encerramento, com mais controle e informações organizadas.",
    ogImage: hero,
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.uptime4",
      appStore: "https://apps.apple.com/br/app/teorema-uptime/id6819362555",
    },
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#funcionamento" },
    { label: "Telas do app", href: "#telas" },
    { label: "Baixar app", href: "#downloads" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade para serviços",
    headline: "O serviço acontece. *O tempo é acompanhado.*",
    subtitle:
      "Com o **Teorema Uptime**, o operador aponta o tempo de execução de serviços em **OS e OSM** diretamente no celular. Da abertura ao encerramento, com mais controle e informações organizadas.",
    // The original hero has no store buttons: it links to the download section instead.
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta ↓", href: "#funcionamento" },
      { label: "Ver blog da Teorema", href: TEOREMA.blogUrl, external: true },
      { label: "Baixe o aplicativo para Android ou iPhone", href: "#downloads" },
    ],
    chips: ["Ordens de Serviço", "Controle de tempo", "Operação offline"],
    image: hero,
    imageLabel: { eyebrow: "Tecnologia no local do serviço", title: "Tempo de serviço no celular" },
    floatingNote: {
      title: "Atividade acompanhada",
      description: "Tempo registrado da execução à finalização",
    },
  },

  sections: [
    {
      type: "highlights",
      items: [
        { marker: "OS + OSM", description: "Apontamentos em serviços e manutenção" },
        { marker: "01", description: "Fluxo organizado do início ao encerramento" },
        { marker: "Offline", description: "Registros enviados quando a conexão retornar" },
      ],
    },

    {
      type: "features",
      id: "recursos",
      eyebrow: "Funcionalidades da solução",
      heading: "Mais controle nos serviços. *Mais clareza na gestão.*",
      description:
        "Uma ferramenta para registrar o tempo de execução onde o trabalho acontece, acompanhar as atividades e reduzir a necessidade de anotações manuais.",
      items: [
        {
          title: "OS e OSM em um só app",
          description:
            "Consulte Ordens de Serviço e Ordens de Serviço de Manutenção cadastradas, com documentos organizados por abas.",
        },
        {
          title: "Serviço e operador",
          description: "Escolha o serviço e o colaborador responsável, antes de iniciar o apontamento da atividade.",
        },
        {
          title: "Tempo registrado",
          description:
            "Acompanhe o tempo decorrido e o horário de início de cada atividade com referência ao servidor.",
        },
        {
          title: "Paradas documentadas",
          description: "Informe o motivo da interrupção e inclua uma observação para documentar o ocorrido.",
        },
        {
          title: "Busca e organização",
          description:
            "Localize ordens por número, cliente ou equipamento e acompanhe os apontamentos em andamento.",
        },
        {
          title: "Mesmo sem internet",
          description:
            "Inicie e finalize serviços offline: os dados ficam no aparelho para envio quando a conexão voltar.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Fluxo operacional do Uptime",
      heading: "Da escolha da ordem *à atividade concluída.*",
      description:
        "O fluxo acompanha a rotina de quem executa serviços e manutenção, mantendo cada registro associado à ordem e ao operador.",
      steps: [
        { title: "Acesse", description: "Configure o acesso, faça login e escolha a empresa." },
        { title: "Localize", description: "Encontre a OS ou OSM na lista de documentos abertos." },
        { title: "Selecione", description: "Escolha o serviço e o operador que executarão a atividade." },
        { title: "Inicie", description: "Confira os dados e dê início à contagem do tempo." },
        { title: "Acompanhe", description: "Consulte o tempo decorrido e registre paradas quando necessário." },
        { title: "Conclua", description: "Finalize o apontamento e sincronize os dados com o servidor." },
      ],
    },

    {
      type: "spotlight",
      id: "mobilidade",
      eyebrow: "A informação nasce na operação",
      heading: "Serviço acompanhado *desde o primeiro minuto.*",
      description:
        "O Uptime aproxima a tecnologia da rotina de execução. Em vez de deixar o registro para depois, a equipe seleciona a ordem, indica o serviço e inicia o apontamento no próprio dispositivo.",
      images: [
        {
          src: `${IMG}/operacao.webp`,
          alt: "Técnica usando smartphone para registrar atividades de manutenção",
          width: 1133,
          height: 850,
        },
      ],
      bullets: [
        "Ordens disponíveis na lista, com busca e ordenação.",
        "Confirmação do documento, serviço e operador antes de começar.",
        "Aba de atividades em andamento para acompanhamento.",
        "Encerramento de serviço ou registro de parada com motivo.",
      ],
      actions: [{ label: "Veja as telas reais do aplicativo", href: "#telas" }],
    },

    {
      type: "download",
      id: "downloads",
      eyebrow: "Mobilidade com a Teorema",
      heading: "Teorema Uptime no seu celular. *Baixe aqui e aproveite.*",
      description:
        "Aponte o tempo de serviço em OS e OSM no local da execução. O aplicativo se conecta ao ambiente Teorema e pode ser usado sem internet, com sincronização posterior.",
      badges: [
        { store: "googlePlay", eyebrow: "Disponível no", label: "Google Play" },
        { store: "appStore", eyebrow: "Baixe na", label: "App Store" },
      ],
      images: [
        screen(1, "Tela de OS e OSM do Uptime"),
        screen(3, "Tela de apontamento com tempo decorrido"),
      ],
      note: "Para configurar o acesso, utilize as credenciais e o servidor da sua empresa. A integração depende do ambiente ERP Teorema/Orion habilitado.",
      helpLink: {
        label: "Precisa de ajuda para começar? Fale com a Teorema",
        href: TEOREMA.demoUrl,
        external: true,
      },
    },

    {
      type: "screens",
      id: "telas",
      eyebrow: "Demonstração do aplicativo",
      heading: "Veja o controle do serviço *onde ele acontece.*",
      description:
        "Explore as capturas reais do Manual Teorema Uptime. Toque em cada etapa para visualizar como o operador trabalha no aplicativo.",
      // The four tabs of the original page ("01 · Localizar a ordem", ...); the alt
      // texts are the ones its script sets for each tab.
      items: [
        { title: "Localizar a ordem", image: screen(1, "Lista de ordens de serviço abertas") },
        { title: "Escolher serviço e operador", image: screen(2, "Confirmação de início do apontamento") },
        { title: "Acompanhar o tempo", image: screen(3, "Tempo decorrido no apontamento") },
        { title: "Registrar uma parada", image: screen(4, "Registro de parada com motivo") },
      ],
      note: "Telas extraídas do manual operacional da Teorema, sem simulação de dados.",
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação do aplicativo",
      heading: "Veja cada etapa *mais de perto.*",
      description:
        "Conheça o Teorema Uptime em uma apresentação operacional com 14 páginas, construída com telas reais do aplicativo e o mesmo padrão adotado para o Teorema OT. Use as setas ou os indicadores para navegar.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },

    {
      type: "materials",
      id: "materiais",
      // On the original page these two cards close the presentation section and
      // have no heading of their own.
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação Teorema Uptime",
          title: "Conheça o fluxo completo do app",
          description:
            "14 páginas: acesso, seleção das ordens, serviços, operador, início, tempo decorrido, paradas, finalização e sincronização.",
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Manual operacional",
          title: "Baixe o manual do seu app",
          description:
            "O material operacional reúne orientações detalhadas, passo a passo, para configurar e utilizar os recursos do Uptime.",
          actions: [
            { label: "Baixar manual em PDF", href: MANUAL_PDF, download: true },
            { label: "Consultar manual online", href: DOCS_URL, external: true },
          ],
        },
      ],
      // TODO revisar com marketing: esta nota descreve o HTML original do marketing, que
      // trazia os slides e os PDFs embutidos no próprio arquivo. Aqui os PDFs são arquivos
      // separados e a página inteira depende de internet, então a frase não se aplica mais.
      note: "Os slides e os dois PDFs estão incorporados a este HTML. O manual online e os botões das lojas necessitam de internet.",
      // The blog is linked from the hero on the original page; repeated here with the
      // same label so it sits with the other materials.
      footerLink: { label: "Ver blog da Teorema", href: TEOREMA.blogUrl, external: true },
    },

    {
      type: "features",
      id: "vantagens",
      marker: "check",
      eyebrow: "Tecnologia próxima da operação",
      heading: "Para quem executa. *Para quem acompanha.*",
      description:
        "Uma solução desenvolvida para dar visibilidade ao tempo utilizado nos serviços, apoiar a organização das equipes e manter os apontamentos ligados ao ERP.",
      items: [
        {
          title: "Mais informação",
          description: "Registros por documento, serviço e operador, disponíveis na operação.",
        },
        {
          title: "Mais praticidade",
          description: "O registro acontece no próprio celular, inclusive onde não há conexão.",
        },
        {
          title: "Mais continuidade",
          description: "Os dados que ficaram no aparelho são enviados quando a internet retornar.",
        },
      ],
    },

    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Perguntas frequentes",
      heading: "O Uptime merece *respostas claras.*",
      description: "Informações para conhecer o aplicativo e iniciar a utilização.",
      items: [
        {
          question: "Para que serve o Teorema Uptime?",
          answer:
            "Para registrar e acompanhar o tempo de execução de serviços em Ordens de Serviço (OS) e Ordens de Serviço de Manutenção (OSM).",
        },
        {
          question: "Posso usar o aplicativo sem internet?",
          answer:
            "Sim. O app permite iniciar, finalizar e registrar paradas offline. Os apontamentos ficam no dispositivo e são sincronizados quando a conexão voltar.",
        },
        {
          question: "Como o operador inicia um apontamento?",
          answer:
            "Ele acessa a ordem aberta, seleciona o serviço e o operador, confere os dados e confirma o início.",
        },
        {
          question: "Como são registradas as paradas?",
          answer:
            "A parada encerra o apontamento atual. O operador informa o motivo e pode acrescentar uma observação. Para retomar o serviço, inicia outro apontamento.",
        },
        {
          question: "O aplicativo está disponível para Android e iPhone?",
          answer: "Sim, pelos links oficiais do Google Play e da App Store apresentados nesta página.",
        },
        {
          question: "Preciso ter o ERP Teorema?",
          answer:
            "Sim. O aplicativo foi desenvolvido para clientes do ERP Teorema e precisa de acesso ao servidor Orion da empresa.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Fale com a Teorema Sistemas",
      heading: "Mais tempo para fazer. *Mais controle para evoluir.*",
      description:
        "Conheça o Teorema Uptime e descubra como o acompanhamento do tempo de serviço pode ganhar agilidade e precisão com uma ferramenta feita para a rotina operacional.",
      actions: [
        { label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true },
        { label: "Conheça a Teorema", href: TEOREMA.siteUrl, external: true },
      ],
      contactCard: {
        title: "Estamos prontos para atender",
        rows: [
          { label: "Telefone comercial", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "E-mail de suporte", value: TEOREMA.supportEmail, href: `mailto:${TEOREMA.supportEmail}` },
          { label: "Rua Frei Caneca, 1713 · Santana · CEP 85070-170", value: "Guarapuava · Paraná" },
        ],
        actions: [{ label: "Abrir formulário de contato", href: TEOREMA.demoUrl, external: true }],
      },
    },

    {
      type: "visit",
      id: "visite",
      eyebrow: "Sede principal · Guarapuava/PR",
      heading: "Visite nossa *unidade.*",
      description: "Atendimento próximo, presencial e remoto, com a experiência da equipe Teorema Sistemas.",
      card: {
        eyebrow: "Teorema Sistemas",
        title: "Nosso endereço",
        // On the original page this sentence sits in the map panel, above the map link.
        description: "Abra o mapa para consultar o endereço e planejar sua visita à unidade.",
        lines: ["Rua Frei Caneca, 1713", "Santana · Guarapuava/PR", "CEP 85070-170"],
        rows: [{ label: "Telefone:", value: TEOREMA.phoneDisplay }],
        actions: [{ label: "Como chegar", href: MAPS_URL, external: true }],
      },
      map: {
        // The original page shows a static panel with a link instead of an embedded
        // map; the schema needs an embed, so this uses the shared one (same address).
        embedSrc: TEOREMA.mapEmbedSrc,
        title: "Teorema Sistemas · Guarapuava",
        link: { label: "Abrir localização no Google Maps", href: MAPS_URL, external: true },
      },
    },
  ],

  footer: {
    description: "Teorema Uptime · Apontamento de tempo em Ordens de Serviço e de Manutenção.",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Como funciona", href: "#funcionamento" },
      { label: "Telas", href: "#telas" },
      { label: "Baixar", href: "#downloads" },
      { label: "Apresentação", href: "#apresentacao" },
      { label: "Contato", href: TEOREMA.demoUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
