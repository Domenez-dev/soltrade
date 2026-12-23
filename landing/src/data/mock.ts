// Fictional demo rows, one array per future table (see types.ts).
import type {
  Article,
  Commodity,
  Fair,
  ForumPost,
  ForumThread,
  MarketPrice,
  Product,
  Profile,
  Provider,
  Testimonial,
} from './types.ts'

const HOUR = 3_600_000
const hoursAgo = (n: number) => new Date(Date.now() - n * HOUR).toISOString()
const daysAgo = (n: number) => hoursAgo(n * 24)

// The signed-in user of the demo.
export const currentUser: Profile = { id: 'u-me', name: 'Mon compte', role: 'Acheteur', city: 'Alger' }

export const profiles: Profile[] = [
  currentUser,
  { id: 'u-youssef-a', name: 'Youssef A.', role: 'Exportateur', city: 'Biskra' },
  { id: 'u-salma-k', name: 'Salma K.', role: 'Transitaire', city: 'Alger' },
  { id: 'u-hicham-b', name: 'Hicham B.', role: 'Exportateur', city: 'Blida' },
  { id: 'u-nadia-e', name: 'Nadia E.', role: 'Exportatrice', city: 'Alger' },
  { id: 'u-omar-t', name: 'Omar T.', role: 'Exportateur', city: 'Mostaganem' },
  { id: 'u-rachid-m', name: 'Rachid M.', role: 'Producteur', city: 'El Oued' },
  { id: 'u-fatima-z', name: 'Fatima Z.', role: 'Productrice', city: 'Lioua' },
  { id: 'u-karim-l', name: 'Karim L.', role: 'Exportateur', city: 'Biskra' },
  { id: 'u-ahmed-o', name: 'Ahmed O.', role: 'Producteur', city: 'Tolga' },
  { id: 'u-souf-froid', name: 'Souf Froid', role: 'Prestataire', city: 'El Oued' },
]

