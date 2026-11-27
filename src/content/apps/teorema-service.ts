import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Service — Ordens de Serviço no celular.
 *
 * Source: reference/mobilidade-apps/teorema-service/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/mobilidade/teorema-service/img";
const PRESENTATION_PDF = "/mobilidade/teorema-service/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-service/manual.pdf";
const BLOG_URL =
  "https://teorema.inf.br/blog/service-4-a-ordem-de-servico-acompanhando-sua-equipe-onde-ela-estiver/";
const DOCS_URL = "https://docs.teorema.inf.br/doc/23a93aea-c3f7-11f1-a597-0242ac1a0002";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua%20Frei%20Caneca%2C%201713%2C%20Santana%2C%20Guarapuava%2C%20PR%2C%20Brasil";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Imagem ilustrativa de técnico utilizando aplicativo móvel em ambiente de manutenção",
  width: 1200,
  height: 900,
};

/** The 15 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 15 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} da apresentação Teorema Service`,
  width: 1280,
  height: 720,
}));

const screen = (n: number, title: string): AppImage => ({
  src: `${IMG}/tela-${String(n).padStart(2, "0")}.webp`,
  alt: `Tela real: ${title}`,
  width: 425,
  height: 944,
});

const content: AppLandingContent = {
  meta: {
    slug: "teorema-service",
    name: "Teorema Service",
    title: "Teorema Service | Ordens de Serviço e integração Consulta de Placas no ERP",
    description:
      "Com o Teorema Service, sua equipe consulta, registra e acompanha Ordens de Serviço diretamente no celular — da abertura ao encerramento, com serviços, peças, checklist e assinatura do cliente no mesmo fluxo.",
    ogImage: hero,
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.srv4",
      appStore: "https://apps.apple.com/br/app/teorema-service/id6814622652",
    },
  },

  // Não renderizado: a faixa acima do header da página original ("TECNOLOGIA QUE
  // TRANSFORMA A SUA GESTÃO"). É o slogan do site institucional, só aparece nesta
  // landing, e o Header compartilhado não tem faixa superior.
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
    eyebrow: "Teorema Sistemas · Mobilidade de atendimento",
    headline: "O serviço acontece. *A informação acompanha.*",
    subtitle:
      "Com o **Teorema Service**, sua equipe consulta, registra e acompanha **Ordens de Serviço** diretamente no celular — da abertura ao encerramento, com serviços, peças, checklist e assinatura do cliente no mesmo fluxo.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta ↓", href: "#funcionamento" },
      { label: "Leia o artigo oficial no blog", href: BLOG_URL, external: true },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Disponível no", label: "Google Play" },
      { store: "appStore", eyebrow: "Baixe na", label: "App Store" },
    ],
    chips: ["Ordens de Serviço", "Orçamentos", "Checklist e assinatura", "Atendimento offline"],
    image: hero,
    floatingNote: {
      title: "Atendimento conectado",
      description: "Mais organização da oficina ou do campo até a gestão.",
    },
  },

  sections: [
    {
      type: "features",
      id: "recursos",
      eyebrow: "Funcionalidades do aplicativo",
      heading: "Mais controle no atendimento. *Mais clareza para a gestão.*",
      description:
        "O Teorema Service acompanha a rotina de quem executa serviços, organiza os registros da ordem e facilita a consulta de informações essenciais, conforme as permissões e configurações da empresa.",
      items: [
        {
          tag: "ORDENS",
          title: "Abertura e acompanhamento",
          description: "Crie ordens, consulte os atendimentos e acompanhe situação, cliente, operador e equipamento.",
        },
        {
          tag: "BUSCA",
          title: "Filtros e localização",
          description: "Localize ordens por número, cliente, operador, equipamento, período, situação e status.",
        },
        {
          tag: "EXECUÇÃO",
          title: "Serviços e apontamentos",
          description: "Registre serviços realizados, atualize sua situação e consulte valores, descontos e alterações.",
        },
        {
          tag: "MATERIAIS",
          title: "Peças, itens e lotes",
          description: "Inclua materiais e peças utilizados, informe quantidades e selecione lotes quando necessário.",
        },
        {
          tag: "REGISTROS",
          title: "Checklist, fotos e assinatura",
          description: "Documente a execução com conferências, observações, anexos e assinatura do cliente.",
        },
        {
          tag: "COMERCIAL",
          title: "Orçamentos",
          description: "Organize orçamentos de serviço com cliente, itens, serviços e informações do atendimento.",
        },
      ],
    },

    {
      type: "spotlight",
      id: "consulta-placas",
      eyebrow: "Recurso integrado ao ERP Teorema",
      heading: "Uma placa. *Mais agilidade para o atendimento.*",
      description:
        "A Consulta de Placas é uma integração do **ERP Teorema** que pode apoiar o cadastro de equipamentos e as Ordens de Serviço. Ao informar a placa, o sistema consulta os dados veiculares disponíveis e direciona as informações para os campos configurados pela empresa.",
      images: [
        {
          ...slides[5],
          alt: "Página da apresentação oficial sobre a integração de Consulta de Placas no ERP Teorema",
        },
      ],
      imageSide: "right",
      imageCaption: {
        title: "Consulta de Placas no ERP",
        description: "Veja a integração explicada também na página 6 da apresentação comercial.",
      },
      items: [
        {
          title: "Menos digitação",
          description: "Reduza o preenchimento manual de informações sobre o veículo.",
        },
        {
          title: "Dados organizados",
          description:
            "Informações como marca, modelo, ano e outras características podem ser aproveitadas conforme a disponibilidade da consulta.",
        },
        {
          title: "Cadastro e OS conectados",
          description: "Campos configuráveis no Cadastro de Equipamentos ou na Ordem de Serviço do ERP.",
        },
      ],
      actions: [
        {
          label: "Conheça a Consulta de Placas",
          href: "https://teorema.inf.br/solucoes/consulta-de-placas-integrada-ao-seu-erp-teorema-sistemas/",
          external: true,
        },
      ],
      note: "A Consulta de Placas é uma funcionalidade integrada ao ERP, apresentada como complemento do processo. Não é uma tela nativa do aplicativo Teorema Service.",
    },

    {
      type: "spotlight",
      eyebrow: "Da operação à gestão",
      heading: "O registro acontece *onde o trabalho acontece.*",
      description:
        "A execução do serviço e seu registro podem acontecer lado a lado. A equipe informa o que fez, quais itens utilizou e a situação do atendimento, sem depender de anotações para digitar depois.",
      images: [
        {
          src: `${IMG}/operacao.webp`,
          alt: "Imagem ilustrativa de profissional realizando atendimento com tecnologia móvel",
          width: 1200,
          height: 900,
        },
      ],
      items: [
        {
          title: "Mais organização",
          description: "Clientes, equipamentos, serviços e peças reunidos na mesma Ordem de Serviço.",
        },
        {
          title: "Mais rastreabilidade",
          description: "Checklist, observações, imagens, assinatura e situação ligados ao atendimento.",
        },
        {
          title: "Mais mobilidade",
          description: "Atendimento em oficinas, manutenção de equipamentos, instalações e serviços externos.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Visão geral do processo",
      heading: "Do início ao encerramento. *Um fluxo organizado.*",
      description: "Etapas de utilização documentadas no manual operacional do aplicativo.",
      steps: [
        {
          title: "Acessar",
          description: "Configurar o ambiente, entrar com usuário e senha e selecionar a empresa.",
        },
        {
          title: "Consultar",
          description: "Abrir a lista de OS e localizar atendimentos por busca ou filtros.",
        },
        {
          title: "Abrir OS",
          description: "Informar cliente, operador, equipamento e demais dados da ordem.",
        },
        {
          title: "Executar",
          description: "Adicionar serviços, peças, lotes, observações e anexos.",
        },
        {
          title: "Conferir",
          description: "Preencher checklist, registrar assinatura e revisar o atendimento.",
        },
        {
          title: "Finalizar",
          description: "Atualizar a situação, salvar a OS e sincronizar com o sistema.",
        },
      ],
    },

    {
      type: "screens",
      id: "telas",
      eyebrow: "Telas reais do aplicativo",
      heading: "Conheça o Teorema Service *por dentro.*",
      description:
        "Capturas extraídas do manual operacional, com campos de identificação protegidos. Clique para ampliar e conhecer cada parte do processo.",
      items: [
        {
          title: "Tela inicial",
          description: "Acesso às ordens de serviço e aos orçamentos.",
          image: screen(1, "Tela inicial"),
        },
        {
          title: "Ordens de serviço",
          description: "Consulta, situação e acesso rápido aos atendimentos.",
          image: screen(2, "Ordens de serviço"),
        },
        {
          title: "Abertura da OS",
          description: "Cliente, operador, equipamento e informações da ordem.",
          image: screen(3, "Abertura da OS"),
        },
        {
          title: "Serviços executados",
          description: "Serviços, valores e acompanhamento de execução.",
          image: screen(4, "Serviços executados"),
        },
        {
          title: "Peças e materiais",
          description: "Itens utilizados e registro de valores e quantidades.",
          image: screen(5, "Peças e materiais"),
        },
        {
          title: "Checklist",
          description: "Itens de conferência registrados no atendimento.",
          image: screen(6, "Checklist"),
        },
        {
          title: "Assinatura do cliente",
          description: "Confirmação e registro de assinatura na ordem.",
          image: screen(7, "Assinatura do cliente"),
        },
        {
          title: "Modo offline",
          description: "Download prévio dos dados para trabalhar sem conexão.",
          image: screen(8, "Modo offline"),
        },
        {
          title: "Orçamento",
          description: "Elaboração e registro de orçamento de serviço.",
          image: screen(9, "Orçamento"),
        },
        {
          title: "Situação da OS",
          description: "Acompanhamento das etapas e encerramento.",
          image: screen(10, "Situação da OS"),
        },
      ],
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação comercial",
      heading: "Veja cada etapa do atendimento, mais de perto.",
      description:
        "Explore a apresentação de **15 páginas** do Teorema Service, com telas reais do aplicativo, principais funcionalidades e a Consulta de Placas integrada ao ERP Teorema.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
      note: "Visualize as 15 páginas com as setas. A apresentação também está disponível para download.",
    },

    {
      type: "download",
      id: "downloads",
      eyebrow: "Leve o Service para sua rotina",
      heading: "Seu atendimento mais perto de você. *Baixe o aplicativo.*",
      description:
        "Escolha a loja do seu dispositivo para acessar o aplicativo oficial. A utilização depende do ambiente de integração e dos acessos configurados pela empresa no ERP Teorema.",
      // No original são dois cards (Android / iPhone), cada um com um botão
      // "Baixar no Google Play" / "Baixar na App Store"; aqui o card inteiro é o link.
      badges: [
        {
          store: "googlePlay",
          eyebrow: "Android",
          label: "Teorema Service no Google Play",
          description: "Acesse a loja oficial do Android e instale o aplicativo em seu dispositivo compatível.",
        },
        {
          store: "appStore",
          eyebrow: "iPhone",
          label: "Teorema Service na App Store",
          description:
            "Encontre o aplicativo para iPhone na loja oficial da Apple e siga as orientações da sua empresa para utilizar.",
        },
      ],
    },

    {
      type: "materials",
      id: "materiais",
      eyebrow: "Materiais para conhecer e utilizar",
      heading: "Apresentação e manual. *Tudo em um só lugar.*",
      description: "Acesse materiais comerciais e instruções práticas de uso do aplicativo.",
      items: [
        {
          kind: "presentation",
          eyebrow: "Material comercial",
          title: "Apresentação Teorema Service",
          description:
            "Explore as funcionalidades em 15 páginas, com telas do aplicativo, etapas do atendimento e uma página dedicada à integração de Consulta de Placas no ERP.",
          actions: [{ label: "Baixar apresentação (PDF)", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Guia operacional",
          title: "Manual Teorema Service",
          description:
            "Consulte o passo a passo da configuração, Ordens de Serviço, peças, checklist, assinatura e sincronização.",
          actions: [
            { label: "Baixar manual (PDF)", href: MANUAL_PDF, download: true },
            { label: "Ver na documentação", href: DOCS_URL, external: true },
          ],
        },
      ],
      footerLink: {
        label: "Leia também a matéria oficial sobre o aplicativo no blog Teorema",
        href: BLOG_URL,
        external: true,
      },
    },

    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Dúvidas frequentes",
      heading: "O que você precisa saber sobre o Service.",
      description: "Informações importantes para utilizar o aplicativo na rotina de atendimento.",
      items: [
        {
          question: "O Teorema Service funciona sem internet?",
          answer:
            "Sim. O aplicativo dispõe de uma área para baixar previamente clientes, operadores, equipamentos, serviços, itens, lotes e demais dados necessários. Os registros pendentes podem ser sincronizados quando a conexão retornar.",
        },
        {
          question: "Posso registrar peças e serviços na mesma ordem?",
          answer:
            "Sim. Na Ordem de Serviço é possível incluir serviços, itens e peças. Produtos que controlam lote permitem escolher o lote durante o lançamento.",
        },
        {
          question: "O cliente pode assinar pelo aplicativo?",
          answer:
            "Sim. O manual descreve a coleta e a confirmação de assinatura diretamente na ordem, além de checklist e anexos.",
        },
        {
          question: "O aplicativo também permite orçamentos?",
          answer:
            "Sim. O Teorema Service possui área de orçamento, com listagem, filtros e campos semelhantes aos de Ordem de Serviço.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Teorema Sistemas",
      heading: "Mais informação no atendimento. Mais controle para a sua empresa.",
      description:
        "Conheça o Teorema Service na prática e veja como ele se adapta ao fluxo de Ordens de Serviço da sua operação.",
      actions: [{ label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true }],
    },

    {
      type: "visit",
      id: "visite",
      eyebrow: "Conheça nossa unidade",
      heading: "Estamos em Guarapuava. Atendemos todo o Brasil.",
      description:
        "A equipe Teorema está disponível para apresentar o aplicativo, orientar sobre implantação e esclarecer dúvidas comerciais.",
      card: {
        title: "Teorema Sistemas",
        lines: ["Rua Frei Caneca, 1713 · Santana", "Guarapuava · PR · CEP 85070-170 · Brasil"],
        rows: [
          { label: "Telefone:", value: TEOREMA.phoneDisplay, href: TEOREMA.phoneHref },
          { label: "Contato:", value: "teorema.inf.br/contato", href: TEOREMA.demoUrl },
        ],
        actions: [
          { label: "Fale conosco", href: TEOREMA.demoUrl, external: true },
          { label: "Ver no Google Maps", href: MAPS_URL, external: true },
        ],
      },
      map: {
        // Embed desta página (difere do TEOREMA.mapEmbedSrc usado pelas demais).
        embedSrc:
          "https://www.google.com/maps?q=Teorema%20Sistemas%2C%20Rua%20Frei%20Caneca%2C%201713%2C%20Guarapuava%2C%20PR%2C%20Brasil&z=16&output=embed",
        title: "Localização da Teorema Sistemas em Guarapuava, Paraná",
        link: { label: "Abrir mapa", href: MAPS_URL, external: true },
      },
    },
  ],

  footer: {
    description: "Teorema Service · Material demonstrativo comercial.",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Consulta de Placas", href: "#consulta-placas" },
      { label: "Apresentação", href: "#apresentacao" },
      { label: "Baixar aplicativo", href: "#downloads" },
      { label: "Contato", href: TEOREMA.demoUrl, external: true },
    ],
    copyright: "© {year} Teorema Sistemas.",
  },
};

export default content;
