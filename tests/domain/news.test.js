import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NOTICIAS } from '../../src/content/noticias.js';
import { findNews, fmtDataNoticia, sortNews, validateNews } from '../../src/domain/news.js';

const valida = () => ({
  slug: 'exemplo',
  titulo: 'Título',
  data: '2026-11-29',
  resumo: 'Resumo.',
  capa: { src: '/img/noticias/a.jpg', alt: 'Capa' },
  corpo: [
    { tipo: 'p', texto: 'Texto.' },
    { tipo: 'h2', texto: 'Intertítulo' },
    { tipo: 'img', src: '/img/noticias/b.png', alt: 'Foto', legenda: 'Legenda' },
  ],
});

// Caixa exata: no Windows o existsSync acha 'Foto.JPG' para 'foto.jpg', e a imagem
// quebraria no Render (Linux). O src validado aponta sempre direto para essa pasta.
const ARQUIVOS = new Set(readdirSync('public/img/noticias'));
const imagensFaltando = (list) =>
  list
    .flatMap((n) => [n.capa?.src, ...n.corpo.filter((b) => b.tipo === 'img').map((b) => b.src)])
    .filter(Boolean)
    .filter((src) => !ARQUIVOS.has(src.slice('/img/noticias/'.length)));

describe('conteúdo real', () => {
  it('é válido e todas as imagens existem (CA7)', () => {
    expect(validateNews(NOTICIAS)).toEqual([]);
    expect(imagensFaltando(NOTICIAS)).toEqual([]);
  });

  it('confere o nome da imagem com a caixa exata', () => {
    const src = '/img/noticias/.GITKEEP';
    expect(imagensFaltando([{ corpo: [{ tipo: 'img', src }] }])).toEqual([src]);
  });
});

describe('validateNews', () => {
  it('aceita um item completo', () => {
    expect(validateNews([valida()])).toEqual([]);
  });

  it('exige array', () => {
    expect(validateNews(null)).toHaveLength(1);
  });

  const quebrar = {
    'slug repetido': () => [valida(), valida()],
    'slug fora do padrão': () => [{ ...valida(), slug: 'Slug Ruim' }],
    'data impossível': () => [{ ...valida(), data: '2026-02-30' }],
    'imagem sem alt': () => [
      { ...valida(), corpo: [{ tipo: 'img', src: '/img/noticias/b.png', alt: ' ' }] },
    ],
    'src fora de /img/noticias/': () => [
      { ...valida(), capa: { src: '/img/outra/a.jpg', alt: 'x' } },
    ],
    'bloco desconhecido': () => [{ ...valida(), corpo: [{ tipo: 'ul', itens: [] }] }],
  };
  it.each(Object.keys(quebrar))('aponta %s (CA8)', (nome) => {
    expect(validateNews(quebrar[nome]())).toHaveLength(1);
  });
});

describe('sortNews e findNews', () => {
  const a = { slug: 'a', data: '2026-01-01' };
  const b = { slug: 'b', data: '2026-03-01' };
  const c = { slug: 'c', data: '2026-01-01' };

  it('ordena por data desc, estável no empate, sem alterar a entrada', () => {
    const lista = [a, b, c];
    expect(sortNews(lista).map((n) => n.slug)).toEqual(['b', 'a', 'c']);
    expect(lista.map((n) => n.slug)).toEqual(['a', 'b', 'c']);
  });

  it('acha pelo slug ou devolve null', () => {
    expect(findNews([a, b], 'b')).toBe(b);
    expect(findNews([a, b], 'x')).toBeNull();
  });
});

describe('fmtDataNoticia', () => {
  it('formata em pt-BR sem erro de fuso (CA9)', () => {
    expect(fmtDataNoticia('2026-11-29')).toBe('29 de novembro de 2026');
    expect(fmtDataNoticia('2026-12-01')).toBe('1 de dezembro de 2026');
  });
});
