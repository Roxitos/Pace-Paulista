# 026 — Notícias (aba e páginas)
Marco: M12 · Status: aprovada pelo usuário (2026-11-29; P1–P3 com os defaults) — pronta para Coder

## Objetivo
Criar a aba "Notícias" com a lista (`/noticias`) e a página de cada notícia (`/noticias/:slug`). As notícias vêm de um módulo de dados versionado no repositório, sem banco. O conteúdo real entra depois, num commit à parte.

## Decisões já tomadas (usuário, 2026-11-29; não reabrir)
- Marco novo **M12 — Notícias**, entra **antes do M10**, como foi o M11. A spec 025 continua reservada para "marcar o ponto no mapa ao cadastrar grupo".
- Os textos são **temporários**: sobem nesta versão para uma apresentação em 2026-11-30 e depois são apagados. Por isso **não há banco, migration, tela de admin nem dependência nova**. Para apagar, basta esvaziar o array (e remover as imagens). A rota continua no ar e mostra o estado vazio.
- O conteúdo real (provavelmente .docx com imagens) **não faz parte desta spec**. O orquestrador cola o conteúdo em `src/content/noticias.js` e `public/img/noticias/` num commit à parte. Esta spec entrega o array **vazio**.
- Rotas públicas `GET /noticias` (mais recente primeiro) e `GET /noticias/:slug` (404 padrão). Item "Notícias" no menu entre "Mapa" e "Sobre", nav key `noticias`. Estado vazio: "Nenhuma notícia publicada ainda." com link para `/grupos`.
- Visual: `app.css` e partials existentes, pouco CSS novo, nenhum JS.

## Fora do escopo
- **Remover os grupos demo**: será a **spec 027** (migration que apaga os 11 demos de produção, tirar `ALLOW_DEMO_SEED`/seed do build, remover a etiqueta "Fictício · demo" e o aviso "Versão de demonstração", trocar os 3 destaques fixos da home pelos 3 grupos mais recentes). Não mexer nisso aqui.
- O conteúdo real das notícias e a conversão dos .docx.
- Banco, migration, admin, edição pela UI, agendamento de publicação, rascunhos.
- Links, negrito, itálico ou HTML dentro do texto. O texto é puro e sempre escapado.
- Listas, citações, vídeos e embeds (ver P2).
- Paginação, busca, categorias, RSS, compartilhamento, comentários.
- Destaque de notícias na home e item no `/sobre` "Status do protótipo".
- JS do cliente.

## Mudanças
- **Banco**: nenhuma.
- **Dependências**: nenhuma.

### Conteúdo — `src/content/noticias.js` (novo)
```js
// Notícias temporárias (M12, spec 026). Para tirar do ar: esvaziar o array e apagar
// as imagens em public/img/noticias/. Formato validado por tests/domain/news.test.js.
export const NOTICIAS = [];
```
Formato de cada item (documentar num comentário JSDoc curto no próprio arquivo):
```js
{
  slug: 'exemplo-de-noticia',          // ^[a-z0-9-]{1,60}$ (o mesmo isSlug da rota), único
  titulo: 'Título da notícia',          // texto puro, 1–120 caracteres
  data: '2026-11-29',                   // ISO AAAA-MM-DD, data de calendário válida
  resumo: 'Uma ou duas frases.',        // texto puro, 1–300 caracteres
  capa: { src: '/img/noticias/x.jpg', alt: 'Descrição da imagem' }, // opcional
  corpo: [                              // ≥ 1 bloco
    { tipo: 'p',   texto: 'Parágrafo.' },
    { tipo: 'h2',  texto: 'Intertítulo' },
    { tipo: 'img', src: '/img/noticias/y.jpg', alt: 'Descrição', legenda: 'Opcional' },
  ],
}
```
Imagens ficam em `public/img/noticias/` (criar a pasta com um `.gitkeep`). O `express.static` já serve essa pasta, e a CSP (`img-src 'self'`) já permite as imagens.

### Domínio — `src/domain/news.js` (novo, funções puras)
- `validateNews(list) → string[]`: devolve a lista de problemas, vazia quando está tudo certo. Cada mensagem cita o slug, ou o índice se não houver slug. Regras na tabela abaixo. Não lança erro.
- `sortNews(list) → array`: cópia ordenada por `data` desc. No empate, mantém a ordem do array (sort estável). Não altera a entrada.
- `findNews(list, slug) → item | null`.
- `fmtDataNoticia(iso) → string`: `'2026-11-29'` vira `'29 de novembro de 2026'`.
  - ⚠️ Montar a data a partir dos componentes (`Date.UTC(a, m-1, d)`) e formatar com `Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' })`.
  - **Não usar** `new Date(iso)` formatado no fuso de SP: `2026-11-29` é meia-noite UTC e viraria "28 de novembro".
  - O dia 1 sai "1 de dezembro de 2026" (formato do `Intl`, sem "1º").

