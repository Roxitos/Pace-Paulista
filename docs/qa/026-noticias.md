# QA — 026 Notícias (M12)
Veredito: APROVADO

| Critério | Resultado | Evidência |
|---|---|---|
| CA1 lista ordenada, data pt-BR, link, resumo, "Ler notícia", capa opcional | ✅ | curl em app com 3 notícias fictícias: 1 dez, 29 nov, 1 out, `<time datetime>`, capa só onde existe; `tests/http/noticias.test.js` |
| CA2 lista vazia | ✅ | `curl /noticias` (conteúdo real vazio): "Nenhuma notícia publicada ainda." + link `/grupos` |
| CA3 detalhe | ✅ | `<title>… · Pace Paulista`, h1, data, resumo, "Todas as notícias", p/h2/figure+figcaption só com legenda |
| CA4 404 | ✅ | `/noticias/x` e `/noticias/Slug%20Invalido` → 404 |
| CA5 escape | ✅ | `<script>` e `<b>` saem como `&lt;`; aspas escapadas |
| CA6 menu/rodapé/aria-current | ✅ | "Notícias" entre Mapa e Sobre; único `aria-current="page"` em `/noticias`; link no rodapé |
| CA7 conteúdo real válido e imagens | ✅ | teste unitário (array vazio) |
| CA8 validateNews | ✅ | testes unitários |
| CA9 fmtDataNoticia em UTC | ✅ | testes unitários |
| CA10 sem migration/dependência/JS novo | ✅ | git status: nada em db/, package.json ou public/js; só `/js/app.js` do layout |
| CA11 sem JS | ✅ | páginas 100% SSR, sem POST, sem JS no módulo |
| CA12 360 px e cabeçalho 1241–1300 px | ✅ | Chrome headless via CDP: scrollWidth == clientWidth em 360 px (lista e detalhe, título de ~100 caracteres sem espaço, imagem de 2400 px); cabeçalho com 71 px de altura e uma linha em 1241, 1270, 1300 e 1400 px |
| CA13 sem SQL; test e lint | ✅ | ver abaixo |

Testes: 959 passaram / 0 falharam (60 arquivos) · Lint: ok (eslint + prettier)
Ambiente: migrate rodado 2x ("já está em dia"), seed idempotente. Sem erros no console do navegador.
Regressão: `/`, `/grupos`, `/grupos?zona=sul`, `/grupos/pace-da-oca`, `/mapa`, `/sobre` respondem 200.
Método: o conteúdo real é um array vazio; detalhe e 360 px foram verificados com um servidor temporário (scratchpad, fora do repositório) usando `createApp({ news })` com 3 notícias fictícias.

## Problemas encontrados
Nenhum bloqueante.

## Sugestões não bloqueantes
1. `<figure>` no `.news-body` mantém a margem padrão do navegador (40 px laterais): imagens ficam recuadas e estreitas, mais visível em 360 px. Sugestão: `.news-body figure{margin:0}`.
2. `<h1>` do detalhe sem `overflow-wrap`: título com palavra muito longa é cortado visualmente pelo `page-head` (sem scroll). Sugestão: `overflow-wrap:anywhere` nesse h1. Títulos com espaços não são afetados.
3. Imagens sem width/height causam salto de layout (risco já aceito).
