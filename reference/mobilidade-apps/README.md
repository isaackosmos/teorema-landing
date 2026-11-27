# Mobilidade Apps — material de origem

Material enviado pelo marketing (Paulo Bley) em 26/11/2026 para as 9 landing
pages dos aplicativos Teorema. **Isto é material de referência, não entrada do
build** — nada aqui é importado pelo Next.js. A especificação do que construir
está em [`docs/MOBILIDADE-APPS.md`](../../docs/MOBILIDADE-APPS.md).

## Origem

Os arquivos originais eram:

- `teorema mobilidade apps.html` (55 MB) — página-catálogo "Mobilidade Apps" com
  as 9 landings embutidas (gzip + base64) e os PDFs embutidos em cada landing.
  **Esta foi tratada como a versão oficial** de cada landing.
- `Apresentação APPS Teorema.rar` — uma pasta por app com landing HTML, manual e
  apresentação em PDF, mais a "lista de aplicativos" (links das lojas, 24/11/2026).
  Algumas landings soltas eram versões mais antigas que as do catálogo, e 2 PDFs
  estavam corrompidos (recuperados a partir do catálogo).
- `imagens do processo todas as imagens.rar` — imagens já presentes nas landings;
  não foi usado (parcialmente corrompido e redundante).

Tudo foi desempacotado, as imagens e os PDFs embutidos em base64 viraram
arquivos, e cada landing virou um HTML leve que ainda abre no navegador.

## Estrutura

```
reference/mobilidade-apps/
  _hub/                      página-catálogo (cards dos 9 apps)
  <slug>/
    original/index.html      landing original do Paulo — abra no navegador
    original/images/         todas as imagens da landing (img-NNN_<largura>x<altura>.ext)
    content.md               texto completo da landing em Markdown (fonte da copy)
    links.json               todos os links da página (rótulo → URL)
    screenshots/             capturas desktop (1440px) e mobile (390px), em ordem

public/mobilidade/<slug>/    PDFs finais (servidos em /mobilidade/<slug>/<arquivo>)
  apresentacao.pdf
  manual.pdf                 (exceto Printer)
  video-demonstracao.mp4     (só OT)
```

`original/index.html` aponta para os PDFs em `public/mobilidade/<slug>/` por
caminho relativo, então os botões de material funcionam ao abrir o arquivo
localmente.

## Os 9 aplicativos

