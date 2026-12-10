import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Le domaine vient de la variable PUBLIC_SITE_URL (voir .env.example). Défaut : domaine provisoire.
const site = (process.env.PUBLIC_SITE_URL || 'https://gedusnetworks-senegal.org').replace(/\/+$/, '');
export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/merci/') && !p.includes('/404') })],
});
