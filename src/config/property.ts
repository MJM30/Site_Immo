export interface FloorLevel {
  code: string
  name: string
  subtitle: string
  units: string
  surface: string
  rooms: string
  price: string
  highlights: string[]
  status: 'Disponible' | 'Dernières unités' | 'Sur demande'
}

export interface GalleryRoom {
  id: string
  code: string
  name: string
  eyebrow: string
  surfaceEstimate: string
  description: string
  materials: string[]
  image: string
  alt: string
}

export interface Typology {
  id: string
  label: string
  rooms: string
  bedrooms: string
  surface: string
  priceFrom: string
  levels: string
  status: 'Disponible' | 'Dernières unités' | 'Sur demande'
}

export interface ArchitecturePillar {
  number: string
  title: string
  description: string
}

/**
 * Configuration centralisée du programme immobilier.
 * Modifiez cet objet pour remplacer facilement le nom définitif, les prix,
 * les surfaces estimées, les coordonnées et les visuels.
 */
export const PROPERTY_CONFIG = {
  brand: {
    name: 'Projet X',
    temporaryNote: 'Nom provisoire — dénomination définitive à venir',
    city: 'Kinshasa',
    district: 'Nouvelle Cité',
    fullLocation: 'Kinshasa, Nouvelle Cité',
    tagline: 'Une écriture architecturale apaisée, pensée pour la lumière et la permanence.',
    eyebrow: 'Programme Neuf · Kinshasa Nouvelle Cité',
    year: '2026',
  },

  hero: {
    image: '/images/hero-exterior.jpg',
    imageAlt:
      'Façade contemporaine du Projet X à Kinshasa Nouvelle Cité au crépuscule, pierre claire, menuiseries anthracite et colonnade sculpturale.',
    ctaPrimary: 'Découvrir la résidence',
    ctaSecondary: 'Visiter les intérieurs',
  },

  keyMetrics: [
    {
      label: 'Prix à partir de',
      value: '99 000 $',
      detail: 'T2 contemporain (estimation hors frais)',
    },
    {
      label: 'Surfaces estimées',
      value: '58 — 185 m²',
      detail: 'Estimations établies sur la base du concept',
    },
    {
      label: 'Typologies',
      value: '2 à 4 pièces',
      detail: 'Du pied-à-terre lumineux au penthouse',
    },
    {
      label: 'Statut',
      value: 'Pré-lancement',
      detail: 'Inscriptions prioritaires ouvertes',
    },
    {
      label: 'Localisation',
      value: 'Nouvelle Cité',
      detail: 'Kinshasa, République démocratique du Congo',
    },
  ],

  /**
   * Niveaux interactifs inspirés du concept architectural (R+5).
   * Les surfaces et disponibilités sont des estimations modifiables.
   */
  levels: [
    {
      code: '01',
      name: 'Résidences Jardin',
      subtitle: 'Premier niveau surélevé au-dessus de la colonnade',
      units: '4 appartements · T2 & T3',
      surface: '58 — 88 m²',
      rooms: '2 à 3 pièces',
      price: 'Dès 99 000 $',
      highlights: [
        'Hauteur sous plafond généreuse',
        'Vues filtrées sur les aménagements paysagers',
        'Accès direct au hall principal',
      ],
      status: 'Disponible',
    },
    {
      code: '02',
      name: 'Étage Galerie',
      subtitle: 'Appartement témoin · Séjour & cuisine ouverts',
      units: '4 appartements · T2 & T3',
      surface: '62 — 94 m²',
      rooms: '2 à 3 pièces',
      price: 'Dès 108 000 $',
      highlights: [
        'Séjour traversant baigné de lumière naturelle',
        'Îlot central en pierre claire veinée',
        'Suite parentale au calme',
      ],
      status: 'Disponible',
    },
    {
      code: '03',
      name: 'Étage Horizon',
      subtitle: 'Grands volumes familiaux et angles vitrés',
      units: '3 appartements · T3 & T4',
      surface: '92 — 124 m²',
      rooms: '3 à 4 pièces',
      price: 'Dès 158 000 $',
      highlights: [
        'Double exposition angle arrondi',
        'Menuiseries aluminium toute hauteur',
        'Finitions travertin et chêne clair',
      ],
      status: 'Dernières unités',
    },
    {
      code: '04',
      name: 'Étage Belvédère',
      subtitle: 'Appartements d’angle en retrait silencieux',
      units: '2 appartements · T4 Standing',
      surface: '124 — 142 m²',
      rooms: '4 pièces',
      price: 'Dès 210 000 $',
      highlights: [
        'Cuisine équipée ouverte sur réception',
        'Deux salles d’eau en pierre naturelle',
        'Dressing intégré sur mesure',
      ],
      status: 'Dernières unités',
    },
    {
      code: '05',
      name: 'Le Penthouse',
      subtitle: 'Niveau sommital exclusif à vue dégagée',
      units: '1 résidence · Niveau privatif',
      surface: '185 m²',
      rooms: '4 pièces + terrasse',
      price: 'Sur demande',
      highlights: [
        'Terrasse panoramique abritée',
        'Ascenseur à accès sécurisé',
        'Prestations architecturales sur mesure',
      ],
      status: 'Sur demande',
    },
  ] satisfies FloorLevel[],

  presentation: {
    eyebrow: 'La résidence',
    title: 'Une adresse contemporaine calibrée pour le quotidien exigeant.',
    description:
      'Imaginé comme un volume sobre en pierre claire et métal anthracite, Projet X rassemble un nombre limité de logements sur cinq niveaux. Chaque plan privilégie la fluidité entre séjour et cuisine, les matières minérales durables et le confort thermique sous la lumière de Kinshasa.',
    disclaimer:
      'Les surfaces, distributions et tarifs ci-dessous constituent une estimation préliminaire basée sur la vidéo de référence. Ils pourront être ajustés dès publication des plans définitifs.',
    typologies: [
      {
        id: 't2',
        label: 'T2 Contemporain',
        rooms: '2 pièces',
        bedrooms: '1 chambre',
        surface: '58 — 64 m²',
        priceFrom: '99 000 $',
        levels: 'Niveaux 01 — 02',
        status: 'Disponible',
      },
      {
        id: 't3',
        label: 'T3 Familial',
        rooms: '3 pièces',
        bedrooms: '2 chambres',
        surface: '86 — 96 m²',
        priceFrom: '148 000 $',
        levels: 'Niveaux 01 — 03',
        status: 'Disponible',
      },
      {
        id: 't4',
        label: 'T4 Standing',
        rooms: '4 pièces',
        bedrooms: '3 chambres',
        surface: '118 — 142 m²',
        priceFrom: '210 000 $',
        levels: 'Niveaux 03 — 04',
        status: 'Dernières unités',
      },
      {
        id: 'penthouse',
        label: 'Penthouse Horizon',
        rooms: '4 pièces + terrasse',
        bedrooms: '3 suites',
        surface: '≈ 185 m²',
        priceFrom: 'Sur demande',
        levels: 'Niveau 05',
        status: 'Sur demande',
      },
    ] satisfies Typology[],
  },

  gallery: {
    eyebrow: 'Visite interactive',
    title: 'Les intérieurs',
    subtitle:
      'Parcourez les ambiances intérieures de l’appartement témoin. Sélectionnez une pièce ou utilisez les flèches pour explorer les volumes et matériaux.',
    rooms: [
      {
        id: 'sejour',
        code: '01',
        name: 'Séjour',
        eyebrow: 'Niveau 02 · Pièce de réception',
        surfaceEstimate: '≈ 34 m² (estimation)',
        description:
          'Un grand volume décloisonné prolongé par des baies toute hauteur. Les tons sable, le travertin adouci et le bois clair composent une atmosphère calme, structurée par un luminaire sculptural en laiton brossé.',
        materials: ['Travertin adouci', 'Chêne clair naturel', 'Enduit blanc cassé', 'Laiton brossé'],
        image: '/images/interior-living.jpg',
        alt: 'Séjour lumineux minimaliste avec canapés bouclé crème, table basse en travertin, baies vitrées toute hauteur et suspension en anneaux de laiton.',
      },
      {
        id: 'cuisine',
        code: '02',
        name: 'Cuisine',
        eyebrow: 'Niveau 02 · Espace culinaire ouvert',
        surfaceEstimate: '≈ 14 m² (estimation)',
        description:
          'Pensée comme un meuble architectural, la cuisine s’articule autour d’un îlot monolithique en pierre veinée claire. Les façades mates sans poignées s’intègrent en continuité directe avec le séjour.',
        materials: ['Pierre veinée mate', 'Laque taupe soyeuse', 'Étagères chêne rétroéclairées', 'Robinetterie bronze'],
        image: '/images/interior-kitchen.jpg',
        alt: 'Cuisine ouverte haut de gamme avec îlot en marbre crème veiné, trois tabourets taupe et laiton, façades mates et étagères rétroéclairées en chêne.',
      },
      {
        id: 'chambre',
        code: '03',
        name: 'Chambre',
        eyebrow: 'Niveau 02 · Suite parentale',
        surfaceEstimate: '≈ 18 m² (estimation)',
        description:
          'Un refuge feutré habillé de boiseries cannelées en chêne clair et d’un éclairage indirect doux. Les rideaux en lin ivoire filtrent la lumière de l’après-midi sans rompre le lien visuel avec l’extérieur.',
        materials: ['Tête de lit chêne cannelé', 'Lin naturel ivoire', 'Parquet clair', 'Bronze patiné'],
        image: '/images/interior-bedroom.jpg',
        alt: 'Suite parentale minimaliste avec lit en lin sable, tête de lit en bois cannelé rétroéclairée, tables de chevet en travertin et rideaux voilés.',
      },
      {
        id: 'salle-de-bain',
        code: '04',
        name: 'Salle de bain',
        eyebrow: 'Niveau 02 · Espace sanitaire',
        surfaceEstimate: '≈ 9 m² (estimation)',
        description:
          'Traitée comme un sanctuaire minéral, la salle d’eau associe de grands formats effet travertin, une douche à l’italienne encadrée de noir mat et un meuble vasque suspendu sous miroir rétroéclairé.',
        materials: ['Grès cérame travertin XXL', 'Chêne cannelé hydrofuge', 'Paroi verre cadre noir', 'Miroir halo LED'],
        image: '/images/interior-bathroom.jpg',
        alt: 'Salle de bain contemporaine revêtue de travertin gris-beige, douche à l’italienne à cadre noir fin, meuble vasque suspendu en chêne et miroir rétroéclairé.',
      },
    ] satisfies GalleryRoom[],
  },

  architecture: {
    eyebrow: 'Architecture & prestations',
    title: 'La rigueur du trait, la chaleur de la matière.',
    lead: 'Chaque choix constructif vise à préserver l’élégance de la façade dans le temps et à offrir un confort acoustique, lumineux et énergétique maîtrisé.',
    facadeImage: '/images/facade-detail.jpg',
    facadeAlt:
      'Détail de l’angle arrondi vitré de la façade avec panneaux de pierre claire, menuiseries anthracite et finitions bronze discret.',
    facadeCaption: 'Angle vitré arrondi — façade en pierre claire & profilés anthracite.',
    lobbyImage: '/images/lobby-architecture.jpg',
    lobbyAlt:
      'Hall d’entrée double hauteur habillé de travertin adouci, tasseaux en chêne clair, console bronze et lumière naturelle donnant sur une cour paysagée.',
    lobbyCaption: 'Hall d’accueil double hauteur — travertin, chêne cannelé & bronze.',
    pillars: [
      {
        number: '01',
        title: 'Façade minérale pérenne',
        description:
          'Panneaux en pierre claire à joints calibrés et châssis aluminium anthracite résistants au climat tropical, limitant la surchauffe directe.',
      },
      {
        number: '02',
        title: 'Lumière & ventilation traversante',
        description:
          'Ouvertures toute hauteur, vitrages performants et distribution fluide pour capter l’éclairage naturel sans éblouissement.',
      },
      {
        number: '03',
        title: 'Finitions intérieures choisies',
        description:
          'Sols minéraux grands formats, menuiseries bois clair, éclairages indirects intégrés et robinetterie mate bronze ou noire.',
      },
      {
        number: '04',
        title: 'Sécurité & services résidentiels',
        description:
          'Hall d’entrée contrôlé, vidéosurveillance discrète, ascenseur moderne, parking sécurisé et alimentation de secours prévue (à confirmer selon cahier des charges).',
      },
    ] satisfies ArchitecturePillar[],
  },

  contact: {
    eyebrow: 'Nous contacter',
    title: 'Réserver un échange privé',
    subtitle:
      'Demandez la brochure préliminaire, les estimations détaillées par lot ou convenez d’une présentation du programme Projet X à Kinshasa ou à distance.',
    phones: [
      {
        label: 'Bureau Kinshasa (RDC)',
        display: '+243 811 495 422',
        href: 'tel:+243811495422',
      },
      {
        label: 'Ligne Internationale (France)',
        display: '+33 759 000 744',
        href: 'tel:+33759000744',
      },
    ],
    emailPlaceholder: 'contact@projetx-exemple.com (à remplacer)',
    address: 'Nouvelle Cité, Kinshasa — RDC (adresse exacte sur rendez-vous)',
    hours: 'Lundi — Samedi · 09h00 à 18h30 (heure de Kinshasa)',
    simulationNotice:
      'Formulaire de démonstration : l’envoi est simulé côté navigateur et aucune donnée personnelle n’est transmise à un serveur externe.',
  },

  footer: {
    legalNote:
      'Présentation indicative — Visuels d’illustration générés pour le concept. Nom du programme, plans définitifs, surfaces exactes et adresse email à confirmer avant commercialisation.',
    links: [
      { label: 'Le projet', href: '#projet' },
      { label: 'La résidence', href: '#residence' },
      { label: 'Galerie', href: '#galerie' },
      { label: 'Architecture', href: '#architecture' },
      { label: 'Nous contacter', href: '#contact' },
    ],
  },
} as const