export const products: Product[] = [
  {
    id: 'p-tomate-ronde',
    name: 'Tomate ronde',
    variety: 'Calibre export, sous serre',
    category: 'Légumes',
    region: 'Biskra',
    city: 'El Ghrous',
    producer: 'Serres des Ziban',
    quantity: 120,
    availability: 'now',
    period: 'Nov. à mai',
    caliber: 'BB, B (57-67 mm)',
    packaging: 'Plateaux carton 6 kg, palettisés',
    min_order: '1 camion (20 t)',
    certifications: ['GlobalG.A.P.', 'Agrément sanitaire'],
    price: 'Sur demande',
    image: '1622343330391-7b65e3c02a05',
    description: 'Récolte quotidienne, tri et calibrage en station. Pré-refroidissement avant chargement, départ possible sous 48 h.',
    created_at: daysAgo(1),
  },
  {
    id: 'p-tomate-grappe',
    name: 'Tomate en grappe',
    variety: 'Grappe 5-6 fruits',
    category: 'Légumes',
    region: 'Biskra',
    city: 'Lioua',
    producer: 'Ferme des Trois Puits',
    quantity: 45,
    availability: 'now',
    period: 'Déc. à avr.',
    caliber: 'Grappe 450-600 g',
    packaging: 'Barquettes ou colis 5 kg',
    min_order: '5 t',
    certifications: ['GlobalG.A.P.'],
    price: 'Sur demande',
    image: '1524593166156-312f362cada0',
    description: 'Production sous serre canarienne. Programme hebdomadaire possible jusqu’à fin avril.',
    created_at: daysAgo(3),
  },
  {
    id: 'p-poivron',
    name: 'Poivron',
    variety: 'Rouge, jaune et vert',
    category: 'Légumes',
    region: 'Biskra',
    city: 'M’Ziraa',
    producer: 'Primeurs du Sud',
    quantity: 60,
    availability: 'now',
    period: 'Nov. à mars',
    caliber: 'G, GG',
    packaging: 'Colis 5 kg, mélange tricolore possible',
    min_order: '3 t',
    certifications: ['GlobalG.A.P.', 'Agrément sanitaire'],
    price: 'Sur demande',
    image: '1592548868664-f8b4e4b1cfb7',
    description: 'Poivrons de serre, récolte à maturité colorée. Mélange tricolore conditionné à la demande.',
    created_at: daysAgo(6),
  },
  {
    id: 'p-pomme-de-terre',
    name: 'Pomme de terre',
    variety: 'Arrière-saison, chair ferme',
    category: 'Légumes',
    region: 'El Oued',
    city: 'Hassi Khalifa',
    producer: 'Domaine du Souf',
    quantity: 300,
    availability: 'now',
    period: 'Déc. à avr.',
    caliber: '40-70 mm',
    packaging: 'Sacs filet 25 kg ou big bags',
    min_order: '1 camion (24 t)',
    certifications: ['Agrément sanitaire'],
    price: 'À partir de 45 DA/kg',
    image: '1590165482129-1b8b27698780',
    description: 'Production sous pivot, arrachage continu. Lavage et calibrage sur place.',
    created_at: daysAgo(9),
  },
  {
    id: 'p-orange-thomson',
    name: 'Orange Thomson',
    variety: 'Navel, sans pépins',
    category: 'Agrumes',
    region: 'Blida',
    city: 'Boufarik',
    producer: 'Vergers de la Mitidja',
    quantity: 200,
    availability: 'now',
    period: 'Déc. à mars',
    caliber: '3 à 6',
    packaging: 'Palox ou colis 15 kg',
    min_order: '20 t',
    certifications: ['GlobalG.A.P.', 'Agrément sanitaire'],
    price: 'Sur demande',
    image: '1771904866888-62b50c8c49f7',
    description: 'Vergers irrigués au goutte-à-goutte. Calibrage et cirage en station partenaire.',
    created_at: daysAgo(2),
  },
  {
    id: 'p-clementine',
    name: 'Clémentine',
    variety: 'Commune, sans pépins',
    category: 'Agrumes',
    region: 'Blida',
    city: 'Mouzaïa',
    producer: 'Coopérative des Agrumes de Mouzaïa',
    quantity: 150,
    availability: 'now',
    period: 'Nov. à janv.',
    caliber: '1 à 4',
    packaging: 'Colis 10 kg, filets 1 kg sur demande',
    min_order: '10 t',
    certifications: ['GlobalG.A.P.', 'Bio', 'Agrément sanitaire'],
    price: 'Sur demande',
    image: '1656567229591-72a12a4cb0d6',
    description: 'Lot certifié bio sur 30 t. Le reste en production conventionnelle raisonnée.',
    created_at: daysAgo(0),
  },
  {
    id: 'p-deglet-nour',
    name: 'Dattes Deglet Nour',
    variety: 'Deglet Nour, catégorie Extra',
    category: 'Dattes',
    region: 'Biskra',
    city: 'Tolga',
    producer: 'Palmeraie de Tolga',
    quantity: 18,
    availability: 'now',
    period: 'Oct. à mars (stock froid)',
    caliber: 'Branchées et en vrac',
    packaging: 'Raviers 500 g, boîtes 1 kg et 5 kg',
    min_order: '500 kg',
    certifications: ['Bio', 'Agrément sanitaire'],
    price: 'À partir de 650 DA/kg',
    image: '1648288725055-5ba4063355b9',
    description: 'Dattes conservées en chambre froide après récolte. Tri manuel, étiquetage à votre marque possible.',
    created_at: daysAgo(4),
  },
  {
    id: 'p-ghars',
    name: 'Dattes Ghars',
    variety: 'Ghars, datte molle',
    category: 'Dattes',
    region: 'El Oued',
    city: 'Guemar',
    producer: 'Coopérative Nakhil du Souf',
    quantity: 25,
    availability: 'now',
    period: 'Oct. à févr.',
    caliber: 'Standard',
    packaging: 'Cartons 5 kg, pâte de dattes en blocs',
    min_order: '1 t',
    certifications: ['Agrément sanitaire'],
    price: 'À partir de 250 DA/kg',
    image: '1769255484739-3437edbb858e',
    description: 'Production de coopérative, lot homogène. Échantillon envoyé sur demande.',
    created_at: daysAgo(12),
  },
  {
    id: 'p-avocat',
    name: 'Avocat Hass',
    variety: 'Hass',
    category: 'Fruits',
    region: 'Tipaza',
    city: 'Hadjout',
    producer: 'Plantations du Chenoua',
    quantity: 20,
    availability: 'now',
    period: 'Nov. à avr.',
    caliber: '16 à 24',
    packaging: 'Colis 4 kg',
    min_order: '2 t',
    certifications: ['GlobalG.A.P.'],
    price: 'Sur demande',
    image: '1671624749229-7d37826013b5',
    description: 'Taux de matière sèche contrôlé avant récolte. Expédition en conteneur reefer.',
    created_at: daysAgo(5),
  },
  {
    id: 'p-myrtille',
    name: 'Myrtille',
    variety: 'Variétés précoces',
    category: 'Fruits rouges',
    region: 'Jijel',
    city: 'Taher',
    producer: 'Berry Jijel',
    quantity: 12,
    availability: 'soon',
    period: 'Mars à mai',
    caliber: '12 mm +',
    packaging: 'Barquettes 125 g et 250 g',
    min_order: '1 t',
    certifications: ['GlobalG.A.P.'],
    price: 'Sur demande',
    image: '1594002348772-bc0cb57ade8b',
    description: 'Cueillette manuelle, mise au froid en moins de deux heures. Fret aérien ou camion frigorifique.',
    created_at: daysAgo(7),
  },
  {
    id: 'p-raisin',
    name: 'Raisin de table',
    variety: 'Blanc sans pépins',
    category: 'Fruits',
    region: 'Mascara',
    city: 'Mohammadia',
    producer: 'Domaine des Coteaux de Mascara',
    quantity: 40,
    availability: 'soon',
    period: 'Juil. à sept.',
    caliber: '18 mm +',
    packaging: 'Colis 5 kg, sachets perforés',
    min_order: '5 t',
    certifications: ['GlobalG.A.P.'],
    price: 'Sur demande',
    image: '1603314947668-e8372e0075ad',
    description: 'Réservation pour la campagne d’été. Visite du domaine possible.',
    created_at: daysAgo(15),
  },
  {
    id: 'p-pomme',
    name: 'Pomme',
    variety: 'Gala et Golden',
    category: 'Fruits',
    region: 'Batna',
    city: 'Arris',
    producer: 'Vergers des Aurès',
    quantity: 90,
    availability: 'now',
    period: 'Sept. à avr. (stock froid)',
    caliber: '70-85 mm',
    packaging: 'Colis 18 kg ou palox',
    min_order: '10 t',
    certifications: ['Agrément sanitaire'],
    price: 'Sur demande',
    image: '1617235178117-a1f5fecb72bd',
    description: 'Pommes d’altitude stockées en atmosphère contrôlée.',
    created_at: daysAgo(8),
  },
  {
    id: 'p-huile-olive',
    name: 'Huile d’olive extra vierge',
    variety: 'Chemlal, première pression à froid',
    category: 'Huiles et olives',
    region: 'Béjaïa',
    city: 'Akbou',
    producer: 'Moulin de la Soummam',
    quantity: 12,
    availability: 'now',
    period: 'Toute l’année',
    caliber: 'Acidité < 0,5 %',
    packaging: 'Bidons 5 L, bouteilles 1 L, IBC 1 000 L',
    min_order: '1 000 L',
    certifications: ['Bio', 'ISO 22000'],
    price: 'À partir de 900 DA/L',
    image: '1474979266404-7eaacbcd87c5',
    description: 'Huile de la récolte en cours, analyses de laboratoire fournies avec chaque lot.',
    created_at: daysAgo(10),
  },
  {
    id: 'p-olives',
    name: 'Olives vertes',
    variety: 'Sigoise, cassées ou entières',
    category: 'Huiles et olives',
    region: 'Mascara',
    city: 'Sig',
    producer: 'Conserverie de Sig',
    quantity: 50,
    availability: 'now',
    period: 'Toute l’année',
    caliber: '201-260 fruits/kg',
    packaging: 'Seaux 10 kg, fûts 220 kg',
    min_order: '2 t',
    certifications: ['IFS', 'Agrément sanitaire'],
    price: 'Sur demande',
    image: '1698775942613-3e9fc114b2a1',
    description: 'Olives en saumure, préparation à la demande (nature, citron, piment).',
    created_at: daysAgo(20),
  },
  {
    id: 'p-amande',
    name: 'Amandes décortiquées',
    variety: 'Amande douce locale',
    category: 'Fruits secs',
    region: 'Djelfa',
    city: 'Messaâd',
    producer: 'Coopérative des Amandiers',
    quantity: 8,
    availability: 'now',
    period: 'Toute l’année',
    caliber: '22/24',
    packaging: 'Sacs sous vide 10 kg',
    min_order: '300 kg',
    certifications: ['Bio'],
    price: 'À partir de 1 600 DA/kg',
    image: '1508061253366-f7da158b6d46',
    description: 'Amandes des hauts plateaux, cassage et tri manuels.',
    created_at: daysAgo(11),
  },
]

