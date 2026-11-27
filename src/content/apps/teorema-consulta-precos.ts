import { DEMO_CTA, TEOREMA } from "./shared";
import type { AppImage, AppLandingContent } from "./types";

/**
 * Teorema Consulta Preços — preços, ofertas e estoque no celular.
 *
 * Source: reference/mobilidade-apps/teorema-consulta-precos/content.md + links.json.
 * The copy is marketing's — reword nothing; only regroup it into sections.
 */

const IMG = "/mobilidade/teorema-consulta-precos/img";
const PRESENTATION_PDF = "/mobilidade/teorema-consulta-precos/apresentacao.pdf";
const MANUAL_PDF = "/mobilidade/teorema-consulta-precos/manual.pdf";

const hero: AppImage = {
  src: `${IMG}/hero.webp`,
  alt: "Profissional na loja consultando produtos pelo celular; imagem ilustrativa",
  width: 1300,
  height: 732,
};

/** The 14 pages of the presentation, in order. */
const slides: AppImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `${IMG}/slide-${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Página ${i + 1} de 14 da apresentação Teorema Consulta Preços`,
  width: 1248,
  height: 702,
}));

const screen = (n: number, alt: string): AppImage => ({
  src: `${IMG}/tela-${String(n).padStart(2, "0")}.webp`,
  alt,
  width: 425,
  height: 944,
});

