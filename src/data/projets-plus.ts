// Compléments des fiches projet : phases de travail, indicateurs proposés, risques, programme du réseau lié.
// Aucun chiffre de résultat n'est affirmé : ce sont des méthodes à valider avec les acteurs locaux.
export interface Phase { titre: string; texte: string }
export interface ProjetPlus {
  programme: string; // slug d'un programme du réseau (data/reseau.ts)
  phases: Phase[];
  indicateurs: string[];
  risques: { risque: string; reponse: string }[];
  questions: { q: string; r: string }[];
}

export const PROJETS_PLUS: Record<string, ProjetPlus> = {
  'froid-solaire-peche': {
    programme: 'micro-entreprise',
    phases: [
      { titre: 'Cadrer', texte: "Rencontrer les transformatrices, choisir un point de débarquement et décider ensemble de ce qu'il faut mesurer." },
      { titre: 'Mesurer', texte: 'Relever pendant plusieurs semaines les volumes débarqués, perdus ou vendus à bas prix, et les coûts de glace et de transport.' },
      { titre: 'Comparer', texte: "Faire chiffrer par un frigoriste une chambre froide partagée, avec l'énergie solaire, l'entretien et le prix par utilisatrice." },
      { titre: 'Décider', texte: "Présenter les chiffres au groupement et à la commune, puis décider ou non d'un essai à petite échelle." },
    ],
    indicateurs: [
      'Kilos de poisson perdus ou cédés à bas prix, avant et après',
      'Coût de conservation par kilo, comparé à la glace',
      'Revenu net par lot pour les transformatrices',
      "Nombre de femmes qui utilisent le service et fréquence d'usage",
    ],
    risques: [
      { risque: "L'équipement n'est pas entretenu", reponse: "Convenir dès le départ de qui paie l'entretien et de la caisse qui le finance." },
      { risque: "Seules quelques personnes profitent du service", reponse: "Écrire les règles d'accès avec le groupement avant l'achat." },
      { risque: "Le coût d'usage dépasse la pratique actuelle", reponse: "Arrêter après la phase de comparaison si les chiffres ne le justifient pas." },
    ],
    questions: [
      { q: 'Où en est ce projet ?', r: "Il est en préparation : nous choisissons le site et le groupement avec les transformatrices et la commune, avant de lancer les relevés." },
      { q: 'Qui décide ?', r: "Le groupement de transformatrices fixe les règles du service. GEDUS accompagne, la commune examine le site." },
    ],
  },
  'continuite-soins-maternels': {
    programme: 'sante-hygiene',
    phases: [
      { titre: 'Écouter', texte: "Réunir les soignants, les sages-femmes et des familles pour décrire les derniers transferts difficiles, sans nommer les patientes." },
      { titre: 'Cartographier', texte: "Dessiner avec le district le circuit réel : qui appelle qui, quel transport, quel délai, quelles difficultés." },
      { titre: 'Choisir un levier', texte: "Retenir une amélioration réaliste : coordination, formation, fiche de transfert ou transport." },
      { titre: 'Suivre', texte: "Mesurer le délai entre la décision de transfert et l'accueil, et partager les résultats avec le district." },
    ],
    indicateurs: [
      "Délai entre la décision de transfert et l'accueil de la patiente",
      'Part des transferts avec fiche de liaison complète',
      'Nombre de sages-femmes formées',
      'Retours des familles sur le transfert',
    ],
    risques: [
      { risque: 'Des données de santé personnelles sont exposées', reponse: "Ne recueillir que des données agrégées et obtenir l'accord du district avant toute collecte." },
      { risque: "Le projet remplace le travail du système de santé", reponse: "Agir uniquement en appui du district, qui reste responsable des soins." },
      { risque: "Le résultat dépend d'une seule personne", reponse: 'Écrire la procédure et former au moins deux personnes par établissement.' },
    ],
    questions: [
      { q: 'GEDUS soigne-t-elle les patientes ?', r: "Non. L'ONG appuie la coordination et la formation, avec les structures de santé." },
      { q: 'Pourquoi un district précis ?', r: "Parce qu'une action ne se juge que sur un territoire où un acteur peut attester ce qui a été fait." },
    ],
  },
  'restauration-mangrove': {
    programme: 'education-adultes',
    phases: [
      { titre: 'Situer', texte: "Repérer le site sur une carte, documenter l'usage actuel et l'état de dégradation avec les usagers." },
      { titre: 'Décider ensemble', texte: 'Faire choisir par les pêcheurs et les ramasseuses de coquillages les parcelles à restaurer, avec accord des communes.' },
      { titre: 'Restaurer', texte: "Planter par petits chantiers, avec des règles d'accès et un responsable de l'entretien dès le premier jour." },
      { titre: 'Observer', texte: "Suivre la reprise de la végétation avec des relevés photographiques datés aux mêmes points." },
    ],
    indicateurs: [
      'Surface restaurée et localisée sur une carte',
      'Taux de plants vivants après chaque saison',
      "Nombre d'usagers associés aux décisions",
      "Relevés photographiques datés, aux mêmes points",
    ],
    risques: [
      { risque: 'Les plants meurent faute de suivi', reponse: "Prévoir l'entretien et l'arrosage avant la plantation, et non après." },
      { risque: 'Un conflit sur le site', reponse: "Vérifier qui autorise les travaux et obtenir l'accord écrit de la commune." },
      { risque: 'Une surface annoncée sans preuve', reponse: "Ne publier que les parcelles situées sur une carte et photographiées." },
    ],
    questions: [
      { q: 'Où se situe le site ?', r: "Il est choisi avec les communes riveraines et les usagers, repéré sur une carte, avant tout chantier." },
      { q: 'Comment mesure-t-on le succès ?', r: "Par la reprise de la végétation, relevée aux mêmes points, et non par le nombre de plants distribués." },
    ],
  },
};