export const providers: Provider[] = [
  {
    id: 's-froid-biskra',
    name: 'Frigo Ziban Logistique',
    category: 'Chambres froides',
    city: 'Biskra',
    summary: '6 chambres froides en zone d’activité de Biskra, accès poids lourds 24 h/24.',
    specs: [
      ['Capacité', '1 800 palettes'],
      ['Températures', '−25 °C à +12 °C, 6 chambres indépendantes'],
      ['Produits acceptés', 'Fruits, légumes, dattes, produits surgelés'],
      ['Services', 'Pré-refroidissement, quai réfrigéré, suivi des températures'],
      ['Disponibilité', '420 palettes libres à partir du 6 janvier'],
    ],
    certifications: ['Agrément sanitaire', 'HACCP'],
    tariff: { price: 600, unit: 'palette', duration: 'semaine', minimum: '10 palettes' },
    image: '1771904866827-8850e545f415',
    created_at: daysAgo(2),
  },
  {
    id: 's-froid-eloued',
    name: 'Souf Froid',
    category: 'Chambres froides',
    city: 'El Oued',
    summary: 'Stockage frigorifique pour dattes et pommes de terre au cœur du Souf, avec fumigation.',
    specs: [
      ['Capacité', '600 palettes'],
      ['Températures', '−18 °C à +4 °C'],
      ['Produits acceptés', 'Dattes, pommes de terre, fruits secs'],
      ['Services', 'Fumigation, tri et reconditionnement'],
      ['Disponibilité', 'Places libres immédiatement'],
    ],
    certifications: ['Agrément sanitaire'],
    tariff: { price: 450, unit: 'palette', duration: 'semaine', minimum: '5 palettes' },
    image: '1741655262435-4890ab9918fa',
    created_at: daysAgo(6),
  },
  {
    id: 's-entrepot-alger',
    name: 'Mitidja Entreposage',
    category: 'Stockage et entreposage',
    city: 'Alger',
    summary: 'Entrepôt sec sous douane près du port d’Alger, préparation de commandes.',
    specs: [
      ['Surface', '9 000 m², 7 500 emplacements palettes'],
      ['Régime', 'Entrepôt sous douane'],
      ['Services', 'Préparation de commandes, étiquetage, cross-docking'],
      ['Disponibilité', 'Emplacements libres, engagement au mois'],
    ],
    certifications: ['ISO 9001'],
    tariff: { price: 900, unit: 'palette', duration: 'mois', minimum: '20 palettes' },
    image: '1689942010216-dc412bb1e7a9',
    created_at: daysAgo(14),
  },
  {
    id: 's-transport-frigo',
    name: 'Sahel Express Frigorifique',
    category: 'Transport frigorifique',
    city: 'Biskra',
    summary: 'Semi-remorques frigorifiques Biskra → port d’Alger et port d’Oran, départs quotidiens.',
    specs: [
      ['Flotte', '45 semi-remorques frigorifiques, 33 palettes chacune'],
      ['Liaisons', 'Biskra → Alger, Biskra → Oran, Biskra → Skikda'],
      ['Températures', '−20 °C à +15 °C, enregistreur à bord'],
      ['Délai', 'Biskra → port d’Alger en 7 h environ'],
    ],
    certifications: ['Agrément sanitaire', 'ATP'],
    tariff: { price: 3500, unit: 'palette', duration: null, minimum: '8 palettes (groupage)' },
    image: '1711236441158-78a3479678cf',
    created_at: daysAgo(1),
  },
  {
    id: 's-transport-ouest',
    name: 'Trans-Ouest Logistique',
    category: 'Transport frigorifique',
    city: 'Oran',
    summary: 'Collecte en station et transport frigorifique dans l’Ouest vers le port d’Oran.',
    specs: [
      ['Flotte', '18 camions frigorifiques, porteurs et semi-remorques'],
      ['Liaisons', 'Mostaganem → Oran, Mascara → Oran'],
      ['Températures', '0 °C à +12 °C'],
    ],
    certifications: ['ATP'],
    tariff: { price: 2800, unit: 'palette', duration: null, minimum: '6 palettes' },
    image: '1601467995997-ac1ae9a8fff4',
    created_at: daysAgo(9),
  },
  {
    id: 's-transit-alger',
    name: 'Port Transit Alger',
    category: 'Transit et dédouanement',
    city: 'Alger',
    summary: 'Commissionnaire en douane au port d’Alger : dédouanement export, certificats et réservations.',
    specs: [
      ['Prestations', 'Déclaration d’export, certificat d’origine, phytosanitaire'],
      ['Ports', 'Alger, Oran, Béjaïa'],
      ['Délai', 'Dossier traité sous 24 h ouvrées'],
      ['Langues', 'Français, arabe, anglais'],
    ],
    certifications: ['Commissionnaire en douane agréé'],
    tariff: { price: 20000, unit: 'dossier', duration: null, minimum: '1 dossier' },
    image: '1562892302-97faedd66f1c',
    created_at: daysAgo(3),
  },
  {
    id: 's-maritime',
    name: 'Méditerranée Reefer Lines',
    category: 'Fret maritime',
    city: 'Oran',
    summary: 'Réservation de conteneurs reefer vers l’Europe, l’Afrique de l’Ouest et le Golfe.',
    specs: [
      ['Équipement', 'Conteneurs reefer 20’ et 40’'],
      ['Destinations', 'Marseille, Valence, Gênes, Afrique de l’Ouest, Golfe'],
      ['Services', 'Réservation, empotage surveillé, suivi du conteneur'],
    ],
    certifications: [],
    tariff: null,
    image: '1578575437130-527eed3abbec',
    created_at: daysAgo(18),
  },
  {
    id: 's-aerien',
    name: 'Alger Air Cargo Services',
    category: 'Fret aérien',
    city: 'Alger',
    summary: 'Fret aérien pour produits frais à forte valeur : fruits rouges, dattes premium, herbes.',
    specs: [
      ['Aéroports', 'Alger, Oran'],
      ['Services', 'Chambre froide aéroportuaire, palettisation aérienne'],
      ['Délai', 'Livraison Europe en 24 à 48 h'],
    ],
    certifications: ['Agent IATA'],
    tariff: { price: 300, unit: 'kg', duration: null, minimum: '100 kg' },
    image: '1571086291540-b137111fa1c7',
    created_at: daysAgo(5),
  },
  {
    id: 's-emballage',
    name: 'Cartonnerie des Ziban',
    category: 'Emballage et conditionnement',
    city: 'Biskra',
    summary: 'Plateaux et colis carton pour fruits, légumes et dattes, impression à votre marque.',
    specs: [
      ['Produits', 'Plateaux, colis télescopiques, raviers à dattes, intercalaires'],
      ['Impression', 'Jusqu’à 4 couleurs'],
      ['Délai', '7 à 10 jours après validation du BAT'],
    ],
    certifications: ['FSC'],
    tariff: { price: 60, unit: 'carton', duration: null, minimum: '5 000 cartons' },
    image: '1769355104335-acef3aa4c9b6',
    created_at: daysAgo(7),
  },
  {
    id: 's-labo',
    name: 'Laboratoire AgroQualité',
    category: 'Contrôle qualité et certification',
    city: 'Blida',
    summary: 'Analyses de résidus de pesticides et accompagnement aux certifications export.',
    specs: [
      ['Analyses', 'Résidus de pesticides (multi-résidus), métaux lourds, microbiologie'],
      ['Délai', 'Résultats en 3 à 5 jours ouvrés'],
      ['Accompagnement', 'Préparation GlobalG.A.P., BRCGS, IFS'],
    ],
    certifications: ['ISO 17025'],
    tariff: { price: 25000, unit: 'analyse', duration: null, minimum: '1 analyse' },
    image: '1684259498900-afdea87b1a97',
    created_at: daysAgo(21),
  },
]

