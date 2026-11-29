import { Router } from 'express';
import { NOTICIAS } from '../../content/noticias.js';
import { findNews, sortNews } from '../../domain/news.js';
import { isSlug } from '../../domain/slug.js';
import { renderNotFound } from '../../middlewares/notFound.js';

export function createNewsRouter({ news = NOTICIAS } = {}) {
  const router = Router();

  router.get('/noticias', async (_req, res) => {
    await res.renderPage('noticias', {
      title: 'Notícias · Pace Paulista',
      noticias: sortNews(news),
    });
  });

  router.get('/noticias/:slug', async (req, res) => {
    const { slug } = req.params;
    const noticia = isSlug(slug) ? findNews(news, slug) : null;
    if (!noticia) return renderNotFound(res);
    await res.renderPage('noticia', { title: `${noticia.titulo} · Pace Paulista`, noticia });
  });

  return router;
}