PROJETS_PLUS['latrines-hygiene-menstruelle'] = {
  programme: 'sante-hygiene',
  phases: [
    { titre: 'Faire le point', texte: "Visiter les écoles candidates avec la direction : latrines, eau, entretien, assiduité des filles." },
    { titre: 'Concevoir', texte: "Choisir avec l'école et la commune l'emplacement, le modèle et le mode d'entretien, puis faire chiffrer les ouvrages." },
    { titre: 'Construire et animer', texte: "Réaliser les ouvrages et organiser des séances sur l'hygiène, avec des enseignantes et des agents de santé." },
    { titre: 'Suivre', texte: "Relever l'état des latrines et l'assiduité des filles à chaque trimestre, et partager les constats avec l'école." },
  ],
  indicateurs: [
    "Nombre d'élèves par latrine, séparée pour les filles",
    'Assiduité des filles avant et après',
    "Latrines propres lors de visites inopinées",
    "Nombre de séances de sensibilisation tenues",
  ],
  risques: [
    { risque: "Les latrines se dégradent vite", reponse: "Prévoir un comité d'entretien et un budget de réparation avant la construction." },
    { risque: "Les séances mettent des élèves mal à l'aise", reponse: "Former les animatrices et tenir les séances dans un cadre sûr, avec l'accord des parents." },
    { risque: "Un ouvrage sans eau", reponse: "Ne retenir que des écoles qui disposent d'un point d'eau ou financer celui-ci dès le départ." },
  ],
  questions: [
    { q: 'Où en est ce projet ?', r: "Il est en préparation. Il fait partie du programme présenté à l'État en 2023 ; nous choisissons les premières écoles avec les inspections." },
    { q: "Pourquoi l'approche SANMARK ?", r: "Le dossier la cite pour les latrines scolaires et communautaires. Son application est précisée avec l'inspection et les écoles." },
  ],
};

PROJETS_PLUS['jardins-potagers-ecoles'] = {
  programme: 'sante-hygiene',
  phases: [
    { titre: 'Choisir', texte: "Repérer les écoles avec cantine, terrain et eau, et vérifier l'accord de la direction et des parents." },
    { titre: 'Préparer', texte: "Former enseignants et élèves avec un technicien agricole, choisir des légumes adaptés et préparer les planches." },
    { titre: 'Cultiver', texte: "Planter, arroser, récolter, et utiliser les légumes à la cantine ou en classe de nutrition." },
    { titre: 'Évaluer', texte: "Compter les repas enrichis et relever ce que les élèves ont retenu, puis décider de poursuivre ou d'étendre." },
  ],
  indicateurs: [
    'Nombre de repas de cantine avec des légumes du jardin',
    'Surface cultivée et récoltes par saison',
    "Connaissances nutritionnelles des élèves, avant et après",
    "Jardin encore cultivé après douze mois",
  ],
  risques: [
    { risque: "Manque d'eau en saison sèche", reponse: "Ne retenir que des écoles avec un point d'eau fiable ou prévoir un forage ou un goutte-à-goutte." },
    { risque: "Le jardin est abandonné pendant les vacances", reponse: "Désigner des parents ou un gardien et convenir du partage de la récolte." },
    { risque: "Les enseignants sont surchargés", reponse: "Limiter le temps demandé et s'appuyer sur un technicien et sur les parents." },
  ],
  questions: [
    { q: 'Où en est ce projet ?', r: "Il est en préparation. Il fait partie du programme présenté à l'État en 2023 ; nous choisissons les premières écoles." },
    { q: 'Qui profite des récoltes ?', r: "En priorité les repas de la cantine ; le partage est décidé avec la direction et les parents." },
  ],
};

PROJETS_PLUS['entrepreneuriat-femmes-rurales'] = {
  programme: 'micro-entreprise',
  phases: [
    { titre: 'Rencontrer', texte: "Rencontrer les coopératives volontaires et comprendre leur production, leurs ventes et leurs difficultés." },
    { titre: 'Former', texte: "Animer des ateliers de gestion et de comptabilité simplifiée adaptés au niveau et à la langue des participantes." },
    { titre: 'Planifier', texte: "Écrire avec chaque coopérative un plan d'activité simple, chiffré, avec ses propres décisions." },
    { titre: 'Appuyer et suivre', texte: "Examiner un appui avec un partenaire financier, puis suivre les comptes et les ventes tous les trimestres." },
  ],
  indicateurs: [
    'Revenu net de la coopérative avant et après',
    'Cahier de comptes tenu à jour',
    'Nouveaux marchés ou nouveaux clients',
    "Nombre de femmes qui prennent part aux décisions",
  ],
  risques: [
    { risque: "Un crédit que la coopérative ne peut pas rembourser", reponse: "Chiffrer avant, commencer petit et prévoir un suivi plutôt qu'un gros montant." },
    { risque: "Les femmes ne décident pas vraiment", reponse: "Faire valider chaque étape par l'assemblée de la coopérative." },
    { risque: "Des formations trop théoriques", reponse: "Travailler sur les cahiers et les produits réels de la coopérative." },
  ],
  questions: [
    { q: 'Où en est ce projet ?', r: "Il est en préparation. Il fait partie du programme présenté à l'État en 2023 ; nous choisissons les coopératives avec les femmes concernées." },
    { q: 'Qui finance ?', r: "Le financement n'est pas arrêté. Il serait examiné avec des partenaires au vu d'un plan d'activité." },
  ],
};
