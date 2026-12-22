// What each provider category covers, in general terms. Keys match `category` in demo/data.js.
export const services = [
  {
    name: 'Chambres froides',
    short: 'Pré-refroidissement et stockage à température dirigée.',
    text: 'Gardez vos produits à la bonne température entre la récolte et le chargement, et chargez quand le marché est prêt.',
    includes: ['Pré-refroidissement', 'Stockage positif ou négatif', 'Suivi des températures', 'Quai réfrigéré'],
  },
  {
    name: 'Transport frigorifique',
    short: 'De la station au port, sans rompre la chaîne du froid.',
    text: 'Un camion à la bonne température, de la ferme ou de la station de conditionnement jusqu’au port ou à l’aéroport.',
    includes: ['Camion complet', 'Groupage de palettes', 'Collecte en station', 'Relevé de température'],
  },
  {
    name: 'Transit et dédouanement',
    short: 'Déclarations, certificats et formalités au port.',
    text: 'Un commissionnaire en douane prépare votre dossier, vérifie les pièces et suit le lot jusqu’à l’embarquement.',
    includes: ['Déclaration d’export', 'Certificat d’origine', 'Dossier phytosanitaire', 'Suivi au port'],
  },
  {
    name: 'Fret maritime',
    short: 'Conteneurs réfrigérés vers vos marchés.',
    text: 'Réservez un conteneur réfrigéré et suivez-le du port de départ au port d’arrivée.',
    includes: ['Conteneurs 20’ et 40’', 'Réservation de cale', 'Empotage surveillé', 'Suivi du conteneur'],
  },
  {
    name: 'Fret aérien',
    short: 'Pour les produits fragiles ou à forte valeur.',
    text: 'Quand chaque jour compte : fruits rouges, herbes fraîches ou dattes haut de gamme livrés rapidement.',
    includes: ['Palettisation aérienne', 'Froid à l’aéroport', 'Expédition rapide', 'Petits volumes'],
  },
  {
    name: 'Emballage et conditionnement',
    short: 'Cartons, plateaux et barquettes à votre marque.',
    text: 'Des emballages adaptés au produit, au transport et aux exigences de votre acheteur.',
    includes: ['Plateaux et colis', 'Barquettes', 'Impression à votre marque', 'Étiquetage'],
  },
  {
    name: 'Contrôle qualité et certification',
    short: 'Analyses et préparation aux certifications.',
    text: 'Faites analyser vos lots avant le départ et préparez les certifications demandées par vos marchés.',
    includes: ['Résidus de pesticides', 'Microbiologie', 'Préparation GlobalG.A.P.', 'Rapports d’analyse'],
  },
  {
    name: 'Stockage et entreposage',
    short: 'Entrepôts secs et préparation de commandes.',
    text: 'De la place pour vos palettes, près des ports et des zones de production, au mois ou à la saison.',
    includes: ['Entrepôt sec', 'Entrepôt sous douane', 'Préparation de commandes', 'Étiquetage'],
  },
]