const content: AppLandingContent = {
  meta: {
    slug: "teorema-consulta-precos",
    name: "Teorema Consulta Preços",
    title: "Teorema Consulta Preços | Preços, ofertas e estoque na palma da mão",
    description:
      "Com o Teorema Consulta Preços, sua equipe encontra produtos, confere preços, ofertas e disponibilidade de estoque diretamente no celular. Menos deslocamentos, mais informação e agilidade na operação.",
    ogImage: hero,
    stores: {
      googlePlay: "https://play.google.com/store/apps/details?id=br.inf.teorema.consultaprecos",
      appStore: "https://apps.apple.com/br/app/teorema-consulta-precos/id6820999048",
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
    eyebrow: "Teorema Sistemas · Mobilidade comercial",
    headline: "O preço certo. *Na palma da sua mão.*",
    subtitle:
      "Com o **Teorema Consulta Preços**, sua equipe encontra produtos, confere preços, ofertas e disponibilidade de estoque diretamente no celular. Menos deslocamentos, mais informação e agilidade na operação.",
    actions: [
      { label: "Solicitar demonstração", href: TEOREMA.demoUrl, external: true },
      { label: "Conheça a ferramenta ↓", href: "#funcionamento" },
    ],
    storeBadges: [
      { store: "googlePlay", eyebrow: "Disponível no", label: "Google Play" },
      { store: "appStore", eyebrow: "Baixe na", label: "App Store" },
    ],
    chips: ["Busca por código", "Ofertas e estoque", "Consulta offline", "Etiquetas de preço"],
    image: hero,
    // Mesma captura da segunda tela da galeria ("Preço e disponibilidade").
    phone: screen(2, "Tela real de consulta de produto"),
    floatingNote: {
      title: "Informação no corredor da loja",
      description: "Preços, ofertas e estoque quando você precisa.",
    },
  },

  sections: [
    {
      type: "highlights",
      items: [
        { marker: "01", title: "Consulte rapidamente", description: "Nome, referência, código ou leitura." },
        { marker: "02", title: "Compare informações", description: "Preço, oferta, estoque e validade." },
        { marker: "03", title: "Continue em movimento", description: "Use dados previamente baixados sem sinal." },
      ],
    },

    {
      type: "features",
      id: "recursos",
      eyebrow: "Funcionalidades da solução",
      heading: "Mais agilidade na consulta. *Mais confiança* na informação.",
      description:
        "Um aplicativo para facilitar a rotina de quem atende clientes, confere mercadorias e precisa consultar informações comerciais no momento da operação.",
      items: [
        {
          title: "Busca inteligente",
          description: "Pesquise produtos por descrição, referência ou código, com palavras em qualquer ordem.",
        },
        {
          title: "Leitura pela câmera",
          description: "Aponte a câmera para o código de barras e abra diretamente os dados do item.",
        },
        {
          title: "Preços e ofertas",
          description: "Veja o preço de venda, valores promocionais, preço anterior e validade da oferta.",
        },
        {
          title: "Estoque disponível",
          description: "Consulte quantidades em estoque, reservadas e disponíveis, conforme a configuração.",
        },
        {
          title: "Alterações de preços",
          description: "Localize produtos novos, preços modificados e ofertas iniciadas ou encerradas por período.",
        },
        {
          title: "Etiquetas e modo offline",
          description:
            "Consulte dados baixados sem conexão e acesse recursos de impressão de etiquetas quando habilitados.",
        },
      ],
    },

    {
      type: "steps",
      id: "funcionamento",
      eyebrow: "Como funciona",
      heading: "Da busca à informação, *em poucos passos.*",
      description:
        "O fluxo é direto e pensado para acompanhar a rotina da loja. Consulte um item e siga trabalhando sem precisar voltar ao computador.",
      steps: [
        {
          title: "Acesse o aplicativo",
          description: "Identifique a empresa, configure o servidor e entre com suas credenciais.",
        },
        {
          title: "Escolha a consulta",
          description: "Abra a opção Consultar preços na tela inicial.",
        },
        {
          title: "Localize o produto",
          description: "Busque por nome, referência, código ou leia o código de barras.",
        },
        {
          title: "Confira os dados",
          description: "Visualize preço, oferta, informações do item e estoque.",
        },
        {
          title: "Continue a operação",
          description: "Consulte mais itens, acompanhe preços alterados ou imprima etiquetas.",
        },
      ],
    },

    {
      type: "screens",
      id: "telas",
      eyebrow: "Telas reais do aplicativo",
      heading: "Veja na prática como o *Consulta Preços* trabalha.",
      description:
        "Capturas do manual com dados de demonstração. A identificação de usuários e informações de acesso foram protegidas quando necessário.",
      items: [
        {
          title: "Encontre o produto",
          description: "Resultados de pesquisa organizados para escolher o item correto.",
          image: screen(1, "Busca de produtos por nome ou referência"),
        },
        {
          title: "Preço e disponibilidade",
          description: "Detalhes do produto, oferta válida e quantidades em estoque.",
          image: screen(2, "Preço, oferta e estoque na tela de produto"),
        },
        {
          title: "Preços alterados",
          description: "Consulte mudanças e ofertas por períodos como hoje, ontem, 7 ou 30 dias.",
          image: screen(3, "Lista de preços alterados"),
        },
        {
          title: "Opções personalizáveis",
          description: "Configure imagens, apresentação de estoque, consulta offline e etiquetas.",
          image: screen(4, "Configurações do aplicativo"),
        },
      ],
    },

    {
      type: "spotlight",
      eyebrow: "Mobilidade que facilita",
      heading: "Da gôndola ao estoque, *sem complicar.*",
      description:
        "Com internet, o aplicativo consulta os dados do servidor no momento da pesquisa. Sem conexão, apresenta as informações previamente baixadas para que o trabalho possa continuar.",
      // A página original reutiliza aqui a foto do hero, com outro alt.
      images: [{ ...hero, alt: "Atendimento no ponto de venda com celular" }],
      items: [
        {
          title: "Consulta online",
          description: "Acesse informações de preço, ofertas e estoque atualizadas no servidor.",
        },
        {
          title: "Consulta offline",
          description: "Trabalhe com os dados armazenados no aparelho e atualize-os quando houver conexão.",
        },
        {
          title: "Etiquetas integradas",
          description: "Quando a empresa possui impressão configurada, a rotina de etiquetas fica mais prática.",
        },
      ],
      note: "Importante: no modo offline, os valores são os da última atualização dos dados guardados no celular e podem não refletir mudanças recentes.",
    },

    {
      type: "presentation",
      id: "apresentacao",
      eyebrow: "Apresentação interativa",
      heading: "Conheça cada etapa *mais de perto.*",
      // TODO revisar com marketing: "no mesmo padrão aprovado para OT, Uptime e Autorizador"
      // parece observação interna de produção, não texto para o visitante.
      description:
        "Apresentação de 14 páginas no mesmo padrão aprovado para OT, Uptime e Autorizador, com as telas originais do aplicativo e explicações diretas.",
      slides,
      pdf: { label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true },
    },

    {
      type: "download",
      id: "downloads",
      eyebrow: "Baixe o seu aplicativo",
      heading: "Teorema Consulta Preços *no seu celular.*",
      description:
        "Escolha a loja do seu aparelho e baixe a versão oficial. A utilização depende de acesso autorizado à infraestrutura do ERP Teorema.",
      card: {
        eyebrow: "Google Play e App Store",
        title: "Informação na palma da mão. Acesse agora.",
        description:
          "Praticidade na consulta de preços e estoque para equipes que trabalham diretamente com os produtos.",
      },
      badges: [
        { store: "googlePlay", eyebrow: "Baixar no Android", label: "Google Play" },
        { store: "appStore", eyebrow: "Baixar no iPhone", label: "App Store" },
      ],
      gettingStarted: {
        eyebrow: "Como começar",
        title: "Da instalação à primeira consulta.",
        description:
          "Instale o aplicativo na loja oficial, informe a identificação da empresa e o servidor, utilize o login fornecido e escolha a empresa para começar.",
        steps: [
          {
            title: "Instale pela loja oficial",
            description: "Utilize os botões Google Play ou App Store.",
          },
          {
            title: "Configure seu acesso",
            description: "Os dados de servidor e usuário devem ser obtidos com a sua empresa.",
          },
          {
            title: "Consulte os produtos",
            description: "Abra Consultar preços e encontre informações de produtos e estoque.",
          },
        ],
      },
      note: "Aplicativo voltado a clientes do ERP Teorema, com acesso dependente do servidor Orion e das permissões da empresa.",
    },

    {
      type: "materials",
      id: "materiais",
      eyebrow: "Material para conhecer e usar",
      heading: "Apresentação e *manual operacional* no mesmo lugar.",
      description:
        "Materiais para acompanhar cada etapa da ferramenta e compartilhar com usuários, equipes comerciais e responsáveis pela implantação.",
      items: [
        {
          kind: "presentation",
          eyebrow: "Apresentação · 14 páginas",
          title: "Conheça a ferramenta em PDF",
          description:
            "Apresentação ilustrada com o fluxo de primeiro acesso, consultas, leitura de código, estoque, ofertas e etiquetas.",
          image: { ...slides[0], alt: "Capa da apresentação Teorema Consulta Preços" },
          actions: [{ label: "Baixar apresentação em PDF", href: PRESENTATION_PDF, download: true }],
        },
        {
          kind: "manual",
          eyebrow: "Manual operacional",
          title: "Baixe o manual do seu app",
          description:
            "O manual detalha a configuração, as consultas, os recursos e os passos do aplicativo. Os dados pessoais das capturas foram protegidos nesta versão.",
          image: { ...slides[2], alt: "Tela de primeiro acesso na apresentação" },
          actions: [{ label: "Baixar manual em PDF", href: MANUAL_PDF, download: true }],
        },
      ],
    },

    {
      type: "faq",
      id: "perguntas",
      eyebrow: "Perguntas frequentes",
      heading: "Respostas claras para começar com o *Consulta Preços.*",
      description: "Um resumo direto dos pontos mais importantes do aplicativo.",
      items: [
        {
          question: "O que o Teorema Consulta Preços permite consultar?",
          answer:
            "Preços de venda, ofertas, dados dos produtos e quantidades em estoque, reservadas e disponíveis, conforme a configuração da empresa.",
        },
        {
          question: "Como encontrar um produto?",
          answer:
            "Por nome, referência ou código; também é possível digitar o código no teclado ou escanear o código de barras com a câmera.",
        },
        {
          question: "O aplicativo funciona sem internet?",
          answer:
            "Sim, usando informações previamente baixadas no aparelho. Nesse caso, os dados podem estar desatualizados até a próxima atualização.",
        },
        {
          question: "É possível imprimir etiquetas?",
          answer:
            "Sim, quando a empresa possui impressora de etiquetas cadastrada e as opções correspondentes estão habilitadas no sistema.",
        },
        {
          question: "Como acompanhar preços que mudaram?",
          answer:
            "A seção Preços alterados apresenta itens novos, mudanças de preço e ofertas, com filtros de período como hoje, ontem, 7 e 30 dias.",
        },
        {
          question: "Qualquer pessoa pode usar o aplicativo?",
          answer: "O uso depende do ERP Teorema, do servidor da empresa e das credenciais/permissões autorizadas.",
        },
      ],
    },

    {
      type: "cta",
      id: "contato",
      eyebrow: "Fale com a Teorema Sistemas",
      heading: "Mais informação na operação. *Mais tempo para seu negócio.*",
      description:
        "Conheça o Teorema Consulta Preços e descubra como a tecnologia pode facilitar as consultas de sua equipe no dia a dia.",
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
      "Teorema Consulta Preços · Preços, ofertas e estoque com mais praticidade. Imagens promocionais ilustrativas; telas do aplicativo extraídas do manual.",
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
