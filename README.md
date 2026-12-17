# Teorema — Landing Pages

**🔗 Site no ar: https://teorema-landing.vercel.app**

Atalhos por produto:

| Produto | Link |
|---|---|
| V3ndor Praxis (ERP) | https://teorema-landing.vercel.app/vendor-praxis |

A raiz (`/`) hoje só redireciona para o catálogo `/mobilidade`.

### Mobilidade Apps

Landing pages dos aplicativos móveis da Teorema. São estas as URLs que o
menu "Mobilidade Apps" do site institucional deve apontar — os slugs são
fixos.

| Página | Link |
|---|---|
| Catálogo Mobilidade Apps | https://teorema-landing.vercel.app/mobilidade |
| Teorema OP | https://teorema-landing.vercel.app/mobilidade/teorema-op |
| Teorema OT | https://teorema-landing.vercel.app/mobilidade/teorema-ot |
| Teorema Inventário | https://teorema-landing.vercel.app/mobilidade/teorema-inventario |
| Teorema Service | https://teorema-landing.vercel.app/mobilidade/teorema-service |
| Teorema Uptime | https://teorema-landing.vercel.app/mobilidade/teorema-uptime |
| Teorema Consulta Preços | https://teorema-landing.vercel.app/mobilidade/teorema-consulta-precos |
| Teorema Autorizador | https://teorema-landing.vercel.app/mobilidade/teorema-autorizador |
| Teorema Printer | https://teorema-landing.vercel.app/mobilidade/teorema-printer |
| V3ndor (app de vendas) | https://teorema-landing.vercel.app/mobilidade/v3ndor |

Manual e apresentação de cada app ficam em
`/mobilidade/<slug>/manual.pdf` e `/mobilidade/<slug>/apresentacao.pdf`
(o Printer não tem manual em PDF). A especificação dessa família de páginas
está em [`docs/MOBILIDADE-APPS.md`](docs/MOBILIDADE-APPS.md).

### Soluções Teorema

Landing pages das soluções do ERP, que a K13 linka nos cards de
`teorema.inf.br/produtos-e-solucoes/`. Os slugs são fixos. As imagens dos
cards estão em `public/solucoes/_cards/<slug>.webp`.

| Página | Link |
|---|---|
| Catálogo Soluções Teorema | https://apps.teorema.inf.br/solucoes |
| Análise Cadastral | https://apps.teorema.inf.br/solucoes/analise-cadastral |
| CIOT FF Digital | https://apps.teorema.inf.br/solucoes/ciot-ff-digital |
| Compras | https://apps.teorema.inf.br/solucoes/compras |
| Conciliador de Cartões | https://apps.teorema.inf.br/solucoes/conciliador-cartoes |
| Consulta Placas | https://apps.teorema.inf.br/solucoes/consulta-placas |
| CRM | https://apps.teorema.inf.br/solucoes/crm |
| Gestão de Pessoal | https://apps.teorema.inf.br/solucoes/gestao-pessoal |
| Open Finance | https://apps.teorema.inf.br/solucoes/open-finance |
| Portal do Contador | https://apps.teorema.inf.br/solucoes/portal-do-contador |
| Romaneio | https://apps.teorema.inf.br/solucoes/romaneio |

Dash Comissões, Plataforma Dash e V3ndor Praxis apontam para páginas que já
existem fora daqui, e o V3ndor aparece como "Em breve". A apresentação de cada
solução fica em `/solucoes/<slug>/apresentacao.pdf`. A especificação está em
[`docs/SOLUCOES.md`](docs/SOLUCOES.md).

## O que é este repositório

Um único projeto Next.js que hospeda **várias landing pages de produtos
independentes**, uma por rota. Cada produto tem o seu próprio conteúdo e a
sua própria rota; o que é compartilhado entre todos é a biblioteca de
componentes e os design tokens.

Adicionar um produto novo nunca deve exigir mexer nos arquivos de outro
produto. As regras completas (arquitetura, tokens, ordem das seções,
separação entre conteúdo e componente, e o passo a passo para criar uma
landing nova) estão em [`docs/PROJECT.md`](docs/PROJECT.md).

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

Outros comandos:

```bash
npm run build      # build de produção
npm run start      # serve o build de produção
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

Não há suíte de testes neste repositório — `npm run typecheck && npm run lint`
é a verificação completa.

## Deploy

A Vercel está conectada ao repositório no GitHub: **todo push para `master`
publica em produção automaticamente**, sem nenhum comando local.

Painel do projeto:
https://vercel.com/isaackosmos-2764s-projects/teorema-landing

Se um push não aparecer no ar, confira o status do deploy no painel antes de
investigar o código — um deploy pode ser *bloqueado* (limite de uso do plano,
projeto pausado, proteção de deploy) sem que exista qualquer erro de build.

### Variável de ambiente

| Variável | Para que serve |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio de produção usado para montar as URLs absolutas das imagens de Open Graph / Twitter. Sem ela, o `metadataBase` em `src/app/layout.tsx` cai num domínio **presumido**, que ainda não foi confirmado. |

## Documentação para agentes

[`CLAUDE.md`](CLAUDE.md) é o ponto de entrada e importa os outros dois:

- [`docs/PROJECT.md`](docs/PROJECT.md) — convenções do projeto, mantido por
  pessoas. É este que se edita.
- `AGENTS.md` — regras da versão do Next.js, **reescrito automaticamente**
  pelo `next dev`. Não editar à mão.
