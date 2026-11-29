// Notícias temporárias (M12, spec 026). Para tirar do ar: esvaziar o array e apagar
// as imagens em public/img/noticias/. Formato validado por tests/domain/news.test.js.
//
// Cada item:
// {
//   slug: 'exemplo', titulo: 'Título', data: '2026-11-29', resumo: 'Uma ou duas frases.',
//   capa: { src: '/img/noticias/x.jpg', alt: 'Descrição' },   // opcional
//   corpo: [
//     { tipo: 'p', texto: '…' }, { tipo: 'h2', texto: '…' },
//     { tipo: 'img', src: '/img/noticias/y.jpg', alt: '…', legenda: 'opcional' },
//   ],
// }
export const NOTICIAS = [];