export const forumThreads: ForumThread[] = [
  {
    id: 't1',
    title: 'Délais de dédouanement au port d’Alger en ce moment ?',
    category: 'Export et douane',
    author_id: 'u-youssef-a',
    summary: [
      'Dédouanement en 24 à 36 h en moyenne cette semaine, plus long le vendredi.',
      'Deux membres conseillent d’envoyer les documents au transitaire la veille du chargement.',
      'Le certificat phytosanitaire reste la première cause de retard.',
    ],
    group_members: null,
  },
  {
    id: 't2',
    title: 'Cherche 3 exportateurs pour grouper un conteneur reefer vers Dakar',
    category: 'Opportunités d’affaires',
    author_id: 'u-nadia-e',
    summary: [
      'Groupage d’un 40’ reefer prévu fin janvier vers Dakar.',
      'Deux exportateurs intéressés (agrumes et pommes de terre).',
      'Il manque environ 8 palettes pour remplir le conteneur.',
    ],
    group_members: null,
  },
  {
    id: 't3',
    title: 'Retour d’expérience : passer la certification GlobalG.A.P. en tant que petite exploitation',
    category: 'Normes et certifications',
    author_id: 'u-fatima-z',
    summary: [
      'Compter 6 à 9 mois de préparation pour une première certification.',
      'La certification de groupe via une coopérative réduit nettement les coûts.',
      'Le registre des traitements est le point le plus contrôlé lors de l’audit.',
    ],
    group_members: null,
  },
  {
    id: 't4',
    title: 'Chambre froide pour dattes : quelle température pour un stockage de 4 mois ?',
    category: 'Logistique et froid',
    author_id: 'u-ahmed-o',
    summary: [
      'Pour un stockage long, la plupart recommandent entre −2 °C et 0 °C.',
      'La fumigation avant mise en chambre est jugée indispensable.',
      'Un membre conseille de séparer les variétés molles et sèches.',
    ],
    group_members: null,
  },
  {
    id: 't5',
    title: 'Groupe « Agrumes export 2027 » : planning de campagne',
    category: 'Groupes d’exportateurs',
    author_id: 'u-karim-l',
    summary: [
      'Le groupe partage les dates de chargement prévues pour éviter les pics au port.',
      'Proposition de négocier ensemble un tarif de transport frigorifique.',
      'Prochain point d’échange prévu mi-janvier.',
    ],
    group_members: 14,
  },
  {
    id: 't6',
    title: 'Prix de la clémentine : vous tenez vos prix ou vous suivez le marché ?',
    category: 'Prix et marchés',
    author_id: 'u-omar-t',
    summary: [
      'Les cours baissent légèrement sur Rungis depuis deux semaines.',
      'Plusieurs membres privilégient les contrats de programme pour stabiliser leurs prix.',
    ],
    group_members: null,
  },
]

