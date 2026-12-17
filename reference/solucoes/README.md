# Soluções Teorema — material de origem

Material enviado pelo marketing (Paulo Bley) em 16/12/2026 para as landing
pages das soluções do ERP. **Isto é material de referência, não entrada do
build**: nada aqui é importado pelo Next.js. A especificação do que foi
construído está em [`docs/SOLUCOES.md`](../../docs/SOLUCOES.md).

## Origem

- `Solucoes_Teorema_Completo_Autonomo.html` (121 MB): página-catálogo
  "Soluções Teorema" com as 10 landings embutidas (gzip + base64), as
  imagens dos cards e 2 PDFs. **Tratada como a versão oficial.** As landings
  embutidas são idênticas, byte a byte, às do `.rar`.
- `apresentação soluções teorema.rar`: uma pasta por solução com a landing em
  HTML e a apresentação em PDF. As pastas `dash comissoes`, `plataforma dash`
  e `v3ndor praxis` têm só um `.txt` com o link da página que já existe, e a
  pasta `v3ndor` está vazia porque a landing ainda não foi montada. A pasta
  `plataforma dash` traz também uma apresentação em PDF, e `consulta placas` traz
  um "Manual para Consulta de Placas pela API Brasil"; nenhuma das duas
  landings linka esses PDFs, que por isso não foram publicados.

Tudo foi desempacotado, as imagens, PDFs e vídeos embutidos em base64 viraram
arquivos, e cada landing virou um HTML leve que ainda abre no navegador.

## Estrutura

```
reference/solucoes/
  _hub/index.html            página-catálogo original (mosaico + cards); imagens em _hub/images/
  <slug>/
    original/index.html      landing original do Paulo: abra no navegador
    original/images/         todas as imagens da landing (img-NNN_<largura>x<altura>.ext)
    content.md               texto completo da landing em Markdown (fonte da copy);
                             no fim, a lista ordenada dos slides da apresentação
    links.json               todos os links que saem da página

public/solucoes/<slug>/      apresentacao.pdf (+ video-demonstracao.mp4 em
                             consulta-placas e open-finance)
public/solucoes/_cards/      imagem de cada card do catálogo, por slug (840×472)
```

`original/index.html` aponta para os PDFs e vídeos em `public/solucoes/<slug>/`
por caminho relativo. Os visualizadores de slides das páginas originais
continuam funcionando.
