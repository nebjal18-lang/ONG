export interface Secteur {
  slug: string;
  titre: string;
  court: string;
  accroche: string;
  resume: string;
  photo: string;
  tint: string;
  domaines: string[];
  question: string;
  partenaires: string[];
}

export const SECTEURS: Secteur[] = [
  {
    slug: 'sante',
    titre: 'Santé communautaire',
    court: 'Santé',
    accroche: 'Pouvoir rejoindre le bon service de santé à temps.',
    resume:
      "Soins de proximité, santé maternelle et infantile, prévention et formation des soignants, avec les districts sanitaires.",
    photo: '/images/photos/sante-zoom.jpg',
    tint: '#E3EEF6',
    domaines: [
      'Soins de proximité et prévention',
      'Santé maternelle et infantile',
      'Formation des soignants, par exemple des sages-femmes',
      'Protection de la santé des enfants face aux risques climatiques, comme les inondations',
    ],
    question:
      'Le district sanitaire précise le besoin, fournit les données locales et désigne un référent. GEDUS monte le projet avec lui.',
    partenaires: ['Districts sanitaires', 'Hôpitaux partenaires', 'Fondations de santé', 'Organismes médicaux européens'],
  },
  {
    slug: 'education-formation',
    titre: 'Éducation et formation',
    court: 'Éducation et formation',
    accroche: "Aider chaque enfant et chaque jeune à apprendre et à trouver sa voie.",
    resume:
      "Scolarisation, alphabétisation et apprentissage d'un métier, avec les écoles, les communes et les familles.",
    photo: '/images/photos/journal-note.jpg',
    tint: '#F8E9D2',
    domaines: [
      'Scolarisation des enfants hors école et suivi des réinscriptions',
      'Construction ou réhabilitation de salles de classe avec la commune',
      'Insertion des jeunes par la formation, y compris numérique',
      "Orientation vers les bourses d'études à l'étranger",
    ],
    question:
      "Avec l'école partenaire : faut-il construire, faire revenir des enfants en classe, ou ouvrir une formation ? La réponse décide du bon porteur et du bon financement.",
    partenaires: ['Écoles et réseaux éducatifs', 'Communes', 'Ambassades', 'Programmes européens pour la jeunesse'],
  },
  {
    slug: 'droits-humains-paix',
    titre: 'Droits humains et paix',
    court: 'Droits humains et paix',
    accroche: 'Permettre à chacun de faire entendre sa voix.',
    resume:
      "État civil, protection de l'enfance, droits des femmes, participation citoyenne et dialogue local.",
    photo: '/images/photos/a-propos.jpg',
    tint: '#F2E4E1',
    domaines: [
      "Protection de l'enfance et justice juvénile",
      'Droits des femmes et des filles',
      'Participation citoyenne, par exemple des observateurs du budget communal',
      'Soutien à des collectifs locaux de défense des droits',
    ],
    question:
      "Quelle organisation de femmes ou de défense des droits travaille déjà sur le problème et souhaite porter sa propre demande ? GEDUS l'accompagne sans se substituer à elle.",
    partenaires: ['Associations de femmes', 'Organisations de défense des droits', 'Ambassades', 'Fonds internationaux'],
  },
  {
    slug: 'developpement-durable',
    titre: 'Développement durable',
    court: 'Développement durable',
    accroche: 'Protéger le littoral, la terre et l’eau avec ceux qui en vivent.',
    resume:
      "Eau, assainissement, déchets, biodiversité, restauration des terres et climat, avec les usagers des sites.",
    photo: '/images/photos/hero-pirogues.jpg',
    tint: '#E1EBDD',
    domaines: [
      'Restauration de mangroves et de terres menacées par l’érosion',
      'Collecte, tri et recyclage des déchets',
      'Eau potable et assainissement',
      'Conservation de la nature avec les riverains',
    ],
    question:
      "Pour chaque site : qui autorise les travaux, qui prouve l'usage actuel du terrain et sa dégradation, et qui prend en charge l'entretien ?",
    partenaires: ['Communes', 'Usagers et riverains', 'Services de l’État', 'Fondations environnementales'],
  },
  {
    slug: 'developpement-economique-social',
    titre: 'Développement économique et social',
    court: 'Développement économique et social',
    accroche: 'Faire progresser les revenus des familles, de la pêche aux coopératives.',
    resume:
      "Emploi des jeunes, revenus des femmes, agriculture, élevage, transformation et pêche.",
    photo: '/images/photos/economie-zoom.jpg',
    tint: '#DFE9F0',
    domaines: [
      'Revenus des femmes, notamment dans la transformation du poisson',
      'Stockage, transformation et conditionnement des produits agricoles',
      'Formation professionnelle et entrepreneuriat des jeunes',
      'Sécurité sanitaire et commerce du poisson',
    ],
    question:
      'Quelle coopérative a une activité réelle, des chiffres de production, un débouché et, si nécessaire, la capacité de cofinancer ?',
    partenaires: ['Coopératives', 'Organisations de producteurs', 'Fédérations de pêche', 'Programmes de développement rural'],
  },
];

export const secteurParSlug = (slug: string) => SECTEURS.find((s) => s.slug === slug)!;