export const forumPosts: ForumPost[] = [
  {
    id: 't1-p1',
    thread_id: 't1',
    author_id: 'u-youssef-a',
    created_at: hoursAgo(20),
    text: 'Bonjour à tous. J’ai deux camions de tomates qui partent jeudi pour Marseille. Vous constatez des délais en ce moment au passage au port d’Alger ?',
  },
  {
    id: 't1-p2',
    thread_id: 't1',
    author_id: 'u-salma-k',
    created_at: hoursAgo(19),
    text: 'Entre 24 et 36 h cette semaine si le dossier est complet. Évitez le vendredi après-midi, c’est plus chargé.',
  },
  {
    id: 't1-p3',
    thread_id: 't1',
    author_id: 'u-hicham-b',
    created_at: hoursAgo(6),
    text: 'Même constat. Mon conseil : envoyez tout au transitaire la veille, surtout le certificat phyto. C’est lui qui bloque le plus souvent chez nous.',
  },
  {
    id: 't1-p4',
    thread_id: 't1',
    author_id: 'u-youssef-a',
    created_at: hoursAgo(2),
    text: 'Merci, je fais partir les documents mercredi soir.',
  },
  {
    id: 't2-p1',
    thread_id: 't2',
    author_id: 'u-nadia-e',
    created_at: daysAgo(1),
    text: 'J’ai 12 palettes de pommes pour Dakar fin janvier. Qui serait partant pour compléter un 40’ reefer à frais partagés ?',
  },
  {
    id: 't2-p2',
    thread_id: 't2',
    author_id: 'u-omar-t',
    created_at: hoursAgo(20),
    text: 'Intéressé pour 6 palettes d’oranges. Même température de transport ?',
  },
  {
    id: 't2-p3',
    thread_id: 't2',
    author_id: 'u-nadia-e',
    created_at: hoursAgo(18),
    text: 'Je vise +4 °C, compatible avec les agrumes. Il reste environ 8 places.',
  },
  {
    id: 't2-p4',
    thread_id: 't2',
    author_id: 'u-rachid-m',
    created_at: hoursAgo(5),
    text: 'Je peux proposer des pommes de terre, je vous écris en privé.',
  },
  {
    id: 't3-p1',
    thread_id: 't3',
    author_id: 'u-fatima-z',
    created_at: daysAgo(3),
    text: 'On vient d’obtenir GlobalG.A.P. pour 4 ha de serres. Je partage ce qu’on a appris si ça peut aider.',
  },
  {
    id: 't3-p2',
    thread_id: 't3',
    author_id: 'u-karim-l',
    created_at: daysAgo(2),
    text: 'Super. Combien de temps vous a pris la préparation ?',
  },
  {
    id: 't3-p3',
    thread_id: 't3',
    author_id: 'u-fatima-z',
    created_at: daysAgo(1),
    text: 'Environ 8 mois. On est passés par la coopérative pour une certification de groupe, beaucoup moins cher. L’auditeur a surtout vérifié le registre des traitements.',
  },
  {
    id: 't4-p1',
    thread_id: 't4',
    author_id: 'u-ahmed-o',
    created_at: daysAgo(4),
    text: 'Je veux garder mes Deglet Nour jusqu’au Ramadan. Vous stockez à quelle température ?',
  },
  {
    id: 't4-p2',
    thread_id: 't4',
    author_id: 'u-souf-froid',
    created_at: daysAgo(3),
    text: 'Entre −2 et 0 °C pour plusieurs mois, après fumigation. Nous séparons aussi les variétés molles des sèches.',
  },
  {
    id: 't4-p3',
    thread_id: 't4',
    author_id: 'u-ahmed-o',
    created_at: daysAgo(2),
    text: 'Merci, très clair.',
  },
  {
    id: 't5-p1',
    thread_id: 't5',
    author_id: 'u-karim-l',
    created_at: daysAgo(6),
    text: 'Je propose qu’on partage nos dates de chargement prévues pour janvier à mars. On pourra aussi négocier ensemble le transport.',
  },
  {
    id: 't5-p2',
    thread_id: 't5',
    author_id: 'u-hicham-b',
    created_at: daysAgo(5),
    text: 'Bonne idée. De mon côté, 3 chargements par semaine à partir du 15 janvier.',
  },
  {
    id: 't5-p3',
    thread_id: 't5',
    author_id: 'u-karim-l',
    created_at: daysAgo(3),
    text: 'Je fais un tableau récapitulatif et on se fait un point mi-janvier.',
  },
  {
    id: 't6-p1',
    thread_id: 't6',
    author_id: 'u-omar-t',
    created_at: daysAgo(5),
    text: 'Les prix baissent un peu à Rungis. Vous tenez vos prix ou vous suivez ?',
  },
  {
    id: 't6-p2',
    thread_id: 't6',
    author_id: 'u-nadia-e',
    created_at: daysAgo(4),
    text: 'Je travaille surtout en programme avec deux clients, ça amortit les variations.',
  },
]

