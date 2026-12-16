import { URL_SITE, FORM_ENDPOINT } from './env';
export const SITE = {
  nom: 'GEDUS Networks Sénégal',
  nomLong: 'GEDUS Networks Sénégal (Global Education US Networks)',
  url: URL_SITE,
  formEndpoint: FORM_ENDPOINT,
  siteReseau: 'https://gedusnetworksinaction.org/',
  description:
    "GEDUS Networks Sénégal est une organisation non gouvernementale qui construit avec les habitants des projets de santé, d'éducation, de droits humains, de développement durable et d'économie locale.",
  agrement: '25 octobre 2023', // confirmé par l'arrêté du Ministère de l'Intérieur
  agrementNature: "arrêté du ministre de l'Intérieur portant agrément d'une organisation non gouvernementale",
  siege: 'Immeuble 4C, Central Park, en face de la SENELEC, Dakar',
  boitePostale: 'BP 27155, Dakar',
  ninea: '010722660',
  contacts: [
    { nom: 'Paul Ndeb Basse', fonction: 'Président de GEDUS Networks Sénégal', tel: '+221 78 652 15 58' },
    { nom: 'Younouss Yade', fonction: 'Secrétaire général', tel: '+221 76 024 14 42' },
  ],
  // À compléter dès réception : adresse, e-mail, WhatsApp.
  // Adresse du projet GEDUS Sénégal indiquée dans le dossier d'agrément (août 2023). À vérifier : boîte active.
  email: 'senegal.projects@gedusnetworks.org',
  // Adresse du représentant publiée sur la page « Membres dans le monde » du réseau.
  emailRepresentant: 'senegal.president.paulbasse@gedusnetworks.org',
  adresse: 'Immeuble 4C, Central Park, Dakar',
};

export const telHref = (t: string) => 'tel:' + t.replace(/\s/g, '');