### Módulo — `src/modules/news/` (novo)
- `news.routes.js`: `export function createNewsRouter({ news = NOTICIAS } = {})`, com as rotas descritas abaixo. Os testes injetam a lista e não dependem do conteúdo real. Não há repo, porque não há banco. Não há service: a lógica cabe nas funções puras de `domain/news.js` (rotas finas).
- `src/app.js`: `createApp({ …, news })` repassa `news` para `createNewsRouter({ news })` (o padrão `NOTICIAS` fica dentro do router). Montar com `app.use(createNewsRouter({ news }))` depois do `pagesRouter`.

### Rotas
| Método e caminho | Auth | Comportamento |
|---|---|---|
| `GET /noticias` | — | 200. Renderiza `pages/noticias` com `sortNews(news)` e `title: 'Notícias · Pace Paulista'` |
| `GET /noticias/:slug` | — | Se `isSlug(slug)` falhar, 404 sem procurar. Se `findNews` devolver `null`, `renderNotFound(res)` (404 padrão, "Esse endereço não existe."). Se achar, 200 com `pages/noticia` e `title: '<titulo> · Pace Paulista'` |

- **Sem rate limit**, como `/sobre`: as páginas não consultam o banco e leem um array em memória, então o limite de leitura (que protege o pool) não se aplica.
- **Sem CSRF/POST.**
- `src/views/helpers.js` → `currentNav`: `'/noticias'` ou `startsWith('/noticias/')` devolve `'noticias'`.

### Views
- `partials/header.ejs`: entre "Mapa" e "Sobre", `<a href="/noticias" data-nav="noticias"<%- cur('noticias') %>>Notícias</a>`. O menu mobile é o mesmo `<nav>`, então o item aparece nele automaticamente.
- `partials/footer.ejs`: incluir `<li><a href="/noticias">Notícias</a></li>` em "Navegar", entre "Mapa de encontros" e "Sobre" **(default da P1)**.
- `pages/noticias.ejs` (lista):
  - `page-head` com `kicker: 'Notícias'`, `title: 'Notícias'`, `text: 'Novidades do Pace Paulista e da corrida em São Paulo.'` **(textos da P3)**.
  - Depois, `<div class="wrap">`. Com notícias: `<div class="news-list">` com um `<article class="news-card">` por notícia, contendo:
    - a capa, se houver: `<img src alt loading="lazy">` dentro do link;
    - `<time datetime="<%= data %>">` com `fmtDataNoticia`;
    - `<h2><a href="/noticias/<%= encodeURIComponent(slug) %>"><%= titulo %></a></h2>`;
    - `<p>` com o resumo;
    - o link `Ler notícia <%- ic('arrow','ico-sm') %>`.
  - Sem notícias: `<div class="empty"><%- ic('run') %><p>Nenhuma notícia publicada ainda.</p><a class="btn btn-primary" href="/grupos">Encontrar grupos</a></div>`.
- `pages/noticia.ejs` (detalhe):
  - `page-head` com `kicker` = data formatada, `title` = titulo e `text` = resumo. Em `extra`, só HTML fixo: `<p style="margin-top:16px"><a class="back" href="/noticias">` + `ic('back','ico-sm')` + ` Todas as notícias</a></p>`. **Nenhum dado da notícia entra no `extra`**, que é inserido com `<%- %>`.
  - Depois, `<div class="wrap"><article class="news-body">`:
    - a capa, se houver, num `<figure>` com `<img>`;
    - os blocos em ordem: `p` vira `<p>`, `h2` vira `<h2>`, `img` vira `<figure><img src alt loading="lazy">` mais `<figcaption>` só se houver legenda.
  - **Tudo com `<%= %>`**, inclusive `src` e `alt`.
  - O `<h1>` é o do `page-head`; os intertítulos do corpo são `h2`.