export const articles: Article[] = [
  {
    id: 'a1',
    type: 'Lois et réglementation',
    title: 'Union européenne : nouvelles limites de résidus pour deux fongicides sur agrumes',
    summary: 'Les limites maximales baissent à partir de juillet 2027. Les lots récoltés après cette date devront être analysés selon les nouveaux seuils.',
    body: `Le règlement révise à la baisse les limites maximales de résidus pour deux fongicides utilisés en post-récolte sur les agrumes. Une période de transition s’applique aux produits mis sur le marché avant juillet 2027.

## Ce qui change pour les exportateurs

Les lots récoltés après l’entrée en vigueur seront contrôlés selon les nouveaux seuils. Un traitement conforme cette année peut donc devenir un motif de refus à l’arrivée la saison prochaine, même si la pratique n’a pas changé.

![Une analyse multi-résidus avant chaque expédition limite le risque de refus.](1684259498900-afdea87b1a97)

## Comment s’y préparer

Les exportateurs sont invités à vérifier leurs programmes de traitement avec leurs producteurs et à planifier des analyses multi-résidus avant chaque expédition. Mieux vaut le faire avant le début de campagne, quand les laboratoires ont encore de la place.

> Le registre des traitements reste la première pièce demandée en cas de contrôle.`,
    image: '1656567229591-72a12a4cb0d6',
    published_on: '2026-12-18',
  },
  {
    id: 'a2',
    type: 'Nouveaux produits',
    title: 'Les barquettes compostables gagnent les rayons de fruits rouges',
    summary: 'Plusieurs enseignes européennes demandent des emballages sans plastique pour la saison prochaine. Les fournisseurs adaptent leurs gammes.',
    body: `Après les essais de la saison passée, plusieurs distributeurs exigent des barquettes en fibre moulée pour les myrtilles et les framboises. Les surcoûts d’emballage restent significatifs, mais la demande est ferme pour la saison 2027.

## Un format à tester avant la campagne

La fibre moulée absorbe davantage l’humidité que le plastique. Il faut donc valider la tenue de la barquette sur toute la durée du trajet, en conditions réelles de température.

![Les formats en carton s’adaptent aux lignes de conditionnement existantes.](1769355104335-acef3aa4c9b6)

## Une offre locale qui se met en place

Les cartonneries locales commencent à proposer des formats compatibles avec les lignes de conditionnement existantes. Demandez des échantillons, puis faites-les valider par votre acheteur avant de commander un volume.`,
    image: '1594002348772-bc0cb57ade8b',
    published_on: '2026-12-15',
  },
  {
    id: 'a3',
    type: 'Prix et cours',
    title: 'Tomate : les prix remontent sur les marchés du sud de l’Europe',
    summary: 'Hausse de 4 % sur la semaine, portée par une offre européenne plus faible en raison du froid.',
    body: `La vague de froid en Europe du Sud réduit l’offre locale de tomates. Les cours de la tomate ronde progressent de 4 % sur une semaine sur les marchés de gros.

## Une fenêtre courte

Les opérateurs anticipent une stabilisation à la mi-janvier, avec la montée en charge des serres. Les lots disponibles tout de suite sont donc les mieux placés pour profiter de la hausse.

![La production sous serre doit monter en charge à la mi-janvier.](1524486361537-8ad15938e1a3)

## Ce que regardent les acheteurs

Le calibre et la fermeté à l’arrivée font la différence sur ces marchés. Une rupture de froid pendant le transport suffit à faire perdre l’avantage du prix.`,
    image: '1524593166156-312f362cada0',
    published_on: '2026-12-14',
  },
  {
    id: 'a7',
    type: 'Prix et cours',
    title: 'Dattes Deglet Nour : la demande se maintient après les fêtes',
    summary: 'Les cours gagnent 0,6 % à Marseille. Les acheteurs recherchent surtout des lots triés et conditionnés en petits formats.',
    body: `À Marseille, la Deglet Nour s’échange autour de 4,90 €/kg, en hausse de 0,6 % sur la semaine. Le marché reste calme mais régulier, sans le recul habituel de fin de saison.

## Le conditionnement fait le prix

Les petits formats prêts à vendre se négocient mieux que le vrac. Les acheteurs demandent un tri homogène et une humidité maîtrisée, avec une fiche technique par lot.

![Régime de dattes avant la récolte.](1642073537056-20608544f111)

> Pour un stockage long, séparez les variétés molles des variétés sèches.`,
    image: '1648288725055-5ba4063355b9',
    published_on: '2026-12-12',
  },
  {
    id: 'a4',
    type: 'Lois et réglementation',
    title: 'Certificat phytosanitaire électronique : généralisation prévue au premier semestre',
    summary: 'La version papier sera progressivement remplacée. Les exportateurs devront disposer d’un compte sur la plateforme officielle.',
    body: `La dématérialisation du certificat phytosanitaire sera étendue à tous les postes frontières au premier semestre 2027. Une phase de double circuit papier et électronique est prévue pendant trois mois.

## Ce qu’il faut faire maintenant

Les exportateurs et leurs transitaires doivent créer un compte sur la plateforme officielle et former leurs équipes. Désignez une personne responsable des dossiers pour éviter les doublons pendant la phase de transition.

![Un dossier incomplet peut immobiliser un conteneur au port.](1578575437130-527eed3abbec)

## Moins d’attente au port

À terme, le certificat circulera entre les services sans passer par un original papier. Les erreurs de saisie pourront être corrigées avant l’arrivée du lot, et non plus à quai.`,
    image: '1562892302-97faedd66f1c',
    published_on: '2026-12-10',
  },
  {
    id: 'a5',
    type: 'Bourse de marchandises',
    title: 'Huile d’olive : les cours se raffermissent avant la fin de récolte',
    summary: 'Les prix de l’huile vierge extra gagnent 2,4 % en une semaine, sur fond de récolte espagnole inférieure aux prévisions.',
    body: `Les cotations de l’huile d’olive vierge extra progressent pour la deuxième semaine consécutive. La récolte espagnole s’annonce inférieure aux premières estimations, ce qui soutient les prix des origines méditerranéennes.

![Les volumes de fin de récolte sont attendus par les acheteurs.](1698775942613-3e9fc114b2a1)

## Les acheteurs sécurisent leurs volumes

Les contrats se concluent plus tôt que d’habitude pour le premier trimestre. Un producteur qui dispose déjà de ses analyses et d’un prix ferme est en bonne position pour négocier.`,
    image: '1474979266404-7eaacbcd87c5',
    published_on: '2026-12-09',
  },
  {
    id: 'a8',
    type: 'Nouveaux produits',
    title: 'Avocat Hass : les acheteurs demandent des fruits prêts à consommer',
    summary: 'Le fruit affiné prend de la place en rayon. Pour les exportateurs, tout se joue sur la régularité de la matière sèche et du froid.',
    body: `Les distributeurs élargissent leur offre d’avocats affinés, vendus prêts à consommer. À Rotterdam, le Hass se négocie autour de 2,90 €/kg, en légère hausse sur la semaine.

## Des lots plus homogènes

L’affinage ne pardonne pas les lots mélangés : des fruits récoltés à des stades différents ne mûrissent pas ensemble. Les importateurs demandent donc un taux de matière sèche mesuré avant l’expédition.

![Le transport à température dirigée protège l’homogénéité du lot.](1711236441158-78a3479678cf)

Gardez les relevés de température du trajet : ils servent de preuve en cas de litige à l’arrivée.`,
    image: '1671624749229-7d37826013b5',
    published_on: '2026-12-07',
  },
  {
    id: 'a6',
    type: 'Salons et foires',
    title: 'Rencontres européennes du fruit et légume frais : inscriptions ouvertes pour le pavillon export',
    summary: 'Les stands partagés du pavillon export sont ouverts aux producteurs et exportateurs jusqu’au 10 janvier.',
    body: `Les candidatures pour exposer sur le pavillon export sont ouvertes jusqu’au 10 janvier. Le salon se tient à Berlin à partir du 3 février 2027.

## Un stand partagé pour les petites structures

Les stands partagés permettent aux petites structures d’être présentes à moindre coût. Un programme de rendez-vous acheteurs est organisé en amont du salon.

![Préparez des échantillons représentatifs du lot que vous vendez vraiment.](1724908097678-1cb50ee5e352)

## À prévoir avant le départ

Préparez une fiche par produit avec calibre, volumes, période et certifications. C’est ce que les acheteurs emportent, et ce qu’ils comparent une fois rentrés.`,
    image: '1775314054195-85f31de0c944',
    published_on: '2026-12-05',
  },
  {
    id: 'a9',
    type: 'Salons et foires',
    title: 'Biskra accueille le Salon de l’agriculture saharienne le 20 janvier',
    summary: 'Producteurs des Ziban et du Souf, stations de conditionnement et prestataires du froid se retrouvent à Biskra.',
    body: `Le Salon de l’agriculture saharienne ouvre ses portes à Biskra le 20 janvier 2027. Il réunit les producteurs des Ziban et du Souf ainsi que les stations de conditionnement de la région.

## Pourquoi y aller

C’est l’occasion de voir les lots avant la pleine campagne et de rencontrer directement les producteurs. Pour un exportateur, une journée sur place peut remplacer plusieurs semaines d’appels.

![Le froid et le stockage seront bien représentés parmi les exposants.](1741655262435-4890ab9918fa)`,
    image: '1524486361537-8ad15938e1a3',
    published_on: '2026-12-02',
  },
]

