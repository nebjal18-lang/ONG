export type Statut = 'Piste à étudier' | 'Prévu au programme' | 'En préparation' | 'En cours' | 'Terminé';

export interface Projet {
  slug: string;
  titre: string;
  court: string;
  secteur: string;
  statut: Statut;
  photo: string;
  resume: string;
  besoin: string;
  territoire: string;
  roles: string;
  resultat: string;
  aVerifier: string[];
  partenaires: string[];
}

// Ces trois fiches sont des pistes à valider localement : aucun résultat n'est affirmé.
export const PROJETS: Projet[] = [
  {
    slug: 'froid-solaire-peche',
    titre: 'Du froid solaire pour conserver le poisson',
    court: 'Froid solaire pour la pêche',
    secteur: 'developpement-economique-social',
    statut: 'Piste à étudier',
    photo: '/images/photos/froid-solaire.jpg',
    resume: 'Étudier un service de conservation partagé avec les transformatrices de poisson.',
    besoin:
      "Entre le débarquement et la vente, combien de poisson est perdu ou cédé à bas prix faute de froid ? Un relevé des volumes et des coûts permettrait de comparer la glace, le transport et une chambre froide partagée.",
    territoire:
      "Des transformatrices volontaires, un point de débarquement et les marchés qu'il dessert. Les sites restent à identifier avec les communes côtières.",
    roles:
      "Le groupement définirait les règles d'accès et le prix du service. La commune examinerait le site. Un frigoriste chiffrerait l'installation, l'énergie et l'entretien.",
    resultat:
      "Comparer les quantités perdues, le coût de conservation et le revenu net par lot avant et après un éventuel essai.",
    aVerifier: [
      'Le site de débarquement et le groupement de transformatrices concernés',
      'Les volumes perdus et les prix de vente actuels',
      'Le coût par utilisatrice, comparé à la pratique actuelle',
      "Qui gère et entretient l'équipement",
    ],
    partenaires: ['Groupement de transformatrices', 'Fédération de pêche', 'Commune'],
  },
  {
    slug: 'continuite-soins-maternels',
    titre: 'Continuité des soins maternels',
    court: 'Continuité des soins maternels',
    secteur: 'sante',
    statut: 'Piste à étudier',
    photo: '/images/photos/sante.jpg',
    resume: "Identifier où les transferts ralentissent entre les postes de santé et les maternités.",
    besoin:
      "Quand un poste de santé doit orienter une personne vers un autre établissement, le transport et la coordination peuvent faire toute la différence. Les soignants et les familles sont les premiers à consulter.",
    territoire:
      "Un district sanitaire, ses postes de santé et la maternité ou l'hôpital partenaire. Le district reste à identifier.",
    roles:
      "Le district sanitaire indiquerait les trajets prioritaires et réunirait les équipes des établissements concernés. Les sages-femmes seraient associées à la formation.",
    resultat: "Délai entre la décision de transfert et l'accueil de la patiente.",
    aVerifier: [
      'Le district qui peut attester une action de GEDUS, auprès de combien de personnes et avec quel résultat',
      "L'hôpital partenaire et le circuit d'orientation actuel",
      'Les besoins de formation des sages-femmes',
    ],
    partenaires: ['District sanitaire', 'Hôpital partenaire', 'Organisme médical porteur'],
  },
  {
    slug: 'restauration-mangrove',
    titre: 'Restaurer une mangrove avec ses usagers',
    court: "Restauration d'une mangrove",
    secteur: 'developpement-durable',
    statut: 'Piste à étudier',
    photo: '/images/photos/mangrove-large.jpg',
    resume: 'Choisir avec les usagers les parcelles à restaurer et les observations à suivre.',
    besoin:
      "Comment plusieurs communes pourraient-elles choisir les parcelles à restaurer et suivre la reprise de la végétation ? Un site doit pouvoir être situé sur une carte, avec la preuve de son usage actuel et de sa dégradation.",
    territoire:
      "Un site de mangrove repérable sur une carte, avec les communes riveraines. Le site reste à identifier.",
    roles:
      "Les usagers (pêcheurs, ramasseuses de coquillages) choisiraient les parcelles. Les communes autoriseraient les travaux. Qui assure l'entretien doit être convenu dès le départ.",
    resultat: 'Suivre la reprise de la végétation sur les parcelles restaurées.',
    aVerifier: [
      'Le site précis, repérable sur une carte',
      "Qui autorise les travaux et qui assure l'entretien",
      'Les usagers à associer dès le départ',
      'La méthode de suivi de la reprise de la végétation',
    ],
    partenaires: ['Communes', 'Usagers de la mangrove', "Services de l'environnement"],
  },
  {
    slug: 'latrines-hygiene-menstruelle',
    titre: 'Latrines scolaires et hygiène menstruelle',
    court: 'Latrines scolaires et hygiène menstruelle',
    secteur: 'education-formation',
    statut: 'Prévu au programme',
    photo: '/images/photos/education.jpg',
    resume: "Équiper des écoles en latrines et sensibiliser les jeunes filles à la gestion de l'hygiène menstruelle.",
    besoin:
      "Sans latrines propres et séparées, des filles manquent des jours de classe. Le dossier d'agrément inscrit des latrines scolaires et communautaires (approche SANMARK) et la sensibilisation des jeunes filles. Les écoles concernées et l'état des lieux restent à établir.",
    territoire:
      "Des écoles publiques de communes de la région de Dakar, choisies avec les inspections et les directions d'école. Aucune école n'est encore retenue.",
    roles:
      "L'école et le comité de gestion décideraient de l'emplacement et de l'entretien. Un technicien chiffrerait les ouvrages. Des enseignantes et des agents de santé animeraient les séances.",
    resultat:
      "Nombre d'élèves qui disposent d'une latrine propre et séparée, et assiduité des filles avant et après, relevée avec la direction de l'école.",
    aVerifier: [
      "Les écoles candidates et leur situation actuelle (latrines, eau, entretien)",
      "L'accord de l'inspection et de la commune",
      "Qui nettoie et répare les latrines après la livraison",
      "Un cadre protecteur pour les séances avec les élèves",
    ],
    partenaires: ['Inspection de l\'éducation', 'Commune', "Comités de gestion d'école"],
  },
  {
    slug: 'jardins-potagers-ecoles',
    titre: 'Des jardins potagers dans les écoles primaires',
    court: 'Jardins potagers scolaires',
    secteur: 'sante',
    statut: 'Prévu au programme',
    photo: '/images/photos/durable.jpg',
    resume: "Diversifier les repas des cantines grâce à des jardins cultivés avec les élèves.",
    besoin:
      "Le dossier d'agrément prévoit de créer des jardins potagers dans des écoles primaires pour diversifier l'alimentation des cantines et éduquer à la nutrition. Il faut vérifier quelles écoles ont de l'eau, de la terre et une cantine.",
    territoire:
      "Des écoles primaires avec cantine et accès à l'eau, dans des communes à identifier. Aucune école n'est encore retenue.",
    roles:
      "Les enseignants et les élèves cultiveraient. Les parents d'élèves apporteraient du temps ou des outils. Un technicien agricole formerait. La commune examinerait le terrain.",
    resultat:
      "Nombre de repas de la cantine qui contiennent des légumes du jardin, et connaissances nutritionnelles des élèves relevées par un court questionnaire.",
    aVerifier: [
      "Les écoles qui disposent d'eau toute l'année",
      "Qui arrose et récolte pendant les vacances",
      "L'accord de la direction et du comité de gestion",
      "Le soutien d'un service agricole local",
    ],
    partenaires: ['Écoles primaires', "Parents d'élèves", "Service agricole local"],
  },
  {
    slug: 'entrepreneuriat-femmes-rurales',
    titre: 'Entrepreneuriat des femmes rurales',
    court: 'Entrepreneuriat des femmes rurales',
    secteur: 'developpement-economique-social',
    statut: 'Prévu au programme',
    photo: '/images/photos/economie.jpg',
    resume: "Accompagner des coopératives villageoises en gestion, comptabilité simplifiée et vente de leurs produits.",
    besoin:
      "Le dossier d'agrément inscrit l'autonomisation des femmes avec les sociétés coopératives villageoises, le renforcement de capacités en gestion et le financement de la conservation, de la transformation et de la vente des produits agricoles.",
    territoire:
      "Une ou deux coopératives de femmes volontaires, avec leur production et leurs débouchés. Les coopératives restent à identifier.",
    roles:
      "Les coopératives définiraient leurs priorités. Un formateur animerait la gestion et la comptabilité simplifiée. Un partenaire financier examinerait un appui au vu d'un plan d'activité.",
    resultat:
      "Revenu net de la coopérative avant et après, tenue d'un cahier de comptes, part des ventes réalisée sur de nouveaux marchés.",
    aVerifier: [
      "Les coopératives volontaires et leur situation juridique",
      "Les produits, les volumes et les prix actuels",
      "Le financement envisagé et qui le rembourse ou le gère",
      "Les besoins de formation exprimés par les femmes",
    ],
    partenaires: ['Coopératives villageoises', 'Formateur en gestion', 'Partenaire financier'],
  },
];
