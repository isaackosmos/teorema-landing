# Soluções Teorema — especificação

Landing pages das soluções do ERP Teorema e o catálogo `/solucoes`. Leia
antes de mexer em qualquer arquivo dessa entrega. As regras gerais estão em
[`PROJECT.md`](PROJECT.md), e as da família de apps, que esta reaproveita, em
[`MOBILIDADE-APPS.md`](MOBILIDADE-APPS.md).

## Contexto

- Em 16/12/2026 o marketing (Paulo Bley) enviou uma landing em HTML estático
  para cada solução do ERP, mais uma página-catálogo "Soluções Teorema" com
  todas embutidas. O material desempacotado está em
  [`reference/solucoes/`](../reference/solucoes/README.md).
- A K13, agência do teorema.inf.br, substitui os cards de
  `teorema.inf.br/produtos-e-solucoes/` pelas imagens de
  `public/solucoes/_cards/` e aponta cada card para a landing daqui. Este
  repositório **hospeda** as páginas, no mesmo domínio dos apps
  (`apps.teorema.inf.br`).

## Rotas

| Rota | Conteúdo |
|---|---|
| `/solucoes` | Catálogo: mosaico + cards das 14 soluções |
| `/solucoes/analise-cadastral` | Análise Cadastral (V3ndor) |
| `/solucoes/ciot-ff-digital` | CIOT FF Digital |
| `/solucoes/compras` | Processo de Compras |
| `/solucoes/conciliador-cartoes` | Conciliador de Cartões |
| `/solucoes/consulta-placas` | Consulta de Placas |
| `/solucoes/crm` | V3ndor CRM |
| `/solucoes/gestao-pessoal` | Folha de Pagamento / Gestão de Pessoal |
| `/solucoes/open-finance` | Open Finance |
| `/solucoes/portal-do-contador` | Portal do Contador V3ndor |
| `/solucoes/romaneio` | Romaneio |

Os slugs são fixos, porque a K13 linka exatamente essas URLs. Quatro cards do
catálogo **não** têm landing aqui, por decisão do marketing (veja os `.txt`
na pasta do Paulo):

| Card | Destino |
|---|---|
| Dash Comissões | `https://www.teorema.tec.br/manual/index.html` (nova aba) |
| Plataforma Dash | `https://www.teorema.tec.br/` (nova aba) |
| V3ndor Praxis | `https://www.vendor.inf.br/` (nova aba) |
| V3ndor | "Em breve": card sem link, a landing ainda não existe |

## Arquitetura

Uma landing de solução tem **a mesma forma** de uma landing de app (hero,
seções em ordem de array, footer), mas sem lojas para baixar. Por isso ela
reaproveita o schema `AppLandingContent` e todas as seções de
`components/sections/app/`, sem duplicar nada:

```
src/content/solucoes/types.ts        SOLUTION_SLUGS, SolutionLandingContent (= AppLandingContent),
                                     SolutionCatalogContent
src/content/solucoes/index.ts        registry slug → import() do arquivo de conteúdo
src/content/solucoes/<slug>.ts       conteúdo de cada solução (só dados); modelo: crm.ts
src/content/solucoes/catalog.ts      conteúdo do catálogo /solucoes
src/components/sections/app/SolutionCatalog.tsx   hero com mosaico + grade de cards
src/app/solucoes/page.tsx            catálogo (+ SolucoesCatalogView.tsx)
src/app/solucoes/[slug]/page.tsx     uma página estática por solução; renderiza o
                                     AppLandingView de app/mobilidade/[slug]
public/solucoes/<slug>/              apresentacao.pdf, video-demonstracao.mp4 (Consulta
                                     Placas, Open Finance) e img/
public/solucoes/_cards/              imagem 840×472 de cada card (também usada pela K13) + og.webp
```

O que mudou no código compartilhado para acomodar as soluções (sem alterar
nenhuma página de app):

- `AppMeta.stores` passou a ser opcional e `AppMeta.slug` aceita também
  `SolutionSlug`. `StoreBadges` ignora badges sem URL, como já fazia.
- `ScreensSection` ganhou `frame?: "phone" | "window"` (padrão `"phone"`, que
  é o visual de sempre): `"window"` mostra prints de desktop num cartão, sem
  moldura de celular (Compras, Consulta Placas, Portal do Contador).
- O comentário de `AppLandingView` registra que ele também compõe as soluções.

As regras de conteúdo são as mesmas dos apps: **a copy é do marketing e não
se reescreve**, a ordem das seções segue a página do Paulo, as dúvidas ficam
marcadas com `TODO revisar com marketing`, e nunca se ramifica componente por
slug.

**Adicionar uma solução:** coloque o slug em `SOLUTION_SLUGS` e um loader em
`content/solucoes/index.ts` (o tipo `Record<SolutionSlug, …>` falha até os
dois existirem), crie `content/solucoes/<slug>.ts` a partir do `crm.ts`, ponha
as imagens WebP em `public/solucoes/<slug>/img/` e troque o `target` do card
em `content/solucoes/catalog.ts` para `{ kind: "landing", slug }`.

## Imagens e materiais

- Fonte: `reference/solucoes/<slug>/original/images/`, com as dimensões no nome
  do arquivo. Copie só as imagens usadas, em WebP, com no máximo 1200px
  (fotos e telas) ou 1600px (slides) de largura. Nenhuma imagem acima de
  ~300 KB.
- Os PDFs das apresentações foram tirados das próprias landings, ou seja, o
  arquivo que a página do Paulo entrega. Em CRM e Romaneio esse PDF é
  diferente do solto no `.rar`; vale o da landing. Linke sempre
  `/solucoes/<slug>/apresentacao.pdf`, sem renomear.

## Pontos a revisar com o marketing

Não bloqueiam a publicação. Estão marcados com `TODO revisar com marketing` no
conteúdo, quando cabem lá.

1. **CRM:** o botão "Ler o blog" aponta para `teorema.inf.br/blog/teste-1/`,
   um slug com cara de provisório.
2. **Compras:** "Solicitar demonstração" e "Falar com a Teorema" levam à home
   (`teorema.inf.br`), não a `/contato/`. Foi mantido como no original.
3. **Análise Cadastral:** a página do Paulo não tem foto no hero, então o hero
   usa a capa da apresentação. A integração Serasa aparece como "não
   confirmada" no próprio original. O logo "V3ndor powered by Teorema" tem
   letras brancas e não aparece no header branco, por isso foi usado o logo
   Teorema.
4. **Fluxogramas** (Romaneio, Consulta Placas): os dois ramos que se juntam
   no original viraram uma sequência linear de passos, e os rótulos de grupo
   se perderam.
5. **Cartões de materiais:** onde o original tinha só botões, os títulos dos
   cartões ("Apresentação comercial", "Blog oficial", "Manual técnico") saíram
   dos próprios rótulos da página.
6. **Imagens sem lugar:** as imagens laterais dos CTAs finais (Compras,
   Conciliador, Consulta Placas) ficaram de fora, porque a seção de CTA não
   tem espaço para imagem. Os logos de parceiro (FF Digital no CIOT) também
   ficaram de fora.
7. **Destinos externos:** o card do V3ndor Praxis aponta para `vendor.inf.br`,
   como no catálogo do Paulo, e não para a `/vendor-praxis` deste repositório.
   Vale confirmar qual das duas o marketing quer.