export const marketPrices: MarketPrice[] = [
  { id: 'mp1', product: 'Tomate ronde', market: 'Marseille', price: 1.18, unit: '€/kg', change: 4.2 },
  { id: 'mp2', product: 'Clémentine', market: 'Rungis', price: 1.45, unit: '€/kg', change: -2.1 },
  { id: 'mp3', product: 'Avocat Hass', market: 'Rotterdam', price: 2.9, unit: '€/kg', change: 1.3 },
  { id: 'mp4', product: 'Poivron rouge', market: 'Marseille', price: 1.62, unit: '€/kg', change: -5.4 },
  { id: 'mp5', product: 'Dattes Deglet Nour', market: 'Marseille', price: 4.9, unit: '€/kg', change: 0.6 },
  { id: 'mp6', product: 'Myrtille', market: 'Londres', price: 8.4, unit: '€/kg', change: 3 },
]

export const commodities: Commodity[] = [
  { id: 'c1', name: 'Blé tendre', place: 'Euronext', price: 228, unit: '€/t', change: -0.8 },
  { id: 'c2', name: 'Maïs', place: 'Euronext', price: 203, unit: '€/t', change: 1.1 },
  { id: 'c3', name: 'Sucre blanc', place: 'Londres', price: 512, unit: '$/t', change: -1.6 },
  { id: 'c4', name: 'Huile d’olive vierge extra', place: 'Jaén', price: 4.1, unit: '€/kg', change: 2.4 },
]

