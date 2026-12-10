// Variables d'environnement lues au build. Valeurs par défaut = site de production prévu.
// Sur Vercel : Project Settings > Environment Variables (voir .env.example et README).
const DEFAUT = 'https://gedusnetworks-senegal.org';
const nettoie = (u: string) => u.replace(/\/+$/, '');

export const URL_SITE = nettoie(process.env.PUBLIC_SITE_URL || import.meta.env.PUBLIC_SITE_URL || DEFAUT);
export const FORM_ENDPOINT: string = process.env.PUBLIC_FORM_ENDPOINT || import.meta.env.PUBLIC_FORM_ENDPOINT || '';
export const GOOGLE_VERIF: string = process.env.PUBLIC_GOOGLE_SITE_VERIFICATION || import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || '';
export const BING_VERIF: string = process.env.PUBLIC_BING_SITE_VERIFICATION || import.meta.env.PUBLIC_BING_SITE_VERIFICATION || '';
// Vercel fournit VERCEL_ENV = production | preview | development. Les aperçus ne doivent pas être indexés.
export const EST_PRODUCTION: boolean = (process.env.VERCEL_ENV || 'production') === 'production';
export const DEFAUT_URL = DEFAUT;
