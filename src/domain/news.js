import { isSlug } from './slug.js';

const SRC_RE = /^\/img\/noticias\/[A-Za-z0-9._-]+\.(jpe?g|png|webp)$/;
const DATA_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isSrc = (v) => typeof v === 'string' && SRC_RE.test(v) && !v.includes('..');

function isCalendarDate(iso) {
  const m = typeof iso === 'string' ? DATA_RE.exec(iso) : null;
  if (!m) return false;
  const [a, mes, d] = m.slice(1).map(Number);
  const dt = new Date(Date.UTC(a, mes - 1, d));
  return dt.getUTCFullYear() === a && dt.getUTCMonth() === mes - 1 && dt.getUTCDate() === d;
}

function checkBlock(b, i, problems) {
  const at = `bloco ${i}`;
  if (b?.tipo === 'p' || b?.tipo === 'h2') {
    if (!isText(b.texto)) problems.push(`${at}: texto vazio`);
  } else if (b?.tipo === 'img') {
    if (!isSrc(b.src)) problems.push(`${at}: src inválido: ${b.src}`);
    if (!isText(b.alt)) problems.push(`${at}: imagem sem alt`);
    if (b.legenda !== undefined && typeof b.legenda !== 'string') {
      problems.push(`${at}: legenda inválida`);
    }
  } else {
    problems.push(`${at}: tipo desconhecido`);
  }
}

// Devolve os problemas do conteúdo (vazio = ok). Não lança: o teste é quem reprova.
export function validateNews(list) {
  if (!Array.isArray(list)) return ['NOTICIAS precisa ser um array.'];
  const problems = [];
  const seen = new Set();
  list.forEach((n, idx) => {
    const id = isSlug(n?.slug) ? n.slug : `#${idx}`;
    const add = (msg) => problems.push(`${id}: ${msg}`);
    if (!isSlug(n?.slug)) add('slug inválido');
    else if (seen.has(n.slug)) add(`slug repetido: ${n.slug}`);
    else seen.add(n.slug);
    const titulo = n?.titulo;
    if (typeof titulo !== 'string' || titulo !== titulo.trim() || !titulo || titulo.length > 120) {
      add('título vazio ou longo demais');
    }
    if (!isCalendarDate(n?.data)) add(`data inválida: ${n?.data}`);
    if (!isText(n?.resumo) || n.resumo.length > 300) add('resumo vazio ou longo demais');
    if (n?.capa !== undefined) {
      if (!isSrc(n.capa?.src)) add(`src inválido: ${n.capa?.src}`);
      if (!isText(n.capa?.alt)) add('capa sem alt');
    }
    if (!Array.isArray(n?.corpo) || n.corpo.length === 0) add('corpo vazio');
    else {
      const blockProblems = [];
      n.corpo.forEach((b, i) => checkBlock(b, i, blockProblems));
      blockProblems.forEach(add);
    }
  });
  return problems;
}

// Cópia ordenada da mais recente para a mais antiga; o sort é estável no empate.
export function sortNews(list) {
  return [...list].sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : 0));
}

export function findNews(list, slug) {
  return list.find((n) => n.slug === slug) ?? null;
}

const FMT = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

// Formata em UTC: new Date('2026-11-29') é meia-noite UTC e viraria dia 28 no fuso de SP.
export function fmtDataNoticia(iso) {
  const [a, m, d] = iso.split('-').map(Number);
  return FMT.format(new Date(Date.UTC(a, m - 1, d)));
}
