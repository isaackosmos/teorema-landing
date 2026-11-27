import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema OP — Ordem de Produção. Reference content file for the app
 * landings: copy it when filling in another app.
 *
 * Source: reference/mobilidade-apps/teorema-op/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/mobilidade/teorema-op/img";
const PRESENTATION_PDF = "/mobilidade/teorema-op/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-op/manual.pdf";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Imagem ilustrativa de profissional no chão de fábrica utilizando o celular para acompanhar a produção",
  width: 1350,
  height: 760,
};

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de 14 da apresentação Teorema OP`,
  width: 1268,
  height: 713,
}));

const screenAlt = (title: string) => `Tela real do Teorema OP: ${title}, com dados de identificação protegidos`;

const content: AppLandingContent = {
  meta: {
    slug: "teorema-op",
    name: "Teorema OP",
    title: "Teorema OP | A produção conectada à gestão",
    description:
      "Com o Teorema OP – Ordem de Produção, sua equipe acompanha as ordens diretamente no celular, aponta quantidades, registra consumo, paradas e ocorrências e movimenta estoque. Mais informação do chão de fábrica até a gestão.",
    ogImage: hero,
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.op2",
      appStore: "https://apps.apple.com/br/app/teorema-op/id6814574472",
    },
  },

  nav: [
    { label: "Recursos", href: "#recursos" },
    { label: "Como funciona", href: "#funcionamento" },
    { label: "Telas do app", href: "#telas" },
    { label: "Apresentação", href: "#apresentacao" },
    { label: "Baixar app", href: "#downloads" },
    { label: "Contato", href: "#contato" },
  ],
  headerCta: DEMO_CTA,

  hero: {
    eyebrow: "Teorema Sistemas · Mobilidade industrial",
    headline: "A produção acontece. *O controle acompanha.*",
    subtitle:
      "Com o **Teorema OP – Ordem de Produção**, sua equipe acompanha as ordens diretamente no celular, aponta quantidades, registra consumo, paradas e ocorrências e movimenta estoque. Mais informação do chão de fábrica até a gestão.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta ↓", href: "#funcionamento" },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Disponível no", label: "Google Play" },
      { store: "appStore", eyebrow: "Baixe na", label: "App Store" },
    ],
    chips: ["Ordens por processo", "Apontamento de produção", "Consumo e paradas", "Transferência de estoque"],
    image: hero,
    phone: {
      src: `${IMG}/hero-tela.webp`,
      alt: "Tela real do Teorema OP com ordem de produção em andamento, dados protegidos",
      width: 420,
      height: 820,
    },
    floatingNote: {
      title: "Apontamentos junto à operação",
      description: "Mais visibilidade sobre produção, materiais e ocorrências.",
    },
  },

  sections: [
    {
      type: "highlights",
      items: [
        // TODO revisar com marketing: as três descrições abaixo vieram copiadas da
        // página do Consulta Preços e não descrevem o Teorema OP. Os títulos estão certos.
        { marker: "01", title: "Mais visibilidade", description: "Nome, referência, código ou leitura." },
        { marker: "02", title: "Mais organização", description: "Preço, oferta, estoque e validade." },
        { marker: "03", title: "Mais controle", description: "Use dados previamente baixados sem sinal." },
      ],
    },

    {
      type: "features",
      id: "recursos",
      eyebrow: "Funcionalidades do Teorema OP",
      heading: "Mais controle na produção. *Mais clareza na operação.*",
      description:
        "Uma solução para conectar o registro da produção, o uso dos materiais e a movimentação do estoque à rotina de quem está na fábrica.",
      items: [
        {
          title: "Ordens por processo",
          description:
            "Selecione o setor e encontre ordens de produção por número, item ou cliente, com filtros por situação.",
        },
        {
          title: "Início e acompanhamento",
          description:
            "Informe máquina, jornada, fase e status; acompanhe o total produzido e a diferença durante a execução.",
        },
        {
          title: "Apontamento de produção",
          description: "Registre quantidades produzidas e gere lotes para os itens que utilizam controle por lote.",
        },
        {
          title: "Materiais e composição",
          description: "Aponte consumo, compare necessidade e utilização e ajuste a composição quando necessário.",
        },
        {
          title: "Ocorrências na fábrica",
          description: "Registre paradas de máquinas com motivo, serviços, perdas e quebras durante a execução.",
        },
        {
          title: "Movimentação de estoque",
          description: "Crie transferências, inclua itens, confira origem e destino e libere a movimentação no sistema.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Como funciona",
      heading: "Do início da ordem ao estoque, *etapa por etapa.*",
      description:
        "O processo é direto: selecione a ordem, acompanhe sua execução, registre consumo e ocorrências, finalize e movimente os produtos quando necessário.",
      steps: [
        {
          title: "Escolha o processo",
          description: "Selecione o setor produtivo e localize a Ordem de Produção no ERP.",
        },
        {
          title: "Inicie a OP",
          description: "Confira os dados, informe máquina, jornada, fase e status e inicie a produção.",
        },
        {
          title: "Registre a execução",
          description: "Apontamento de quantidade produzida, lotes e consumo dos materiais.",
        },
        {
          title: "Controle ocorrências",
          description: "Registre paradas de máquina, serviços, perdas e quebras na ordem.",
        },
        {
          title: "Finalize e movimente",
          description: "Conclua a OP e, na área de transferências, registre e libere movimentações de estoque.",
        },
      ],
    },

    {
      type: "screens",
      id: "telas",
      eyebrow: "Telas reais do aplicativo",
      heading: "Veja como o *Teorema OP* trabalha na prática.",
      description:
        "Telas reais do aplicativo, extraídas do manual. Informações de identificação e configuração foram protegidas nas capturas exibidas.",
      items: [
        {
          title: "Localize a ordem",
          description: "Consulte as OPs por processo e identifique rapidamente o que está pendente, em produção ou parado.",
          image: { src: `${IMG}/tela-01.webp`, alt: screenAlt("Localize a ordem"), width: 425, height: 810 },
        },
        {
          title: "Acompanhe a execução",
          description: "Confira quantidade prevista, total produzido, diferença e ações disponíveis para a OP.",
          image: { src: `${IMG}/tela-02.webp`, alt: screenAlt("Acompanhe a execução"), width: 425, height: 790 },
        },
        {
          title: "Registre o andamento",
          description: "Acompanhe a produção em execução e acesse entrada, consumo, parada e finalização.",
          image: { src: `${IMG}/tela-03.webp`, alt: screenAlt("Registre o andamento"), width: 425, height: 830 },
        },
        {
          title: "Controle os materiais",
          description: "Revise os itens da composição e ajuste quantidades utilizadas conforme o processo.",
          image: { src: `${IMG}/tela-04.webp`, alt: screenAlt("Controle os materiais"), width: 425, height: 760 },
        },
        {
          title: "Registre ocorrências",
          description: "Informe a perda ou quebra, o motivo e as evidências quando necessárias.",
          image: { src: `${IMG}/tela-05.webp`, alt: screenAlt("Registre ocorrências"), width: 425, height: 780 },
        },
        {
          title: "Transfira o estoque",
          description: "Consulte o documento de transferência e libere a efetivação do movimento.",
          image: { src: `${IMG}/tela-06.webp`, alt: screenAlt("Transfira o estoque"), width: 425, height: 830 },
        },
      ],
    },

    {
      type: "spotlight",
      eyebrow: "Da operação à gestão",
      heading: "O registro acontece *onde a produção acontece.*",
      description:
        "Com o Teorema OP, o acompanhamento da produção e do estoque faz parte da rotina da fábrica. A equipe registra as operações pelo celular e a gestão passa a contar com informações mais organizadas para acompanhar o processo.",
      images: [
        {
          src: `${IMG}/operacao.webp`,
          alt: "Profissional no chão de fábrica consultando o Teorema OP pelo celular, em ambiente de produção",
          width: 683,
          height: 694,
        },
      ],
      items: [
        {
          title: "Apontamento de quantidades",
          description: "Registre entradas da produção e acompanhe a evolução da OP.",
        },
        {
          title: "Consumo e ocorrências",
          description: "Informe utilização de materiais, paradas, perdas e quebras.",
        },
        {
          title: "Transferência de estoque",
          description: "Crie, confira e libere transferências com os itens envolvidos.",
        },
      ],
      note: "O acesso às funcionalidades depende das permissões, dos processos e das configurações da empresa no ERP Teorema.",
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação interativa",
      heading: "Conheça cada etapa *mais de perto.*",
      description:
        "A apresentação de 14 páginas segue o padrão do OT, Uptime, Autorizador e Teorema OP, mostrando as principais etapas de produção e estoque com telas reais do aplicativo.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },

    {
      type: "download",
      id: "downloads",
      eyebrow: "Baixe o seu aplicativo",
      heading: "Teorema OP *no seu celular.*",
      description:
        "Baixe a versão oficial para Android ou iPhone. Para utilizar o aplicativo, sua empresa precisa ter acesso e permissões configurados no ERP Teorema.",
      card: {
        eyebrow: "Google Play e App Store",
        title: "Mais informação e controle na palma da mão.",
        description:
          "Apontamentos da produção, consumo, ocorrências e movimentação de estoque com a praticidade do celular.",
      },
      badges: [
        { store: "googlePlay", eyebrow: "Baixar no Android", label: "Google Play" },
        { store: "appStore", eyebrow: "Baixar no iPhone", label: "App Store" },
      ],
      gettingStarted: {
        eyebrow: "Como começar",
        title: "Do primeiro acesso à primeira ordem.",
        description:
          "Após instalar, informe a identificação da empresa, configure o servidor, entre com suas credenciais e escolha a empresa e o processo de produção.",
        steps: [
          {
            title: "Instale o aplicativo oficial",
            description: "Utilize Google Play ou App Store para baixar a versão atual.",
          },
          {
            title: "Configure seu acesso",
            description: "Informe a empresa e o servidor fornecidos pelo responsável pelo ERP.",
          },
          {
            title: "Abra a Ordem de Produção",
            description: "Escolha o processo produtivo e comece os apontamentos autorizados.",
          },
        ],
      },
      note: "Uso destinado a empresas com ERP Teorema e permissões correspondentes. Funcionalidades e disponibilidade dependem da configuração contratada.",
    },

    {
      type: "materials",
      id: "materiais",
      eyebrow: "Material para conhecer e usar",
      heading: "Apresentação e *manual operacional* no mesmo lugar.",
      description:
        "Acesse a apresentação comercial e um manual operacional com dados de identificação protegidos, para acompanhar as etapas e apoiar equipes e implantação.",
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação · 14 páginas",
          title: "Apresentação Teorema OP em PDF",
          description:
            "14 páginas com o fluxo de produção: primeiro acesso, OPs, apontamentos, consumo, paradas, perdas, finalização e transferências.",
          image: { ...slides[0], alt: "Capa da apresentação Teorema OP" },
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Manual operacional",
          title: "Baixe o manual do seu app",
          description:
            "Manual operacional baseado no documento fornecido, com telas e orientações de uso. Capturas contendo informações de identificação foram substituídas por versões protegidas.",
          image: { ...slides[2], alt: "Prévia da apresentação Teorema OP com telas reais" },
          actions: [{ label: "Baixar manual em PDF", href: MANUAL_PDF, download: true }],
        },
      ],
    },

    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Perguntas frequentes",
      heading: "Respostas diretas para usar o *Teorema OP.*",
      description: "Um resumo direto dos pontos mais importantes do aplicativo.",
      items: [
        {
          question: "Para que serve o Teorema OP?",
          answer:
            "Para acompanhar e apontar Ordens de Produção diretamente pelo celular, registrando quantidade produzida, consumo de materiais, paradas, perdas, quebras e serviços.",
        },
        {
          question: "Como encontro uma Ordem de Produção?",
          answer:
            "Selecione o setor e pesquise por número da OP, item ou cliente. A lista também possui filtros por situação, incluindo pendente, em produção e parada.",
        },
        {
          question: "É possível registrar o consumo de materiais?",
          answer:
            "Sim. O app permite apontar consumo dos itens da composição, conferir quantidades e ajustar materiais conforme as opções disponíveis no processo.",
        },
        {
          question: "Como registrar paradas ou perdas?",
          answer:
            "Em uma OP, registre uma parada de máquina selecionando o motivo. Também existem recursos para perdas e quebras, com informação de quantidade, motivo e fotos.",
        },
        {
          question: "O Teorema OP faz transferências de estoque?",
          answer:
            "Sim. O módulo permite criar transferências, incluir itens, verificar origem e destino e liberar a movimentação.",
        },
        {
          question: "Onde baixo o aplicativo?",
          answer:
            "Utilize os links oficiais do Google Play e da App Store nesta página. O acesso requer configuração da empresa e autorização no ERP Teorema.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Fale com a Teorema Sistemas",
      heading: "Produção mais conectada. *Gestão com mais informação.*",
      description:
        "Conheça o Teorema OP e descubra como registrar a produção e as movimentações de estoque de forma mais prática no dia a dia da sua equipe.",
      actions: [
        { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
        { label: "Fale pelo WhatsApp", href: TEOREMA.whatsappLink, external: true },
      ],
      contactCard: {
        title: "Estamos prontos para atender.",
        rows: [
          { label: "Telefone / WhatsApp", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "Sede Teorema", value: "Rua Frei Caneca, 1713 · Santana · Guarapuava/PR" },
          { label: "Atendimento comercial", value: "teorema.inf.br/contato", href: TEOREMA.demoUrl },
        ],
        actions: [{ label: "Agende uma demonstração", href: TEOREMA.demoUrl, external: true }],
      },
    },

    {
      type: "visit",
      id: "visite",
      eyebrow: "Teorema Sistemas · Guarapuava/PR",
      heading: "Visite *nossa unidade.*",
      description:
        "Uma equipe próxima de você, com atendimento especializado e suporte à implantação de suas soluções.",
      card: {
        eyebrow: "Sede principal",
        title: "Teorema Sistemas",
        lines: ["Rua Frei Caneca, 1713", "Santana · Guarapuava/PR", "CEP 85070-170"],
        rows: [{ label: "Telefone:", value: TEOREMA.phoneDisplay }],
        actions: [
          {
            label: "Como chegar",
            href: "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%20Guarapuava%20PR",
            external: true,
          },
        ],
      },
      map: {
        embedSrc: TEOREMA.mapEmbedSrc,
        title: "Mapa da sede da Teorema Sistemas em Guarapuava",
        link: {
          label: "Abrir localização no Google Maps",
          href: "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%201713%2C%20Santana%2C%20Guarapuava%2C%20PR%2C%20Brasil",
          external: true,
        },
      },
    },
  ],

  footer: {
    description:
      "Teorema OP – Ordem de Produção · Apontamentos, consumo, paradas, perdas e transferências de estoque. Fotos promocionais ilustrativas; telas do app do manual com dados protegidos.",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Como funciona", href: "#funcionamento" },
      { label: "Telas", href: "#telas" },
      { label: "Apresentação", href: "#apresentacao" },
      { label: "Baixar app", href: "#downloads" },
      { label: "Manual", href: "#materiais" },
      { label: "Contato", href: "#contato" },
    ],
    copyright: "© {year} Teorema Sistemas · (42) 3035-4030",
  },
};

export default content;
