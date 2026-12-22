// Demo "Actualité agricole" content. All figures, events and articles are
// fictional and only illustrate the feature.

export const NEWS_TYPES = [
  'Prix et cours',
  'Bourse de marchandises',
  'Salons et foires',
  'Lois et réglementation',
  'Nouveaux produits',
]

// Tag colour of each type (see .type-tag in theme.css).
export const TYPE_CLASS = {
  'Prix et cours': 't-red',
  'Bourse de marchandises': 't-navy',
  'Salons et foires': 't-kraft',
  'Lois et réglementation': 't-burgundy',
  'Nouveaux produits': 't-green',
}

// Indicative wholesale prices on destination markets (fictional).
export const prices = [
  { product: 'Tomate ronde', market: 'Marseille', price: 1.18, unit: '€/kg', change: 4.2 },
  { product: 'Clémentine', market: 'Rungis', price: 1.45, unit: '€/kg', change: -2.1 },
  { product: 'Avocat Hass', market: 'Rotterdam', price: 2.9, unit: '€/kg', change: 1.3 },
  { product: 'Poivron rouge', market: 'Marseille', price: 1.62, unit: '€/kg', change: -5.4 },
  { product: 'Dattes Deglet Nour', market: 'Marseille', price: 4.9, unit: '€/kg', change: 0.6 },
  { product: 'Myrtille', market: 'Londres', price: 8.4, unit: '€/kg', change: 3.0 },
]

// Commodity exchange quotes (fictional).
export const commodities = [
  { name: 'Blé tendre', place: 'Euronext', price: 228, unit: '€/t', change: -0.8 },
  { name: 'Maïs', place: 'Euronext', price: 203, unit: '€/t', change: 1.1 },
  { name: 'Sucre blanc', place: 'Londres', price: 512, unit: '$/t', change: -1.6 },
  { name: 'Huile d’olive vierge extra', place: 'Jaén', price: 4.1, unit: '€/kg', change: 2.4 },
]

export const fairs = [
  { id: 'f1', day: '20', month: 'janv.', year: 2027, name: 'Salon de l’agriculture saharienne', city: 'Biskra', scope: 'National', note: 'Exposants : producteurs des Ziban et du Souf, stations de conditionnement.' },
  { id: 'f2', day: '03', month: 'févr.', year: 2027, name: 'Rencontres européennes du fruit et légume frais', city: 'Berlin', scope: 'International', note: 'Pavillon export, rendez-vous acheteurs sur inscription.' },
  { id: 'f3', day: '17', month: 'févr.', year: 2027, name: 'Forum Golfe de l’agroalimentaire', city: 'Dubaï', scope: 'International', note: 'Forte demande en dattes et fruits secs.' },
  { id: 'f4', day: '22', month: 'avr.', year: 2027, name: 'Salon national de l’agriculture', city: 'Alger', scope: 'National', note: 'Espaces coopératives et innovations agricoles.' },
  { id: 'f5', day: '12', month: 'oct.', year: 2027, name: 'Fête des dattes et des oasis', city: 'Tolga', scope: 'National', note: 'Concours qualité, rencontres producteurs et exportateurs.' },
]

export const articles = [
  {
    id: 'a1',
    image: '1656567229591-72a12a4cb0d6',
    type: 'Lois et réglementation',
    date: '18 déc. 2026',
    title: 'Union européenne : nouvelles limites de résidus pour deux fongicides sur agrumes',
    summary: 'Les limites maximales baissent à partir de juillet 2027. Les lots récoltés après cette date devront être analysés selon les nouveaux seuils.',
    body: 'Le règlement révise à la baisse les limites maximales de résidus pour deux fongicides utilisés en post-récolte sur les agrumes. Une période de transition s’applique aux produits mis sur le marché avant juillet 2027. Les exportateurs sont invités à vérifier leurs programmes de traitement avec leurs producteurs et à planifier des analyses multi-résidus avant chaque expédition.',
  },
  {
    id: 'a2',
    image: '1594002348772-bc0cb57ade8b',
    type: 'Nouveaux produits',
    date: '15 déc. 2026',
    title: 'Les barquettes compostables gagnent les rayons de fruits rouges',
    summary: 'Plusieurs enseignes européennes demandent des emballages sans plastique pour la saison prochaine. Les fournisseurs adaptent leurs gammes.',
    body: 'Après les essais de la saison passée, plusieurs distributeurs exigent des barquettes en fibre moulée pour les myrtilles et les framboises. Les surcoûts d’emballage restent significatifs, mais la demande est ferme pour la saison 2027. Les cartonneries locales commencent à proposer des formats compatibles avec les lignes de conditionnement existantes.',
  },
  {
    id: 'a3',
    image: '1524593166156-312f362cada0',
    type: 'Prix et cours',
    date: '14 déc. 2026',
    title: 'Tomate : les prix remontent sur les marchés du sud de l’Europe',
    summary: 'Hausse de 4 % sur la semaine, portée par une offre européenne plus faible en raison du froid.',
    body: 'La vague de froid en Europe du Sud réduit l’offre locale de tomates. Les cours de la tomate ronde progressent de 4 % sur une semaine sur les marchés de gros. Les opérateurs anticipent une stabilisation à la mi-janvier avec la montée en charge des serres.',
  },
  {
    id: 'a4',
    image: '1562892302-97faedd66f1c',
    type: 'Lois et réglementation',
    date: '10 déc. 2026',
    title: 'Certificat phytosanitaire électronique : généralisation prévue au premier semestre',
    summary: 'La version papier sera progressivement remplacée. Les exportateurs devront disposer d’un compte sur la plateforme officielle.',
    body: 'La dématérialisation du certificat phytosanitaire sera étendue à tous les postes frontières au premier semestre 2027. Les exportateurs et leurs transitaires doivent créer un compte sur la plateforme officielle et former leurs équipes. Une phase de double circuit papier/électronique est prévue pendant trois mois.',
  },
  {
    id: 'a5',
    image: '1474979266404-7eaacbcd87c5',
    type: 'Bourse de marchandises',
    date: '9 déc. 2026',
    title: 'Huile d’olive : les cours se raffermissent avant la fin de récolte',
    summary: 'Les prix de l’huile vierge extra gagnent 2,4 % en une semaine, sur fond de récolte espagnole inférieure aux prévisions.',
    body: 'Les cotations de l’huile d’olive vierge extra progressent pour la deuxième semaine consécutive. La récolte espagnole s’annonce inférieure aux premières estimations, ce qui soutient les prix des origines méditerranéennes. Les acheteurs sécurisent des volumes pour le premier trimestre.',
  },
  {
    id: 'a6',
    image: '1775314054195-85f31de0c944',
    type: 'Salons et foires',
    date: '5 déc. 2026',
    title: 'Rencontres européennes du fruit et légume frais : inscriptions ouvertes pour le pavillon export',
    summary: 'Les stands partagés du pavillon export sont ouverts aux producteurs et exportateurs jusqu’au 10 janvier.',
    body: 'Les candidatures pour exposer sur le pavillon export sont ouvertes. Les stands partagés permettent aux petites structures d’être présentes à moindre coût. Un programme de rendez-vous acheteurs est organisé en amont du salon.',
  },
]