- `public/css/app.css`: bloco pequeno, só com tokens (`var(--…)`), mobile first:
  - `.news-list`: grid de 1 coluna; 2 colunas a partir de ~760 px; gap e `padding-block` iguais aos de `.about`.
  - `.news-card`: reaproveitar o visual de `.panel` (pode compor `class="panel news-card"`). `img` com `width:100%;height:auto;border-radius`. `overflow-wrap:anywhere` no título.
  - `.news-body`: `max-width:70ch`. Espaçamento entre blocos. `img{max-width:100%;height:auto}`. `figcaption` em `var(--muted)` e fonte menor. `overflow-wrap:anywhere`.
  - Se o 6º item do menu fizer o cabeçalho de desktop estourar ou quebrar logo acima de 1240 px, subir o breakpoint `@media (max-width:1240px)` do menu para o **menor** valor que resolva, e registrar o valor no PR.

### Docs (com OK do usuário, como nas specs anteriores)
- AGENTS §1 "Estado atual": M12 entra antes do M10.
- AGENTS §3: `src/content/noticias.js`, `domain/news.js`, `modules/news/`, `pages/noticias` e `pages/noticia`, `public/img/noticias/`.
- AGENTS §5: as duas rotas na tabela de páginas.
- `docs/MILESTONES.md`: linha do M12.

## Regras e mensagens

### Formato das notícias (`validateNews`, conferido em teste e não no boot)
| Campo | Regra | Problema reportado (texto livre, só para o teste) |
|---|---|---|
| lista | é array | "NOTICIAS precisa ser um array." |
| slug | `isSlug` (`^[a-z0-9-]{1,60}$`) e único na lista | "slug inválido" / "slug repetido: {slug}" |
| titulo | string, sem espaços nas pontas, 1–120 | "título vazio ou longo demais" |
| data | `^\d{4}-\d{2}-\d{2}$` e data de calendário real (`2026-02-30` é recusada) | "data inválida: {data}" |
| resumo | string, 1–300 | "resumo vazio ou longo demais" |
| capa (opcional) | se presente: `src` válido e `alt` não vazio | "capa sem alt" / "src inválido" |
| src (capa e img) | `^/img/noticias/[A-Za-z0-9._-]+\.(jpe?g\|png\|webp)$`, sem `..` | "src inválido: {src}" |
| corpo | array com ≥ 1 bloco | "corpo vazio" |
| bloco `p` / `h2` | `texto` string não vazia | "bloco {i}: texto vazio" |
| bloco `img` | `src` válido, `alt` não vazio, `legenda` opcional (string) | "bloco {i}: imagem sem alt" |
| bloco desconhecido | `tipo` fora de `p`, `h2`, `img` | "bloco {i}: tipo desconhecido" |

### Textos de UI
| Onde | Texto exato |
|---|---|
| Menu (cabeçalho e mobile) | Notícias |
| Rodapé, "Navegar" (P1) | Notícias |
| `<title>` da lista | Notícias · Pace Paulista |
| `<title>` do detalhe | {titulo} · Pace Paulista |
| page-head da lista (P3) | kicker "Notícias" · título "Notícias" · texto "Novidades do Pace Paulista e da corrida em São Paulo." |
| Card | "Ler notícia" |
| Detalhe, link de volta | "Todas as notícias" |
| Estado vazio | "Nenhuma notícia publicada ainda." + botão "Encontrar grupos" (`/grupos`) |
| 404 | o padrão do `renderNotFound` ("Esse endereço não existe.") |

