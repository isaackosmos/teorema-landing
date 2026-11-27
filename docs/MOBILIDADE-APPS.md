# Mobilidade Apps — especificação

Especificação das 9 landing pages dos aplicativos móveis da Teorema. Leia
antes de mexer em qualquer arquivo dessa entrega. As regras gerais do
repositório continuam em [`PROJECT.md`](PROJECT.md); este arquivo só
acrescenta o que é específico desta família de páginas.

## Contexto

- O marketing (Paulo Bley) criou uma landing para cada aplicativo, em HTML
  estático. O material está desempacotado em
  [`reference/mobilidade-apps/`](../reference/mobilidade-apps/README.md).
- A K13, agência que administra o teorema.inf.br, vai criar o item
  **"Mobilidade Apps"** no menu do site e linkar para as nossas 9 páginas.
  Este repositório **hospeda** as páginas; a K13 só aponta para elas.
- Cada landing precisa dar acesso a: **download na Google Play**, **download na
  App Store**, **manual** e **apresentação**.

## O que construir

| Rota | Conteúdo |
|---|---|
| `/mobilidade/teorema-op` | Teorema OP |
| `/mobilidade/teorema-ot` | Teorema OT |
| `/mobilidade/teorema-inventario` | Teorema Inventário |
| `/mobilidade/teorema-service` | Teorema Service |
| `/mobilidade/teorema-uptime` | Teorema Uptime |
| `/mobilidade/teorema-consulta-precos` | Teorema Consulta Preços |
| `/mobilidade/teorema-autorizador` | Teorema Autorizador |
| `/mobilidade/teorema-printer` | Teorema Printer |
| `/mobilidade/v3ndor` | V3ndor (app de vendas) |
| `/mobilidade` | Catálogo com os 9 cards (baseado em `reference/mobilidade-apps/_hub`) |

Os slugs são fixos: a K13 vai linkar exatamente essas URLs.

## Regra principal: conteúdo do Paulo, padrão deste projeto

- **Conteúdo é do Paulo e não muda:** títulos, textos, listas de recursos,
  passos, perguntas frequentes, telas do app, links das lojas, links do Docs e
  do blog, materiais e dados de contato. A fonte é
  `reference/mobilidade-apps/<slug>/content.md` + `links.json`. Pode quebrar ou
  reagrupar o texto para caber num componente, mas **não invente copy, números,
  depoimentos ou preços**, e não descarte seções que existem na página dele.
- **Forma é deste projeto:** arquitetura, componentes, design tokens
  (`tailwind.config.ts`), tipografia (Sora/Inter), animações (`motion/react`),
  separação conteúdo/componente — tudo segue `PROJECT.md`. Não copie o
  CSS/HTML do Paulo. Use as páginas e capturas dele para entender ordem,
  hierarquia e quais imagens vão onde.
- Na dúvida entre ser fiel ao conteúdo e seguir o padrão visual, o
  **conteúdo vence e o visual segue o padrão.**

## Arquitetura

As 9 páginas têm a mesma forma, e essa forma é diferente da landing de ERP
(`ProductContent` tem hero com dashboard, pricing etc.). Por isso elas formam
uma **família própria de páginas**, sem alterar a do `vendor-praxis`:

```
src/content/apps/types.ts           AppLandingContent — schema desta família
src/content/apps/<slug>.ts          um arquivo de conteúdo por app (só dados)
src/content/apps/index.ts           registry slug → conteúdo
src/content/apps/catalog.ts         conteúdo do catálogo /mobilidade
src/components/sections/app/*.tsx   seções desta família (compartilhadas entre os 9)
src/app/mobilidade/page.tsx         catálogo /mobilidade
src/app/mobilidade/[slug]/page.tsx  server component: generateStaticParams,
                                    generateMetadata, dynamicParams = false
src/app/mobilidade/[slug]/AppLandingView.tsx   "use client", compõe as seções
public/mobilidade/<slug>/           PDFs (já estão lá) + img/ com imagens otimizadas
```

Decisões:

- **Rota dinâmica `[slug]`**, e não uma pasta por app: as 9 páginas são
  iguais na estrutura, e assim os teammates de conteúdo só tocam no próprio
  arquivo de conteúdo e na própria pasta de imagens. Registre essa exceção em
  `PROJECT.md` ao final (o passo a passo de "Adding a new product" continua
  valendo para landings de ERP).
- **Conteúdo serializável:** em `AppLandingContent`, ícones são **nomes**
  (string union, ex.: `"factory" | "barcode" | ...`) resolvidos para Lucide num
  mapa dentro de `components/sections/app/`. Assim o server component pode
  passar o conteúdo como prop, e a página de um app não carrega no bundle o
  conteúdo dos outros 8.
- **Não altere** `src/components/sections/*.tsx` existentes nem
  `src/content/types.ts`. Se precisar de um primitivo novo em
  `components/ui/`, adicione sem mudar o comportamento atual (regra do
  `PROJECT.md`). Pode reutilizar `Header`/`Footer`/`WhatsAppFloatingButton`
  existentes, se couberem sem modificação; senão crie versões em
  `sections/app/`.