| slug | App | Google Play | App Store | Manual | Apresentação | Docs Teorema | Blog |
|---|---|---|---|---|---|---|---|
| `teorema-op` | Teorema OP — Ordem de Produção | [op2](https://play.google.com/store/apps/details?id=br.inf.teorema.op2) | [id6814574472](https://apps.apple.com/br/app/teorema-op/id6814574472) | PDF | PDF | — | — |
| `teorema-ot` | Teorema OT — Ordem de Transformação | [ot2](https://play.google.com/store/apps/details?id=br.inf.teorema.ot2) | [id6819391613](https://apps.apple.com/br/app/teorema-ot/id6819391613) | Docs (página) + PDF disponível | PDF | [manual](https://docs.teorema.inf.br/doc/7480f690-c3f9-11f1-8786-0242ac1a0002) | [artigo](https://teorema.inf.br/blog/ot-2-ordem-de-transformacao-o-controle-da-producao-onde-ela-realmente-acontece/) |
| `teorema-inventario` | Teorema Inventário | [inv4](https://play.google.com/store/apps/details?id=br.inf.teorema.inv4) | [id6814505572](https://apps.apple.com/br/app/teorema-invent%C3%A1rio/id6814505572) | PDF | PDF | — | [artigo](https://teorema.inf.br/blog/novo-app-inventario-teorema-o-estoque-na-palma-da-mao/) |
| `teorema-service` | Teorema Service | [srv4](https://play.google.com/store/apps/details?id=br.inf.teorema.srv4) | [id6814622652](https://apps.apple.com/br/app/teorema-service/id6814622652) | PDF | PDF | [manual](https://docs.teorema.inf.br/doc/23a93aea-c3f7-11f1-a597-0242ac1a0002) | [artigo](https://teorema.inf.br/blog/service-4-a-ordem-de-servico-acompanhando-sua-equipe-onde-ela-estiver/) |
| `teorema-uptime` | Teorema Uptime | [uptime4](https://play.google.com/store/apps/details?id=br.inf.teorema.uptime4) | [id6819362555](https://apps.apple.com/br/app/teorema-uptime/id6819362555) | PDF | PDF | [manual](https://docs.teorema.inf.br/doc/a4bcba2a-c3e9-11f1-b20a-0242ac1a0002) | [blog](https://teorema.inf.br/blog/) |
| `teorema-consulta-precos` | Teorema Consulta Preços | [consultaprecos](https://play.google.com/store/apps/details?id=br.inf.teorema.consultaprecos) | [id6820999048](https://apps.apple.com/br/app/teorema-consulta-precos/id6820999048) | PDF | PDF | — | — |
| `teorema-autorizador` | Teorema Autorizador | [autorizador5](https://play.google.com/store/apps/details?id=br.inf.teorema.autorizador5) | [id6838466691](https://apps.apple.com/br/app/teorema-autorizador/id6838466691) | PDF | PDF | — | [artigo](https://teorema.inf.br/blog/liberacao-remota-autorizador/) |
| `teorema-printer` | Teorema Printer | [vendorprinter](https://play.google.com/store/apps/details?id=br.inf.teorema.vendorprinter) | **não tem (só Android)** | Docs (guia de configuração) | PDF (2 págs.) | [guia](https://docs.teorema.inf.br/doc/98b22caa-64e0-11f1-af81-0242ac1a0002) | — |
| `v3ndor` | V3ndor (Teorema Vendor) | [vendor.vendor](https://play.google.com/store/apps/details?id=br.inf.teorema.vendor.vendor) | [id6451153440](https://apps.apple.com/br/app/teorema-vendor/id6451153440) | Docs (página) + PDF disponível | PDF | [manual](https://docs.teorema.inf.br/doc/1fb37f78-64dd-11f1-93fa-0242ac1a0002) | [artigo](https://teorema.inf.br/blog/plataforma-teorema-v3ndor-gestao-comercial-integrada-e-inteligente/) |

Contato comum a todas: telefone/WhatsApp **(42) 3035-4030** (`+554230354030`),
`suporte@teorema.inf.br`, "Solicitar demonstração" → `https://teorema.inf.br/contato/`,
endereço **Rua Frei Caneca, 1713 — Santana, Guarapuava/PR** (mapa embutido em
quase todas as páginas).

Na coluna "Manual", "PDF" quer dizer que a página do Paulo entrega o PDF e
"Docs" que ela linka a base de documentação. Em OT e V3ndor existe também um PDF
do manual na pasta do Paulo (copiado para `public/`). Use os dois.

> `teorema-landing` já tem uma rota `/vendor-praxis` — é o **ERP** V3ndor
> Praxis. O app `v3ndor` acima é o aplicativo móvel de vendas: outro produto.

## Pontos a revisar com o marketing (não bloqueiam o desenvolvimento)

1. **Teorema OP** — a faixa de números logo abaixo do hero (01 Mais visibilidade
   / 02 Mais organização / 03 Mais controle) tem descrições copiadas do Consulta
   Preços ("Nome, referência, código ou leitura", "Preço, oferta, estoque e
   validade"). Mantenha os títulos e marque as descrições com `// TODO revisar
   com marketing`.
2. **Teorema Autorizador** — a lista de 24/11 diz "App Store: em publicação", mas o
   link `id6838466691` já está no ar (conferido em 26/11/2026). Pode usar.
3. **Teorema Printer** — só Android. Não exibir botão de App Store.
4. **Teorema Inventário** — página mais curta que as demais (sem telas,
   perguntas ou "visite"). Não invente seções: use só o que existe.
5. **Produção Repinho** aparece na lista de apps, mas não tem landing — fora do
   escopo.