## Critérios de aceite
- [ ] **CA1**: Dada uma lista com 3 notícias de datas diferentes, `GET /noticias` responde 200, mostra as 3 na ordem da mais recente para a mais antiga, cada uma com data em pt-BR ("29 de novembro de 2026" em `<time datetime="2026-11-29">`), título com link para `/noticias/<slug>`, resumo e "Ler notícia". A capa só aparece quando existe.
- [ ] **CA2**: Com lista vazia, `GET /noticias` responde 200 com "Nenhuma notícia publicada ainda." e um link para `/grupos`.
- [ ] **CA3**: `GET /noticias/<slug existente>` responde 200 com `<title>{titulo} · Pace Paulista</title>`, `<h1>` com o título, a data, o resumo, o link "Todas as notícias" para `/noticias` e os blocos do corpo na ordem: `p`, `h2`, `figure` com `img` (src/alt) e `figcaption` só quando há legenda.
- [ ] **CA4**: `GET /noticias/nao-existe` e `GET /noticias/Slug%20Invalido` respondem 404 com a página padrão.
- [ ] **CA5**: Título, resumo, texto, `alt` e legenda com `<script>`/`"` saem escapados (nenhuma tag injetada). No template, nenhum dado da notícia passa por `<%- %>`.
- [ ] **CA6**: Em todas as páginas o menu tem "Notícias" entre "Mapa" e "Sobre". Em `/noticias` e `/noticias/<slug>` o item tem `aria-current="page"` e é o único `aria-current` da página. O rodapé tem o link em "Navegar" (P1).
- [ ] **CA7**: `validateNews(NOTICIAS)` (o conteúdo real do repositório) devolve `[]`, e todo `src` citado existe em `public/img/noticias/`. Esse teste protege o commit de conteúdo que vem depois.
- [ ] **CA8**: `validateNews` aponta slug repetido, slug fora do padrão, data impossível (`2026-02-30`), imagem sem `alt`, `src` fora de `/img/noticias/` e bloco de tipo desconhecido.
- [ ] **CA9**: `fmtDataNoticia('2026-11-29')` devolve "29 de novembro de 2026" mesmo com o processo em `TZ=UTC` ou `America/Sao_Paulo` (sem erro de fuso).
- [ ] **CA10**: Nenhuma migration, dependência ou arquivo JS de cliente novo. As páginas não carregam scripts além dos que o layout já carrega para todas (menu mobile, toast).
- [ ] **CA11**: Sem JS, lista e detalhe funcionam por completo. O item "Notícias" do menu mobile funciona como os outros (mesmo `<nav>`).
- [ ] **CA12**: Em 360 px, sem scroll horizontal novo em `/noticias` e `/noticias/<slug>`, com título longo sem espaço e imagem larga (a imagem se ajusta à largura). Entre 1241 e 1300 px o cabeçalho de desktop não estoura nem quebra linha com o 6º item.
- [ ] **CA13**: Nada de SQL fora de `*.repo.js` (este módulo não tem SQL). `npm test` e `npm run lint` passam.

## Testes esperados
- **unit** (`tests/domain/news.test.js`):
  - conteúdo real válido e imagens existentes (CA7);
  - um caso por tipo de problema do CA8 (6 casos), mais um item completo válido que devolve `[]`;
  - `sortNews` ordena desc, mantém a ordem no empate e não altera a entrada;
  - `findNews` acha e devolve `null`;
  - `fmtDataNoticia` com "29 de novembro de 2026" e "1 de dezembro de 2026" (CA9).
- **unit** (`currentNav`): `/noticias` e `/noticias/x` devolvem `'noticias'`.
- **http** (`tests/http/noticias.test.js`, com `createApp({ news: [...] })` e lista fictícia):
  - lista ordenada com data, link e capa opcional (CA1);
  - lista vazia (CA2);
  - detalhe com os blocos e a legenda opcional (CA3);
  - 404 para inexistente e para slug inválido (CA4);
  - escape (CA5);
  - `aria-current` único em `/noticias`, e o item "Notícias" no header de outra página (`/sobre`) (CA6).
- Ajustar os testes existentes que comparam o header ou o rodapé literalmente, se houver.

## Riscos / perguntas em aberto
### Perguntas (respondidas pelo usuário em 2026-11-29: P1 sim, P2 não, P3 confirmado)
- **P1**: Link "Notícias" também no rodapé ("Navegar", entre "Mapa de encontros" e "Sobre")? **Default: sim.**
- **P2**: Os .docx podem ter listas (com marcadores), links ou negrito. Pelo formato decidido, o orquestrador converte listas em parágrafos e links em texto puro (a URL escrita no texto, sem link clicável). Precisa de bloco de lista (`{ tipo:'ul', itens:[…] }`) ou de link clicável já nesta spec? **Default: não.** Se o conteúdo exigir, entra como ajuste pequeno antes do commit de conteúdo.
- **P3**: Textos do topo da lista (kicker "Notícias", título "Notícias", texto "Novidades do Pace Paulista e da corrida em São Paulo."). Não existem no protótipo: confirmar ou trocar.

### Riscos
- Imagens pesadas (fotos de celular) deixam a página lenta no Render Free. O orquestrador deve redimensionar (~1200 px de largura) e comprimir (alvo < 300 KB cada) antes do commit de conteúdo. Sem `width`/`height` nas imagens pode haver salto de layout ao carregar (aceito: conteúdo temporário).
- O conteúdo é validado em teste (CI) e não no boot. Um commit de conteúdo feito sem CI verde poderia quebrar a página com 500. O deploy automático só roda com o CI verde (AGENTS §10).
- Uma URL `/noticias/x` inexistente marca "Notícias" com `aria-current` na página 404 (mesmo comportamento cosmético de `/grupos/...`).
- Depois da apresentação, com o array vazio, a aba continua no menu mostrando o estado vazio. Se o usuário quiser tirar a aba também, será outra mudança pequena (header, rodapé e rotas).
