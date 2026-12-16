// Faits tirés du dossier d'agrément (août 2023) et de l'arrêté du 25 octobre 2023.
// Rien ici n'est un résultat de terrain : ce sont des actes juridiques et des programmes prévus.

export const AGREMENT = {
  date: '25 octobre 2023',
  autorite: "Ministère de l'Intérieur du Sénégal",
  nature: "Arrêté portant agrément d'une organisation non gouvernementale",
  denomination: 'Global Education US Networks (GEDUS NETWORKS)',
  siege: 'Immeuble 4C, Central Park, en face de la SENELEC, Dakar',
  decret: 'décret n° 2022-1676 du 16 septembre 2022 fixant les modalités d\'intervention des ONG au Sénégal',
  commission: 'Commission interministérielle consultative, séance du 17 août 2023',
  domaines: [
    'la santé',
    "les droits de l'homme et la paix",
    "l'éducation",
    'le développement durable',
    'le développement économique et social',
  ],
  copie: '/images/docs/arrete-agrement-2023.jpg',
} as const;

export const STATUT_FISCAL = {
  texte:
    "Le siège du réseau, Global Education US Networks Inc., est reconnu aux États-Unis comme organisme à but non lucratif exonéré de l'impôt fédéral (section 501(c)(3)). La lettre de l'administration fiscale américaine date du 18 décembre 2009 ; l'exonération prend effet le 30 juin 2009.",
  copie: '/images/docs/irs-501c3-2009.jpg',
} as const;

export const HISTOIRE = [
  { date: '30 juin 2009', titre: 'Naissance du réseau', texte: "Global Education US Networks Inc. est fondé dans l'État du New Jersey (États-Unis) par Daniel Kouaho. Son exonération fiscale 501(c)(3) prend effet ce jour-là." },
  { date: '4 février 2021', titre: "Décision d'implanter l'ONG au Sénégal", texte: "Le conseil d'administration mondial adopte à l'unanimité la décision de créer une représentation en Afrique de l'Ouest, avec un siège à Dakar." },
  { date: '11 février 2021', titre: 'Un représentant pays à Dakar', texte: "Paul Ndeb Basse est désigné représentant résident au Sénégal et coordonnateur de programmes, pour trois ans renouvelables." },
  { date: '11 février 2022', titre: 'Un bureau local et des commissaires aux comptes', texte: "Le bureau local de douze membres et le commissariat aux comptes de deux membres sont adoptés, puis déposés avec les documents du siège." },
  { date: '17 août 2023', titre: 'Examen du dossier par l\'État', texte: "La Commission interministérielle consultative examine le dossier d'agrément de l'organisation." },
  { date: '25 octobre 2023', titre: 'Agrément par arrêté', texte: "Le ministre de l'Intérieur agrée l'organisation en qualité d'ONG, dans cinq domaines : santé, droits de l'homme et paix, éducation, développement durable, développement économique et social." },
  { date: '30 octobre 2023', titre: 'Immatriculation statistique (NINEA)', texte: "L'Agence nationale de la statistique et de la démographie attribue à l'organisation le numéro NINEA 010722660." },
  { date: '22 janvier 2025', titre: 'Accréditation annoncée à New York', texte: "Actualité publiée par le réseau sur son site : accréditation de GEDUS Networks auprès des Nations unies à New York." },
  { date: '10 juin 2025', titre: 'Statut consultatif spécial auprès de l\'ONU', texte: "Le Conseil économique et social des Nations unies (ECOSOC) approuve l'octroi du statut consultatif spécial à Gedus Networks, Inc. Lettre officielle du 12 juin 2025." },
] as const;

// Fonctions du bureau local telles que déclarées en février 2022 (sans les noms, qui évoluent).
export const BUREAU_FONCTIONS = [
  { fonction: 'Représentant pays, coordonnateur de programmes', groupe: 'Direction' },
  { fonction: 'Secrétaire général, représentant pays adjoint', groupe: 'Direction' },
  { fonction: 'Secrétaire générale adjointe', groupe: 'Direction' },
  { fonction: 'Trésorier général', groupe: 'Finances' },
  { fonction: 'Trésorier général adjoint', groupe: 'Finances' },
  { fonction: 'Direction des projets et programmes', groupe: 'Projets' },
  { fonction: 'Direction adjointe des projets et programmes', groupe: 'Projets' },
  { fonction: 'Direction de la communication et des relations publiques', groupe: 'Communication' },
  { fonction: 'Direction adjointe de la communication', groupe: 'Communication' },
  { fonction: "Direction de la mobilisation et de l'organisation", groupe: 'Mobilisation' },
  { fonction: "Direction adjointe de la mobilisation et de l'organisation", groupe: 'Mobilisation' },
  { fonction: 'Direction des affaires sociales', groupe: 'Affaires sociales' },
] as const;

export const FINANCEMENT = {
  texte:
    "Le dossier d'agrément contient un accord écrit du siège du réseau : une assistance financière de 435 000 000 F CFA pour l'exécution du programme d'investissement d'octobre 2023 à septembre 2024, renouvelable chaque année après évaluation du projet.",
} as const;

