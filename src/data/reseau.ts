// Références reprises du site officiel du réseau : https://gedusnetworksinaction.org/
// (pages À propos, Nos activités, Membres dans le monde). Dernière lecture : décembre 2026.
// Ces éléments décrivent le réseau international. Ils ne sont pas des résultats de la section sénégalaise.

export const RESEAU = {
  nom: 'Global Education US (GEDUS) Networks',
  site: 'https://gedusnetworksinaction.org/',
  creation: 2009,
  accroche: 'Making the world a better place',
  vision:
    "Rendre le monde meilleur : aider les personnes, les familles et les communautés à améliorer leur vie par l'éducation, la santé et l'environnement.",
  fondateur: { nom: 'Daniel Kouaho', titre: 'Président mondial fondateur, défenseur des droits humains' },
  siege: {
    adresse: '50 Greenwood Avenue, Suite A6, Montclair, New Jersey 07042, États-Unis',
    email: 'usa@gedusnetworks.org',
    tel: ['+1 908 285 8620', '+1 908 333 3326'],
  },
  onu: [
    { date: '22 janvier 2025', texte: "Actualité publiée par le réseau : accréditation de GEDUS Networks auprès des Nations unies à New York." },
    { date: '10 juin 2025', texte: "Le Conseil économique et social des Nations unies (ECOSOC) approuve le statut consultatif spécial pour Gedus Networks, Inc. La lettre officielle est publiée sur la page Transparence." },
  ],
  objectifs: [
    'Contribuer à améliorer les capacités des citoyens en santé, en éducation et en environnement',
    "Créer des cadres de concertation, de réflexion et d'action pour améliorer les conditions de vie des populations vulnérables",
    "Renforcer les liens d'amour, d'entraide, de bienveillance, de charité, de fraternité et de générosité",
    'Œuvrer pour le développement des femmes et des jeunes',
    'Initier des activités génératrices de revenus pour les personnes vulnérables',
    'Contribuer à la lutte contre la pauvreté sous toutes ses formes',
    'Mener des actions humanitaires',
  ],
  moyens: [
    "Activités de sensibilisation et d'information",
    'Conférences, séminaires et ateliers de formation',
    'Coaching',
    'Activités génératrices de revenus pour la promotion du genre',
    'Mobilisation et coordination de fonds',
  ],
  pays: [
    { nom: "Côte d'Ivoire", url: 'https://www.gedusnetworks-ci.org/' },
    { nom: 'Guinée', url: 'https://gedusnetworks-guinea.org/' },
    { nom: 'Sénégal', url: '/', ici: true },
    { nom: 'Cameroun', url: 'https://www.gedusnetworks-cameroon.org/' },
    { nom: 'Burundi', url: '' },
    { nom: 'Niger', url: '' },
    { nom: 'Bénin', url: '' },
  ],
  // Programmes mentionnés sur la page « Nos activités » du réseau
  programmes: [
    {
      slug: 'filles-brillantes-maths',
      titre: "Programme « Bright Math's Girls »",
      portee: "Pays d'Afrique du réseau",
      resume:
        "Une aide mensuelle aux filles les plus brillantes pour qu'elles étudient dans des conditions de vie acceptables et obtiennent de meilleurs résultats scolaires.",
      points: ['Aide mensuelle aux filles', 'Conditions de vie acceptables pour étudier', 'Meilleurs résultats scolaires'],
      secteur: 'education-formation',
      icone: '📘',
    },
    {
      slug: 'sante-hygiene',
      titre: 'Programme Santé et hygiène',
      portee: "Pays d'Afrique du réseau",
      resume:
        "Des ateliers, des fournitures et un suivi sur l'importance du lavage des mains pour toute la famille et sur la filtration de l'eau de boisson au point d'usage.",
      points: ['Ateliers sur le lavage des mains', "Filtration de l'eau de boisson au point d'usage", 'Fournitures et suivi'],
      secteur: 'sante',
      icone: '💧',
    },
    {
      slug: 'education-adultes',
      titre: 'Programme Éducation des adultes',
      portee: "Pays d'Afrique du réseau",
      resume:
        "Des ateliers, des cours d'alphabétisation et des fournitures : lecture, écriture et calcul de base, avec un accent sur les femmes et les jeunes.",
      points: ['Alphabétisation de base : lire et écrire', 'Calcul de base', 'Ateliers, fournitures et suivi'],
      secteur: 'education-formation',
      icone: '✏️',
    },
    {
      slug: 'micro-entreprise',
      titre: 'Programme Micro-entreprise',
      portee: "Pays d'Afrique du réseau",
      resume:
        "La mise en place d'une institution de microfinance, des ateliers sur les compétences entrepreneuriales, la planification et la gestion d'activité.",
      points: ['Institution de microfinance', 'Compétences entrepreneuriales', "Planification et gestion d'activité"],
      secteur: 'developpement-economique-social',
      icone: '🧵',
    },
  ],
  mission: {
    madres: "Aider 250 à 300 mères célibataires tous les trois mois dans chaque pays africain du réseau, selon la page « Nos activités » du site officiel.",
  },
  programmeUsa: {
    titre: 'Programme de conseil aux femmes (WCP), États-Unis',
    resume:
      "Des soins de beauté gratuits (coiffure, ongles, massage) associés à de l'éducation sur la parentalité, la santé, la gestion financière et les compétences de vie, avec un entretien privé avec un conseiller.",
  },
} as const;

export type Programme = (typeof RESEAU.programmes)[number];
