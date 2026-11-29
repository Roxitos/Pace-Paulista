# 026 — Notícias (aba e páginas)

Spec: [`docs/specs/026-noticias.md`](../specs/026-noticias.md) · Marco: M12 — Notícias (pedido do usuário em 2026-11-29; antes do M10)

## Specifier
Spec 026 escrita a partir do pedido do usuário (2026-11-29). A 025 continua reservada para o ponto no mapa no cadastro do grupo; a remoção dos grupos demo será a spec 027.
- Sem banco, migration, admin ou dependência nova: o conteúdo (temporário, para a apresentação de 2026-11-30) fica em `src/content/noticias.js`, entregue vazio; imagens em `public/img/noticias/`.
- `domain/news.js`: `validateNews`, `sortNews`, `findNews`, `fmtDataNoticia` (formatação em UTC para não perder um dia no fuso de SP).
- Rotas públicas `GET /noticias` e `GET /noticias/:slug` (404 padrão); estado vazio "Nenhuma notícia publicada ainda." com link para `/grupos`.
- Item "Notícias" entre "Mapa" e "Sobre". Perguntas P1–P3 com defaults.

## OK do usuário (2026-11-29)
Spec aprovada. P1: link também no rodapé. P2: só blocos `p`/`h2`/`img` (listas viram parágrafos, links viram texto). P3: textos do topo confirmados. O usuário pediu para parar após cada etapa do pipeline para conferir e fazer `/clear`.

## Coder
Spec implementada. `npm test` (958 testes) e `npm run lint` verdes. `NOTICIAS` vazio.
- **Arquivos novos:** `src/content/noticias.js`, `src/domain/news.js`, `src/modules/news/news.routes.js`, `src/views/pages/noticias.ejs`, `src/views/pages/noticia.ejs`, `public/img/noticias/.gitkeep`, `tests/domain/news.test.js`, `tests/http/noticias.test.js`.
- **Alterados:** `src/app.js` (`createApp({ news })`), `src/views/helpers.js` (`currentNav` → `noticias`), `header.ejs`, `footer.ejs`, `public/css/app.css` (bloco "Notícias" antes do marcador do cabeçalho fixo, porque o `scaffold.test.js` compara o fim do CSS com o protótipo), `tests/domain/view-helpers.test.js`.
- **Alertas:** CA11 (sem JS) e CA12 (360 px e cabeçalho entre 1241 e 1300 px com 6 itens) não verificados no navegador; o QA confere. AGENTS.md e MILESTONES (M12) ainda por atualizar.

## Cleaner
Sem mudança de comportamento. `npm test` (958 testes) e `npm run lint` verdes.
- `public/css/app.css`: removida a linha em branco sobrando no fim do arquivo.
- `src/modules/news/news.routes.js`: parâmetro `req` não usado no `GET /noticias` renomeado para `_req`.
- Mantido de propósito: `.news-card + .news-card { margin-top: 0 }`, que sobrepõe a regra `.panel + .panel`.
- **Alertas mantidos:** CA12 (360 px e cabeçalho entre 1241 e 1300 px) não verificado no navegador; AGENTS.md e MILESTONES (M12) por atualizar; imagens a redimensionar quando entrar conteúdo real.

## Hardener
1 achado (baixa), corrigido. `npm test` (959 testes) e `npm run lint` verdes.
- **Achado:** o teste do CA7 conferia as imagens com `existsSync`, que no Windows (`core.ignorecase=true`) aceita `Foto.JPG` para `foto.jpg`; a imagem passaria localmente e quebraria no Render (Linux). Correção só no teste: comparar com `readdirSync('public/img/noticias')`, com a caixa exata. Teste novo: "confere o nome da imagem com a caixa exata" em `tests/domain/news.test.js`.
- **Revisado sem achado:** escape (`<%= %>` em tudo, inclusive `src`/`alt`; `extra` do page-head só com HTML fixo); `src` restrito a `/img/noticias/` (sem `javascript:`, URL externa ou `..`); `isSlug` antes do `findNews` (slug inválido → 404, `__proto__` não passa); `validateNews` resiste a `null`; sem POST, CSRF, SQL ou dado pessoal; `.gitkeep` não é servido.
- **Riscos aceitos:** conteúdo validado só no CI (data inválida → 500 se pular o CI); `/noticias/x` inexistente marca "Notícias" com `aria-current` no 404; imagens sem `width`/`height` (salto de layout).
- **Alertas mantidos:** CA12 (360 px e cabeçalho entre 1241 e 1300 px) não verificado no navegador; AGENTS.md e MILESTONES (M12) por atualizar; imagens a redimensionar (~1200 px, <300 KB) quando entrar conteúdo real.

## QA
**APROVADO** ([`docs/qa/026-noticias.md`](../qa/026-noticias.md)). CA1–CA13 ok. `npm test` (959 testes, 60 arquivos) e `npm run lint` verdes; migrate 2x sem mudança, seed idempotente.
- Conteúdo real vazio: `/noticias` mostra o estado vazio com link para `/grupos`; `/noticias/x` e slug inválido → 404. Lista e detalhe conferidos num servidor temporário (`createApp({ news })` com 3 notícias fictícias, fora do repositório): ordem, data pt-BR com `datetime`, capa opcional, `figcaption` só com legenda, escape, `title` e `aria-current` único.
- CA12 conferido no Chrome headless: 360 px sem scroll horizontal (lista e detalhe, inclusive título longo sem espaço e imagem de 2400 px); cabeçalho em uma linha de 1241 a 1400 px. Sem erros no console.
- Regressão: `/`, `/grupos`, `/grupos?zona=sul`, `/grupos/pace-da-oca`, `/mapa`, `/sobre` → 200.
- **Sugestões não bloqueantes:** `.news-body figure{margin:0}`; `overflow-wrap:anywhere` no h1 do detalhe; imagens sem `width`/`height` (risco já aceito).
- **Pendente:** atualização do AGENTS (§1/§3/§5) e MILESTONES (M12), aguardando OK do usuário.
