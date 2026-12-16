// Génère les visuels réseaux sociaux (1080x1080) dans communication/visuels/. Lancer : node scripts/visuels.cjs
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const OUT = path.join(R, 'communication', 'visuels');
fs.mkdirSync(OUT, { recursive: true });
const BLEU = '#021373', ORANGE = '#D97218', CREME = '#FBF9F4', MARINE = '#0b1a4a';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (t, n) => { const m = []; let l = ''; for (const w of String(t).split(' ')) { if ((l + ' ' + w).trim().length > n) { m.push(l); l = w; } else l = (l + ' ' + w).trim(); } if (l) m.push(l); return m; };
const lignes = (arr, x, y, size, fill, lh, fam = 'Arial,sans-serif', poids = 400) => arr.map((t, i) => `<text x="${x}" y="${y + i * lh}" font-family="${fam}" font-size="${size}" font-weight="${poids}" fill="${fill}">${esc(t)}</text>`).join('');
const SER = 'Georgia,serif';
const pied = (fond = 'clair') => `<rect x="0" y="1000" width="1080" height="80" fill="${fond === 'clair' ? BLEU : 'rgba(0,0,0,.25)'}"/><text x="60" y="1050" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#fff">GEDUS Networks Sénégal</text><text x="1020" y="1050" text-anchor="end" font-family="Arial,sans-serif" font-size="26" fill="#fff">gedusnetworks-senegal.org</text>`;
const svg = (corps) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080">${corps}</svg>`);
const fond = (c) => sharp({ create: { width: 1080, height: 1080, channels: 3, background: c } });
const save = async (img, nom) => { await img.jpeg({ quality: 88 }).toFile(path.join(OUT, nom)); console.log(nom); };

const DOMAINES = [
  ['1', 'Santé', 'Des soins plus proches, un suivi sans rupture, des équipes de santé soutenues.'],
  ['2', 'Éducation et formation', 'Des écoles où chaque fille et chaque garçon apprend dans de bonnes conditions.'],
  ['3', 'Développement durable', 'Protéger la terre et la mer avec ceux qui en vivent.'],
  ['4', 'Développement économique et social', 'Des revenus durables pour les femmes, les jeunes et les coopératives.'],
  ['5', 'Droits humains et paix', 'Faire entendre chaque voix et faciliter le dialogue.'],
];
const PROJETS = [
  ['froid-solaire-peche', 'education', 'Du froid solaire pour conserver le poisson', 'Un service de conservation partagé avec les transformatrices.'],
  ['continuite-soins-maternels', 'sante', 'Continuité des soins maternels', 'Mieux suivre les femmes enceintes entre le poste de santé et la maternité.'],
  ['restauration-mangrove', 'mangrove-large', 'Restaurer une mangrove avec ses usagers', 'Replanter avec les habitants et suivre la reprise.'],
  ['latrines-hygiene', 'droits', 'Latrines scolaires et hygiène menstruelle', 'Pour que les filles restent à l\'école tous les jours du mois.'],
  ['jardins-potagers', 'jardins', 'Des jardins potagers dans les écoles', 'Diversifier les repas des cantines avec les élèves.'],
  ['femmes-rurales', 'economie', 'Entrepreneuriat des femmes rurales', 'Gestion, comptabilité simplifiée et vente des produits.'],
];
const DOCS = [
  ['agrement', 'arrete-agrement-2023.jpg', 'Agréée par l\'État du Sénégal', 'Ce document prouve que le ministre de l\'Intérieur a agréé l\'ONG le 25 octobre 2023.'],
  ['ninea', 'ninea-2023.jpg', 'Immatriculée : NINEA 010722660', 'Ce document prouve l\'existence officielle de l\'ONG (ANSD, 30 octobre 2023).'],
  ['statut-us', 'irs-501c3-2009.jpg', 'Siège reconnu aux États-Unis', 'Ce document prouve que le siège du réseau est exonéré d\'impôt fédéral (501(c)(3)).'],
];
const FAQ = [
  ['Avez-vous déjà réalisé des projets au Sénégal ?', 'Nos projets sont en préparation. Nous n\'annonçons aucun résultat sans preuve.'],
  ['Où trouver vos documents officiels ?', 'Agrément, NINEA, lettre de l\'ONU : tout est publié sur la page Transparence.'],
  ['Comment proposer un besoin local ?', 'Une commune, une école ou un groupement remplit une fiche simple sur notre site.'],
];

