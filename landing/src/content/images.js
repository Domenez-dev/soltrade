// Unsplash stand-ins, to replace with real photos.

const UNSPLASH = 'https://images.unsplash.com/photo-'

export function src(id, w, h) {
  const size = h ? `&w=${w}&h=${h}&fit=crop` : `&w=${w}`
  return `${UNSPLASH}${id}?auto=format&q=70${size}`
}

export function srcSet(id, widths, ratio) {
  return widths
    .map((w) => `${src(id, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`)
    .join(', ')
}

export const images = {
  hero: {
    id: '1771904866888-62b50c8c49f7',
    alt: "Palox remplis d'oranges fraîchement récoltées, alignés au bord d'un verger avant le chargement",
  },
  stamp: {
    id: '1642073537056-20608544f111',
    alt: 'Régime de dattes mûres encore accroché au palmier',
  },
  producer: {
    id: '1524486361537-8ad15938e1a3',
    alt: 'Rangées de plants de tomates dans une serre',
  },
  exporter: {
    id: '1562892302-97faedd66f1c',
    alt: "Vue aérienne d'un terminal portuaire rempli de conteneurs",
  },
  provider: {
    id: '1689942010216-dc412bb1e7a9',
    alt: "Entrepôt logistique avec rayonnages de palettes et chariot élévateur",
  },
  market: {
    id: '1724908097678-1cb50ee5e352',
    alt: 'Étals de fruits et légumes sur un marché de gros',
  },
  fair: {
    id: '1775314054195-85f31de0c944',
    alt: "Hall d'exposition d'un salon professionnel avec stands et visiteurs",
  },
  network: {
    id: '1769837496184-32831581c55a',
    alt: 'Porte-conteneurs chargé par des grues dans un port, à la tombée de la nuit',
  },
  closing: {
    id: '1590496793907-4d66e2994b4d',
    alt: '',
  },
}
