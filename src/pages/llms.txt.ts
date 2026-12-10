import type { APIRoute } from 'astro';
import brut from '../content-raw/llms.txt?raw';
import { URL_SITE, DEFAUT_URL } from '../data/env';

export const GET: APIRoute = () =>
  new Response(brut.replaceAll(DEFAUT_URL, URL_SITE), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