(async () => {
  // 1. Domaines
  for (const [n, t, d] of DOMAINES) {
    const tl = wrap(t, 20), dl = wrap(d, 34);
    await save(fond(BLEU).composite([{ input: svg(
      `<circle cx="900" cy="170" r="420" fill="${MARINE}"/><text x="70" y="250" font-family="${SER}" font-size="230" font-weight="700" fill="${ORANGE}">${n}</text>
       <text x="70" y="330" font-family="Arial,sans-serif" font-size="30" letter-spacing="4" fill="#cdd3f5">NOS 5 DOMAINES D'ACTION</text>
       ${lignes(tl, 70, 470, 84, '#fff', 100, SER, 700)}
       <rect x="70" y="${470 + tl.length * 100 - 50}" width="100" height="8" fill="${ORANGE}"/>
       ${lignes(dl, 70, 470 + tl.length * 100 + 60, 40, '#e6e9fb', 56)}
       ${pied('sombre')}`) }]), `domaine-${n}.jpg`);
  }
  // 2. Projets
  for (const [slug, photo, t, d] of PROJETS) {
    const tl = wrap(t, 26), dl = wrap(d, 44);
    const img = await sharp(path.join(R, 'public/images/photos', photo + '.jpg')).resize(1080, 560, { fit: 'cover' }).toBuffer();
    await save(fond(BLEU).composite([{ input: img, left: 0, top: 0 }, { input: svg(
      `<rect x="60" y="500" width="330" height="64" rx="32" fill="${ORANGE}"/><text x="225" y="543" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#fff">EN PRÉPARATION</text>
       ${lignes(tl, 60, 660, 60, '#fff', 72, SER, 700)}
       ${lignes(dl, 60, 660 + tl.length * 72 + 30, 34, '#e6e9fb', 48)}
       ${pied('sombre')}`) }]), `projet-${slug}.jpg`);
  }
  // 3. Documents
  for (const [slug, f, t, d] of DOCS) {
    const meta = await sharp(path.join(R, 'public/images/docs', f)).metadata();
    const h = 600, w = Math.min(960, Math.round(meta.width * h / meta.height));
    const doc = await sharp(path.join(R, 'public/images/docs', f)).resize(w, h, { fit: 'inside' }).toBuffer();
    const m2 = await sharp(doc).metadata();
    const dl = wrap(d, 50), tl = wrap(t, 30);
    await save(fond(CREME).composite([
      { input: svg(`<rect x="${Math.round((1080 - m2.width) / 2) - 8}" y="52" width="${m2.width + 16}" height="${m2.height + 16}" fill="#fff" stroke="#d8d4c8" stroke-width="2"/>`) },
      { input: doc, left: Math.round((1080 - m2.width) / 2), top: 60 },
      { input: svg(`<text x="60" y="${60 + m2.height + 80}" font-family="Arial,sans-serif" font-size="26" letter-spacing="3" fill="${ORANGE}" font-weight="700">UN DOCUMENT, UNE PREUVE</text>
       ${lignes(tl, 60, 60 + m2.height + 150, 56, BLEU, 64, SER, 700)}
       ${lignes(dl, 60, 60 + m2.height + 150 + tl.length * 64 + 20, 30, '#333', 42)}
       ${pied('clair')}`) },
    ]), `document-${slug}.jpg`);
  }
  // 4. FAQ
  let i = 1;
  for (const [q, a] of FAQ) {
    const ql = wrap(q, 24), al = wrap(a, 38);
    await save(fond(BLEU).composite([{ input: svg(
      `<text x="60" y="190" font-family="${SER}" font-size="220" font-weight="700" fill="${ORANGE}">?</text>
       ${lignes(ql, 60, 380, 72, '#fff', 86, SER, 700)}
       <rect x="60" y="${380 + ql.length * 86 - 30}" width="100" height="8" fill="${ORANGE}"/>
       ${lignes(al, 60, 380 + ql.length * 86 + 50, 38, '#e6e9fb', 54)}
       ${pied('sombre')}`) }]), `faq-${i++}.jpg`);
  }
  // 4b. Carte ECOSOC (sans image du PDF)
  {
    const tl = wrap('Le réseau GEDUS reconnu par les Nations unies', 22);
    const dl = wrap('Le 10 juin 2025, le Conseil économique et social (ECOSOC) a accordé le statut consultatif spécial à Gedus Networks, Inc. Lettre officielle du 12 juin 2025.', 40);
    await save(fond(BLEU).composite([{ input: svg(
      `<circle cx="940" cy="150" r="380" fill="${MARINE}"/>
       <text x="60" y="190" font-family="Arial,sans-serif" font-size="26" letter-spacing="4" font-weight="700" fill="${ORANGE}">UN DOCUMENT, UNE PREUVE</text>
       ${lignes(tl, 60, 340, 80, '#fff', 96, SER, 700)}
       <rect x="60" y="${340 + tl.length * 96 - 40}" width="100" height="8" fill="${ORANGE}"/>
       ${lignes(dl, 60, 340 + tl.length * 96 + 50, 36, '#e6e9fb', 52)}
       <text x="60" y="900" font-family="Arial,sans-serif" font-size="26" fill="#cdd3f5">Statut du siège américain du réseau, pas de chaque section.</text>
       <text x="60" y="945" font-family="Arial,sans-serif" font-size="26" fill="#cdd3f5">Lettre complète : page Transparence du site.</text>
       ${pied('sombre')}`) }]), 'document-ecosoc.jpg');
  }
  // 5. Photo de profil et bannière Facebook
  const logo = await sharp(path.join(R, 'public/images/logo-gedus-400.jpg')).resize(360, 360, { fit: 'contain', background: '#fff' }).toBuffer();
  await save(sharp({ create: { width: 1080, height: 1080, channels: 3, background: '#fff' } }).composite([{ input: logo, left: 360, top: 360 }]), 'profil-logo.jpg');
  const ban = await sharp(path.join(R, 'public/images/og-gedus.jpg')).resize(1640, 624, { fit: 'cover' }).toBuffer();
  await sharp(ban).jpeg({ quality: 88 }).toFile(path.join(OUT, 'banniere-facebook.jpg'));
  console.log('banniere-facebook.jpg');
})();
