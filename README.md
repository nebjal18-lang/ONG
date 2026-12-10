# GEDUS Networks Sénégal — site web

Site statique Astro. Identité (logo, couleurs, police) reprise du site officiel gedusnetworksinaction.org.

## Commandes
```
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

## Où modifier le contenu
| Quoi | Fichier |
|---|---|
| Contacts, agrément, e-mail, adresse | `src/data/site.ts` |
| Bureau | `src/data/equipe.ts` |
| 5 secteurs | `src/data/secteurs.ts` |
| Fiches projet | `src/data/projets.ts` |
| Couleurs | `src/styles/global.css` (variables `:root`) |
| Domaine (sitemap, SEO) | `astro.config.mjs` et `src/data/site.ts` |

## Mise en ligne sur Vercel (build automatique)

Le dossier `site/` est un projet Vercel complet : `vercel.json` fixe l'installation (`npm ci`), le build (`npm run build`), le dossier `dist`, les en-têtes de sécurité et le cache.

### Option A — automatique (recommandée)
1. Créer un dépôt GitHub vide, puis dans `site/` : `git add -A && git commit -m "Site GEDUS Sénégal" && git branch -M main && git remote add origin <URL> && git push -u origin main`.
2. Sur vercel.com : **Add New > Project > Import** le dépôt. Aucun réglage à modifier (framework Astro détecté). **Deploy**.
3. Chaque `git push` sur `main` redéploie la production. Chaque autre branche ou pull request crée un **aperçu** non indexé.

### Option B — script
`.\scripts\vercel-setup.ps1 -SiteUrl https://votre-domaine.org -FormEndpoint https://formspree.io/f/XXXX` : connexion, liaison, variables, déploiement.

### Variables d'environnement (facultatives)
| Variable | Rôle |
|---|---|
| `PUBLIC_SITE_URL` | Domaine définitif : sitemap, canonique, robots.txt, llms.txt, JSON-LD |
| `PUBLIC_FORM_ENDPOINT` | Adresse Formspree des formulaires |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Vérification Search Console |
| `PUBLIC_BING_SITE_VERIFICATION` | Vérification Bing Webmaster |

Vercel fournit aussi `VERCEL_ENV` : hors production, le site ajoute `noindex` et un robots.txt fermé.

### Après le premier déploiement
- Ajouter le domaine : Project > Settings > Domains, puis mettre à jour `PUBLIC_SITE_URL` et redéployer.
- Créer le formulaire sur formspree.io et renseigner `PUBLIC_FORM_ENDPOINT`.
- Soumettre `/sitemap-index.xml` dans Search Console et Bing Webmaster.
- Remplacer le logo JPG par un SVG fourni par le siège, et les illustrations par de vraies photos (avec accord des personnes).

## Photos
Les images de `public/images/photos/` sont des illustrations recadrées depuis `GEDUS_Maquettes_V2.pdf`. Ce ne sont pas des photos d'actions de GEDUS : les remplacer par des photos réelles (avec accord des personnes) avant la mise en ligne, en gardant les mêmes noms de fichier. Taille conseillée : 1200 px de large.

## Polices
Titres : Gloock. Texte : Open Sans. Installées via npm (`@fontsource`), donc servies par le site lui-même, sans Google Fonts.
