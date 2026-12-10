import type { APIRoute } from 'astro';
import brut from '../content-raw/robots.txt?raw';
import { URL_SITE, EST_PRODUCTION, DEFAUT_URL } from '../data/env';

export const GET: APIRoute = () => {
  const texte = EST_PRODUCTION
    ? brut.replaceAll(DEFAUT_URL, URL_SITE)
    : '# Déploiement d\'aperçu : non indexé.\nUser-agent: *\nDisallow: /\n';
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
