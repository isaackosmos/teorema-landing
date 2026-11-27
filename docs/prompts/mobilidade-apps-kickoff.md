# Prompt de início — Mobilidade Apps (agent team)

Cole o texto abaixo no Claude Code, aberto na pasta do projeto e dentro do
tmux (veja "Como iniciar" no fim).

---

Quero construir as 9 landing pages dos aplicativos Teorema ("Mobilidade
Apps") neste projeto, usando um **agent team**.

Antes de tudo, leia: `docs/PROJECT.md`, `docs/MOBILIDADE-APPS.md` (a
especificação desta entrega) e `reference/mobilidade-apps/README.md`. O
material do marketing está em `reference/mobilidade-apps/<slug>/`
(`content.md`, `links.json`, `original/index.html`, `original/images/`,
`screenshots/`), e os PDFs já estão em `public/mobilidade/<slug>/`.

Regra principal: **o conteúdo é do marketing e não muda; a forma segue o
padrão deste projeto** (arquitetura, componentes, tokens). Não invente copy.

Monte o time assim, com esses nomes, e use a lista de tarefas compartilhada
com dependências:

**Fase 1 — fundação (só o `architect`; os outros esperam):**
- `architect`: cria `src/content/apps/types.ts` (AppLandingContent, com
  ícones por nome), as seções em `src/components/sections/app/`, a rota
  `src/app/mobilidade/[slug]/` (page.tsx + AppLandingView.tsx,
  generateStaticParams, generateMetadata, dynamicParams = false), o registry
  `src/content/apps/index.ts` e a pasta `public/mobilidade/_shared/`. Faz o
  **Teorema OP completo** como piloto, de ponta a ponta, e cria os outros 8
  arquivos de conteúdo como stubs tipados já registrados. Antes de escrever
  código, manda o plano (schema + lista de seções) para eu aprovar.
  Fase 1 termina quando `/mobilidade/teorema-op` está pronta e
  `npm run typecheck && npm run lint` passam.

**Fase 2 — conteúdo em paralelo (começa quando a fase 1 terminar):**
- `apps-producao`: teorema-ot, teorema-uptime, teorema-inventario
- `apps-servico`: teorema-service, teorema-consulta-precos, teorema-autorizador
- `apps-vendas`: v3ndor, teorema-printer
- `architect` (continua): página-catálogo `/mobilidade` (a partir de
  `reference/mobilidade-apps/_hub`) e ajustes nos componentes compartilhados
  que os outros pedirem.

Posse de arquivos (para ninguém sobrescrever ninguém): cada teammate de
conteúdo **só** edita `src/content/apps/<seus-slugs>.ts` e
`public/mobilidade/<seus-slugs>/img/`. Precisou de mudança em
componente, tipo, registry ou token? **Mande mensagem ao `architect`**, que é o
único dono de `src/components/`, `src/content/apps/types.ts`,
`src/content/apps/index.ts`, `src/app/` e `tailwind.config.ts`. Ninguém mexe
em arquivos do `vendor-praxis`.

Cada teammate de conteúdo, para cada app: monta o conteúdo a partir de
`content.md` + `links.json`, seleciona e otimiza as imagens (WebP,
`next/image`), compara com `screenshots/` em 390px e 1440px e confere todos os
links.

**Fase 3 — revisão (quando a fase 2 terminar):**
- `reviewer`: para cada uma das 10 rotas, confere os critérios de aceite de
  `docs/MOBILIDADE-APPS.md` (links contra `links.json`, texto contra
  `content.md`, PDFs, responsividade, tokens) e roda `npm run build`. Manda os
  problemas ao dono de cada arquivo e confere de novo depois da correção.
  Não corrige arquivos dos outros.

No fim, o `architect` atualiza `docs/PROJECT.md` e `README.md` como pede a
especificação. Você (lead) me entrega um resumo com as rotas, o que ficou
marcado `TODO revisar com marketing` e qualquer pendência. Não faça commit
nem push: eu reviso antes.

Enquanto os teammates trabalham, espere por eles em vez de implementar tarefas
você mesmo.

---

## Como iniciar

1. Instale o tmux, se ainda não tiver: `brew install tmux`.
2. No terminal: `cd ~/projects/teorema-landing && npm install`.
3. Abra uma sessão tmux: `tmux new -s teorema`. No iTerm2 prefira
   `tmux -CC new -s teorema`. Split panes não funcionam no terminal integrado
   do VS Code nem no Ghostty.
4. Dentro dela: `claude`. Agent teams e o modo tmux já estão ligados em
   `.claude/settings.local.json`.
5. Cole o prompt acima. Cada teammate abre num painel próprio. As permissões
   que eles pedirem aparecem no painel do lead.