export const fairs: Fair[] = [
  { id: 'f1', name: 'Salon de l’agriculture saharienne', city: 'Biskra', scope: 'National', note: 'Exposants : producteurs des Ziban et du Souf, stations de conditionnement.', starts_on: '2027-01-20' },
  { id: 'f2', name: 'Rencontres européennes du fruit et légume frais', city: 'Berlin', scope: 'International', note: 'Pavillon export, rendez-vous acheteurs sur inscription.', starts_on: '2027-02-03' },
  { id: 'f3', name: 'Forum Golfe de l’agroalimentaire', city: 'Dubaï', scope: 'International', note: 'Forte demande en dattes et fruits secs.', starts_on: '2027-02-17' },
  { id: 'f4', name: 'Salon national de l’agriculture', city: 'Alger', scope: 'National', note: 'Espaces coopératives et innovations agricoles.', starts_on: '2027-04-22' },
  { id: 'f5', name: 'Fête des dattes et des oasis', city: 'Tolga', scope: 'National', note: 'Concours qualité, rencontres producteurs et exportateurs.', starts_on: '2027-10-12' },
]

export const testimonials: Testimonial[] = [
  {
    id: 'tm1',
    name: 'Bouzara Zakaria',
    role: 'Producteur de dattes',
    place: 'Tolga, Biskra',
    quote: 'J’ai publié mes Deglet Nour un lundi. Le jeudi, deux exportateurs m’avaient écrit directement, avec des quantités précises. Avant, il me fallait des semaines et trois intermédiaires pour en arriver là.',
  },
  {
    id: 'tm2',
    name: 'Ferhat Abderrahman',
    role: 'Exportateur de fruits et légumes',
    place: 'Alger',
    quote: 'Je publie mes besoins d’approvisionnement et ce sont les producteurs qui viennent à moi. J’ai trouvé un nouveau fournisseur d’agrumes en une semaine.',
  },
  {
    id: 'tm3',
    name: 'Berkani Abdelkader',
    role: 'Chambre froide et transport',
    place: 'Biskra',
    quote: 'Les demandes de devis arrivent avec la quantité, la durée et la température. L’assistant répond aux questions de prix le soir, je confirme le matin.',
  },
]
