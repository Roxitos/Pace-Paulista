import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';

const news = [
  {
    slug: 'antiga',
    titulo: 'Notícia antiga',
    data: '2026-10-01',
    resumo: 'Resumo antigo.',
    corpo: [{ tipo: 'p', texto: 'Só texto.' }],
  },
  {
    slug: 'recente',
    titulo: 'Notícia recente',
    data: '2026-11-29',
    resumo: 'Resumo recente.',
    capa: { src: '/img/noticias/capa.jpg', alt: 'Capa da recente' },
    corpo: [
      { tipo: 'p', texto: 'Primeiro parágrafo.' },
      { tipo: 'h2', texto: 'Um intertítulo' },
      { tipo: 'img', src: '/img/noticias/foto.jpg', alt: 'Uma foto', legenda: 'Com legenda' },
      { tipo: 'img', src: '/img/noticias/outra.png', alt: 'Sem legenda' },
    ],
  },
  {
    slug: 'meio',
    titulo: 'Notícia do meio',
    data: '2026-10-15',
    resumo: 'Resumo do meio.',
    corpo: [{ tipo: 'p', texto: 'x' }],
  },
];

const get = (url, list = news) => request(createApp({ news: list })).get(url);

describe('GET /noticias', () => {
  it('lista da mais recente para a mais antiga, com data, link e capa opcional (CA1)', async () => {
    const res = await get('/noticias');
    expect(res.status).toBe(200);
    const t = res.text;
    expect(t).toContain('<title>Notícias · Pace Paulista</title>');
    expect(t.indexOf('Notícia recente')).toBeLessThan(t.indexOf('Notícia do meio'));
    expect(t.indexOf('Notícia do meio')).toBeLessThan(t.indexOf('Notícia antiga'));
    expect(t).toContain('<time datetime="2026-11-29">29 de novembro de 2026</time>');
    expect(t).toContain('<a href="/noticias/recente">Notícia recente</a>');
    expect(t).toContain('Resumo recente.');
    expect(t).toContain('Ler notícia');
    expect(t.match(/<img /g)).toHaveLength(1);
  });

  it('mostra o estado vazio (CA2)', async () => {
    const res = await get('/noticias', []);
    expect(res.status).toBe(200);
    expect(res.text).toContain('Nenhuma notícia publicada ainda.');
    expect(res.text).toContain('href="/grupos"');
  });

  it('marca só "Notícias" no menu, entre Mapa e Sobre, e põe o link no rodapé (CA6)', async () => {
    const t = (await get('/noticias')).text;
    expect(t.match(/aria-current="page"/g)).toHaveLength(1);
    expect(t).toContain('<a href="/noticias" data-nav="noticias" aria-current="page">Notícias</a>');
    expect(t.indexOf('data-nav="mapa"')).toBeLessThan(t.indexOf('data-nav="noticias"'));
    expect(t.indexOf('data-nav="noticias"')).toBeLessThan(t.indexOf('data-nav="sobre"'));
    expect(t).toContain('<li><a href="/noticias">Notícias</a></li>');
  });

  it('aparece no menu das outras páginas, sem aria-current', async () => {
    const t = (await get('/sobre')).text;
    expect(t).toContain('<a href="/noticias" data-nav="noticias">Notícias</a>');
  });
});

describe('GET /noticias/:slug', () => {
  it('mostra título, data, resumo, voltar e os blocos na ordem (CA3)', async () => {
    const res = await get('/noticias/recente');
    expect(res.status).toBe(200);
    const t = res.text;
    expect(t).toContain('<title>Notícia recente · Pace Paulista</title>');
    expect(t).toContain('<h1 class="display">Notícia recente</h1>');
    expect(t).toContain('29 de novembro de 2026');
    expect(t).toContain('Resumo recente.');
    expect(t).toMatch(/<a class="back" href="\/noticias">[\s\S]*Todas as notícias/);
    const ordem = [
      'Primeiro parágrafo.',
      '<h2>Um intertítulo</h2>',
      'src="/img/noticias/foto.jpg" alt="Uma foto"',
    ];
    const pos = ordem.map((s) => t.indexOf(s));
    expect(pos.every((p) => p > 0)).toBe(true);
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
    expect(t).toContain('<figcaption>Com legenda</figcaption>');
    expect(t.match(/<figcaption>/g)).toHaveLength(1);
  });

  it('responde 404 para slug inexistente ou inválido (CA4)', async () => {
    for (const url of ['/noticias/nao-existe', '/noticias/Slug%20Invalido']) {
      const res = await get(url);
      expect(res.status).toBe(404);
      expect(res.text).toContain('Esse endereço não existe.');
    }
  });

  it('escapa todos os textos da notícia (CA5)', async () => {
    const xss = '<script>alert("x")</script>';
    const item = {
      slug: 'xss',
      titulo: `T ${xss}`,
      data: '2026-11-29',
      resumo: `R ${xss}`,
      capa: { src: '/img/noticias/c.jpg', alt: `A "${xss}` },
      corpo: [
        { tipo: 'p', texto: xss },
        { tipo: 'img', src: '/img/noticias/f.jpg', alt: `B "${xss}`, legenda: xss },
      ],
    };
    for (const url of ['/noticias', '/noticias/xss']) {
      const t = (await get(url, [item])).text;
      expect(t).not.toContain('<script>alert');
      expect(t).toContain('&lt;script&gt;');
    }
  });
});
