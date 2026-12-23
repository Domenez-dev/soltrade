// Demo summaries, recommendations and vendor replies, computed from the data.
// Called only by services/ai.ts.
import { CURRENCY, byNewest, daysSince, estimate, fmt, fmtDay, fmtMonth, minQty, plural } from '../lib/catalog.js'
import { getProducts, getProviders } from '../services/db.ts'

const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1)

export function summarizeProduct(p) {
  const when = p.availability === 'now' ? `disponibles maintenant (${lower(p.period)})` : `attendues à partir de ${lower(p.period.split(' à ')[0].trim())}`
  const certs = p.certifications.length ? ` Certifié ${p.certifications.join(', ')}.` : ''
  return `${fmt(p.quantity)} t de ${lower(p.name)} (${lower(p.variety)}), ${when} à ${p.city}.${certs} Commande minimum : ${p.min_order}. Prix : ${lower(p.price)}.`
}

export function summarizeProvider(s) {
  const first = s.specs.slice(0, 2).map(([k, v]) => `${lower(k)} : ${lower(v)}`).join(' ; ')
  const price = s.tariff
    ? `Tarif publié : ${fmt(s.tariff.price)} ${CURRENCY} HT par ${s.tariff.unit}${s.tariff.duration ? ` et par ${s.tariff.duration}` : ''}, minimum ${s.tariff.minimum}.`
    : 'Tarifs sur devis.'
  return `${s.category} à ${s.city} : ${first}. ${price}`
}

export function summarizeNews({ prices, commodities, fairs }) {
  const [tomato, clementine] = prices
  const oil = commodities.find((c) => c.name.startsWith('Huile d’olive'))
  const [fair] = fairs
  return [
    `Tomate en hausse de ${fmt(tomato.change)} % à ${tomato.market}, clémentine en léger recul à ${clementine.market}.`,
    `Huile d’olive : les cours progressent de ${fmt(oil.change)} % en une semaine.`,
    'Réglementation : nouvelles limites de résidus sur agrumes et certificat phytosanitaire électronique.',
    `Prochain salon : ${fair.name}, ${fair.city}, le ${fmtDay(fair.starts_on)} ${fmtMonth(fair.starts_on)}.`,
  ]
}

export function summarizeRequests(requests) {
  const sent = requests.length
  const answered = requests.filter((r) => r.auto_reply).length
  const s = (n) => (n > 1 ? 's' : '')
  return `${sent} demande${s(sent)} envoyée${s(sent)}, ${answered} réponse${s(answered)} automatique${s(answered)} reçue${s(answered)}. Les vendeurs confirment leurs prix sous 24 h.`
}

// Provider cities near each production region.
const REGION_CITIES = {
  Biskra: ['Biskra'],
  'El Oued': ['El Oued', 'Biskra'],
  Blida: ['Blida', 'Alger'],
  Tipaza: ['Alger', 'Blida'],
  Jijel: ['Alger'],
  Mascara: ['Oran'],
  Batna: ['Biskra'],
  Béjaïa: ['Alger'],
  Djelfa: ['Alger'],
}

export function providersForProduct(p, limit = 3) {
  const near = REGION_CITIES[p.region] || []
  const perishable = !['Huiles et olives', 'Fruits secs'].includes(p.category)
  return getProviders()
    .map((s) => {
      let score = 0
      const reasons = []
      if (near.includes(s.city)) {
        score += 3
        reasons.push(`à ${s.city}, près de la zone de production`)
      }
      if (perishable && ['Chambres froides', 'Transport frigorifique'].includes(s.category)) score += 2
      if (!perishable && s.category === 'Stockage et entreposage') score += 2
      if (s.category === 'Transit et dédouanement') score += 1.5
      if (p.category === 'Fruits rouges' && s.category === 'Fret aérien') {
        score += 3
        reasons.push('produit fragile, adapté au fret aérien')
      }
      if (p.category === 'Dattes' && s.id === 's-froid-eloued') reasons.push('spécialisé dans les dattes')
      if (!reasons.length) reasons.push(s.category.toLowerCase())
      return { item: s, score, reason: reasons.join(', ') }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

export function similarProducts(p, limit = 3) {
  return getProducts()
    .filter((o) => o.id !== p.id)
    .map((o) => ({
      item: o,
      score: (o.category === p.category ? 3 : 0) + (o.region === p.region ? 1.5 : 0) + (o.availability === 'now' ? 0.5 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item)
}

// Recommendations from what the visitor favourited and opened.
export function recommendProducts({ favs, viewed }, limit = 4) {
  const products = getProducts()
  const seen = products.filter((p) => favs.has(p.id) || viewed.includes(p.id))
  if (!seen.length) {
    return {
      reasonTitle: 'Disponibles maintenant et publiés récemment',
      items: products
        .filter((p) => p.availability === 'now')
        .sort(byNewest)
        .slice(0, limit)
        .map((p) => {
          const days = daysSince(p.created_at)
          return { item: p, reason: `Publié ${days === 0 ? 'aujourd’hui' : `il y a ${days} j`}` }
        }),
    }
  }
  const cats = new Map()
  const regions = new Map()
  for (const p of seen) {
    const w = favs.has(p.id) ? 2 : 1
    cats.set(p.category, (cats.get(p.category) || 0) + w)
    regions.set(p.region, (regions.get(p.region) || 0) + w)
  }
  const anchor = seen[seen.length - 1]
  const items = products
    .filter((p) => !seen.includes(p))
    .map((p) => {
      const c = cats.get(p.category) || 0
      const r = regions.get(p.region) || 0
      const reason = c
        ? `Même catégorie que ${seen.find((s) => s.category === p.category).name}`
        : r
          ? `Région ${p.region}, comme vos lots consultés`
          : 'Disponible maintenant'
      return { item: p, score: c * 3 + r * 1.5 + (p.availability === 'now' ? 0.5 : 0), reason }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
  return { reasonTitle: `D’après vos favoris et vos consultations (dont ${anchor.name})`, items }
}

export function vendorAutoReply({ kind, item_id, quantity }) {
  const s = getProviders().find((x) => x.id === item_id)
  if (s) {
    if (s.tariff) {
      const nums = (quantity || '').match(/\d+/g)?.map(Number) || []
      const qty = nums[0] || minQty(s.tariff)
      const dur = s.tariff.duration ? nums[1] || 1 : 1
      const total = estimate(s.tariff, qty, dur)
      return `Bonjour, merci pour votre demande. Sur la base de nos tarifs : ${fmt(qty)} ${plural(s.tariff.unit, qty)}${
        s.tariff.duration ? ` × ${fmt(dur)} ${plural(s.tariff.duration, dur)}` : ''
      } = ${fmt(total)} ${CURRENCY} HT. ${s.specs.find(([k]) => k === 'Disponibilité')?.[1] || 'Nous confirmons la disponibilité'}. Un responsable valide le devis sous 24 h.`
    }
    return `Bonjour, merci pour votre demande. Nos tarifs dépendent de la destination et de la période : un responsable vous envoie un devis détaillé sous 24 h.`
  }
  const p = getProducts().find((x) => x.id === item_id)
  if (p) {
    const what = kind === 'Échantillon' ? 'Nous pouvons préparer un échantillon cette semaine.' : `Le lot est ${p.availability === 'now' ? 'disponible' : `attendu (${lower(p.period)})`}, ${fmt(p.quantity)} t, minimum ${p.min_order}.`
    return `Bonjour, merci pour votre intérêt. ${what} ${p.producer} vous confirme le prix et la date de chargement sous 24 h.`
  }
  return 'Merci, votre demande a bien été reçue.'
}