- Todas as cores e tamanhos via tokens. Se faltar um token, adicione-o ao
  `tailwind.config.ts`, na tabela do `PROJECT.md` e, se for tamanho de fonte,
  em `src/lib/utils.ts`.

## Seções de uma landing de app

As páginas do Paulo seguem quase sempre esta ordem (veja a lista por app em
`reference/mobilidade-apps/<slug>/content.md`). Seções marcadas com
"opcional" só aparecem quando a página dele tem o conteúdo.

1. **Header** — logo Teorema; nav por âncoras (Recursos, Como funciona, Telas,
   Apresentação, Baixar app, Contato); CTA "Solicitar demonstração" →
   `https://teorema.inf.br/contato/`.
2. **Hero** — eyebrow, headline em duas partes (a segunda em destaque),
   subtítulo, CTA primário + secundário, **badges Google Play / App Store**,
   chips de recursos, imagem principal + mockup de celular com tela real +
   nota flutuante.
3. **Faixa de destaques** (opcional) — 3 itens numerados.
4. **Recursos** (`#recursos`) — grade de funcionalidades numeradas.
5. **Seção especial do app** (opcional) — ex.: Consulta de Placas (Service),
   "Produção conectada" (OT/Uptime), "Da gôndola ao estoque" (Consulta Preços).
6. **Como funciona** (`#funcionamento`) — passos.
7. **Telas do app** (`#telas`, opcional) — galeria de telas reais com legenda.
8. **Vídeo** (`#video`, só OT) — `public/mobilidade/teorema-ot/video-demonstracao.mp4`.
9. **Baixar app** (`#downloads`) — card com badges das lojas (só Play no Printer).
10. **Materiais** (`#materiais` / `#apresentacao`) — **Manual** e
    **Apresentação**: abrir em nova aba + baixar (`download`); quando a página
    tiver link para o Docs Teorema e/ou blog, mostre também.
11. **Perguntas frequentes** (opcional) — acordeão.
12. **CTA final / Contato** (`#contato`).
13. **Visite nossa unidade** (opcional) — endereço + mapa (Google Maps embed,
    `loading="lazy"`).
14. **Footer** + **botão flutuante do WhatsApp**.

A ordem pode variar um pouco de app para app (ex.: no Uptime, "Baixar"
vem antes de "Telas"). Siga a ordem do Paulo para cada app: a ordem é dado do
conteúdo (array de seções ou campos opcionais), não `if (slug === ...)`
dentro de componente.

## Imagens

- Fonte: `reference/mobilidade-apps/<slug>/original/images/`. O nome traz as
  dimensões (`img-004_1350x760.webp`). Para saber onde cada imagem entra, abra
  `original/index.html` no navegador ou procure o nome em `content.md`.
- Copie **só as imagens usadas** para `public/mobilidade/<slug>/img/` com nomes
  descritivos (`hero.webp`, `tela-01.webp`, ...), convertendo para WebP e
  redimensionando para no máximo 2× o tamanho exibido. Logos Teorema e badges
  das lojas que se repetem vão uma vez só para `public/mobilidade/_shared/`.
- Renderize com `next/image` (width/height explícitos, `alt` vindo do conteúdo
  — os alts do Paulo já estão em `content.md`).
- Metas: nenhuma imagem acima de ~300 KB e página inicial (sem PDFs) abaixo de
  ~1,5 MB transferidos.

## Materiais (PDF e vídeo)

Já estão em `public/mobilidade/<slug>/`: `apresentacao.pdf`, `manual.pdf`
(exceto Printer) e `video-demonstracao.mp4` (OT). Linke com caminho absoluto
(`/mobilidade/<slug>/manual.pdf`). Não renomeie nem mova: a K13 e o marketing
podem linkar direto para eles.

## SEO e metadados

`generateMetadata` por app: `title` = `<title>` original do Paulo (está na
primeira linha de cada página em `original/index.html`), `description` =
subtítulo do hero, Open Graph com a imagem do hero, `locale: "pt_BR"`.
`/mobilidade` com título "Mobilidade Apps | Teorema Sistemas".

## Critérios de aceite

- [ ] As 10 rotas renderizam (`npm run build` gera as 9 páginas estáticas de app).
- [ ] `npm run typecheck && npm run lint` passam.
- [ ] Cada link de `links.json` que aponte para fora (lojas, docs, blog,
      contato, WhatsApp, mapa) existe na página nova com o mesmo destino.
- [ ] Cada página oferece Play Store, App Store (exceto Printer), manual e
      apresentação, e os PDFs abrem.
- [ ] Nenhum texto de `content.md` foi perdido: toda seção do original tem
      equivalente na nova página.
- [ ] Layout responsivo conferido em 390px e 1440px; nada estoura a largura.
- [ ] Nenhuma cor/tamanho fora dos tokens; nenhum arquivo do `vendor-praxis`
      foi alterado (`git diff --stat` não lista nada em
      `src/app/vendor-praxis`, `src/content/products` ou
      `src/components/sections/*.tsx`).
- [ ] `PROJECT.md` atualizado: família "app landings", rota dinâmica,
      tokens novos.
- [ ] `README.md` com a tabela de links das 10 rotas novas.