// Activités inscrites au mémorandum du dossier d'agrément, par secteur. Ce sont des activités prévues, pas des réalisations.
export const PREVU: Record<string, string[]> = {
  sante: [
    'Nutrition et sécurité alimentaire : pisciculture avec des jeunes, jardins potagers dans les écoles primaires, éducation nutritionnelle',
    'Campagne de sensibilisation et de dépistage du cancer du col de l\'utérus et du sein dans la banlieue de Dakar',
    'Lutte contre la malnutrition des enfants de 0 à 5 ans dans des quartiers vulnérables de Dakar',
    'Mobilisation communautaire, soins et soutien aux orphelins et enfants vulnérables et aux personnes vivant avec le VIH',
    'Construction ou réhabilitation de centres de santé, formation d\'agents de santé communautaires, moyens d\'évacuation des malades',
  ],
  'droits-humains-paix': [
    "Sensibilisation contre l'incivisme en période électorale et post-électorale",
    'Éducation des femmes et des jeunes filles au leadership politique et aux valeurs de paix',
    "Prévention des violences sexuelles et sexistes dans les écoles et l'enseignement supérieur, avec des outils mobiles",
    'Lutte contre les violences basées sur le genre',
  ],
  'education-formation': [
    "Latrines scolaires et communautaires (approche SANMARK) et sensibilisation à la gestion de l'hygiène menstruelle",
    'Prévention de la drogue et des conduites addictives en milieu scolaire',
    "Lutte contre l'analphabétisme féminin pour des femmes qui vendent des produits vivriers sur les marchés de Dakar",
    "Renforcement des femmes entrepreneures en langue anglaise",
    "Éducation au développement durable dans les communes de Dakar",
  ],
  'developpement-durable': [
    "Reboisement (bois énergie) et lutte contre les feux de brousse et la désertification",
    "Eau potable, assainissement et santé : ouvrages d'approvisionnement en eau et latrines dans les villages couverts",
    'Culture du riz en milieu scolaire pour sensibiliser à la protection de l\'environnement',
  ],
  'developpement-economique-social': [
    "Accès des femmes et des filles aux technologies de l'information et de la communication",
    'Financement de la conservation, de la transformation et de la vente des produits agricoles, au profit des femmes et des jeunes',
    'Autonomisation des femmes avec les sociétés coopératives villageoises',
    'Renforcement de capacités en gestion et en comptabilité simplifiée, entrepreneuriat des femmes rurales',
  ],
};

export const IMMATRICULATION = {
  ninea: '010722660',
  date: '30 octobre 2023',
  organisme: 'Agence nationale de la statistique et de la démographie (ANSD)',
  denomination: 'Global Education US Networks',
  sigle: 'GEDUS NETWORKS',
  regime: 'Organisation non gouvernementale (ONG)',
  adresse: 'Central Park, immeuble 4C, en face de la SENELEC, Dakar',
  dirigeant: 'Paul Ndeb Basse, président',
  activites: [
    "Élimination de la pauvreté et réduction des inégalités et de l'exclusion",
    "Égalité des sexes et autonomisation des femmes",
    "Lutte contre la faim, sécurité alimentaire, amélioration de la nutrition et promotion de l'agriculture durable",
  ],
} as const;

export const BANQUE = {
  texte:
    "GEDUS NETWORKS dispose de deux comptes bancaires à Dakar : l'un auprès d'Al Rahma Microfinance Islamique, l'autre auprès de Coris Bank. Les coordonnées bancaires ne sont pas publiées sur ce site : elles sont remises sur demande, après vérification de l'identité du demandeur, pour éviter les fraudes.",
} as const;

export const ECOSOC = {
  decision: '10 juin 2025',
  lettre: '12 juin 2025',
  statut: 'statut consultatif spécial',
  beneficiaire: 'Gedus Networks, Inc.',
  emetteur: "Service des organisations non gouvernementales, Département des affaires économiques et sociales de l'ONU (DAES), New York",
  premierRapport: '1er juin 2029, pour la période 2025-2028',
  pdf: '/documents/ecosoc-statut-consultatif-2025.pdf',
  droits: [
    "Désigner des représentants officiels au siège de l'ONU à New York, à Genève et à Vienne",
    "Assister, comme observateur, aux réunions publiques de l'ECOSOC, du Conseil des droits de l'homme et de certains autres organes",
    "Présenter des communications écrites sur les sujets de sa compétence (500 mots au plus pour le statut spécial)",
    "Être consulté par l'ECOSOC et ses organes, et consulter le Secrétariat de l'ONU sur des questions d'intérêt commun",
  ],
  raisons: [
    "C'est la preuve la plus solide de la reconnaissance internationale du réseau : une décision du Conseil économique et social des Nations unies, pas une simple déclaration du réseau.",
    "Elle donne aux partenaires, aux fondations et aux administrations un justificatif vérifiable, qu'ils peuvent confronter à la lettre officielle des Nations unies.",
    "Elle montre que le réseau accepte un contrôle : il doit remettre un rapport d'activité à l'ONU tous les quatre ans, et son statut peut être suspendu en cas de manquement.",
  ],
  limites: [
    "Le statut est accordé à Gedus Networks, Inc., le siège américain du réseau. La section sénégalaise agit au Sénégal dans le cadre de son propre agrément (pièce 1).",
    "Il n'est ni un financement, ni un label d'agence de l'ONU, ni une garantie de résultats sur le terrain.",
  ],
} as const;
