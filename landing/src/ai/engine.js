// Demo assistant: intent rules over the demo data. Called only by services/ai.ts.
import { CONTACT_URL } from '../content/links.js'
import { CURRENCY, normalize, productText, providerText, estimate, fmt, fmtDay, fmtMonth, matches, plural, minQty } from '../lib/catalog.js'
import { getArticles, getCommodities, getFairs, getMarketPrices, getProducts, getProviders, getThreads } from '../services/db.ts'
import { LANDING_SUGGESTIONS, MARKET_SUGGESTIONS } from './suggestions.js'

const STOP = new Set(
  'je tu il nous vous on les des du de la le un une et ou a au aux en pour par sur avec dans est sont cherche trouve trouver veux voudrais besoin quel quelle quels quelles qui que quoi me moi mon ma mes vos votre y ai avez as bonjour svp merci il-y-a combien prix tarif tarifs cout coute'.split(
    ' ',
  ),
)

const has = (t, ...words) => words.some((w) => t.includes(w))
const keywords = (t) => t.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w))

function score(text, words) {
  const hay = normalize(text)
  return words.reduce((n, w) => n + (hay.includes(w.replace(/s$/, '')) ? 1 : 0), 0)
}

const PROVIDER_WORDS = {
  'Chambres froides': ['froid', 'frigo', 'chambre', 'stocker', 'stockage froid'],
  'Transport frigorifique': ['transport', 'camion', 'frigorifique', 'remorque'],
  'Transit et dedouanement': ['transit', 'douane', 'dedouan', 'transitaire'],
  'Fret maritime': ['maritime', 'bateau', 'conteneur', 'reefer'],
  'Fret aerien': ['aerien', 'avion'],
  'Emballage et conditionnement': ['emballage', 'carton', 'conditionnement'],
  'Controle qualite et certification': ['analyse', 'labo', 'laboratoire', 'residu'],
  'Stockage et entreposage': ['entrepot', 'entreposage'],
}

function findProviderCategory(t) {
  // Most words in common wins, so « camion frigorifique » is transport, not cold storage.
  let best = null
  let top = 0
  for (const [cat, words] of Object.entries(PROVIDER_WORDS)) {
    const hits = words.filter((w) => t.includes(w)).length
    if (hits > top) {
      best = normalize(cat)
      top = hits
    }
  }
  return best
}

// Landing search bar: plain words → { type, query } for the marketplace search,
// which needs every word of the query to match.
export function interpret(input) {
  const t = normalize(input)
  const category = findProviderCategory(t)
  if (category) {
    const pool = getProviders().filter((s) => normalize(s.category) === category)
    if (pool.length) {
      const near = pool.find((s) => t.includes(normalize(s.city)))
      return { type: 'prestation', query: near ? `${near.category} ${near.city}` : pool[0].category }
    }
  }

  const words = keywords(t).map((w) => w.replace(/s$/, ''))
  const products = getProducts()
  const named = words.filter((w) => products.some((p) => normalize(`${p.name} ${p.category}`).includes(w)))
  const details = words.filter((w) =>
    products.some((p) => normalize([p.region, p.city, ...p.certifications].join(' ')).includes(w)),
  )
  const full = [...new Set([...named, ...details])].join(' ')
  const found = products.some((p) => matches(productText(p), full))
  return { type: 'produit', query: (found ? full : named[0]) || words.join(' ') }
}

const productLink = (p) => ({ kind: 'product', id: p.id, label: p.name, meta: `${fmt(p.quantity)} t · ${p.city}` })
const providerLink = (s) => ({ kind: 'provider', id: s.id, label: s.name, meta: `${s.category} · ${s.city}` })

export function reply(input, context = 'market') {
  const t = normalize(input)
  const words = keywords(t)

  if (/^(bonjour|salut|hello|salam|bonsoir)\b/.test(t) && words.length <= 1) {
    return {
      text: 'Bonjour ! Je suis l’assistant SolTrade. Je peux chercher un produit ou un prestataire, estimer un prix, résumer une discussion ou une actualité, et vous guider sur la plateforme.',
      suggestions: context === 'market' ? MARKET_SUGGESTIONS : LANDING_SUGGESTIONS,
    }
  }

  if (context === 'landing') return landingReply(t)

  const products = getProducts()
  const providers = getProviders()

  // Summaries
  if (has(t, 'resum', 'en bref', 'synthese')) {
    if (has(t, 'actu', 'news', 'loi', 'reglement')) {
      const items = getArticles().slice(0, 3)
      return {
        text: `L’essentiel de l’actualité agricole :\n${items.map((a) => `• ${a.summary}`).join('\n')}`,
        links: [{ to: '/actualites', label: 'Ouvrir l’actualité agricole' }],
      }
    }
    const th = getThreads()[0]
    return {
      text: `Résumé de « ${th.title} » (${th.posts.length} messages) :\n${th.summary.map((s) => `• ${s}`).join('\n')}`,
      links: [{ to: `/forum/${th.id}`, label: 'Lire la discussion' }],
    }
  }

  // Provider price estimate (vendor auto-reply on published tariffs)
  const provCat = findProviderCategory(t)
  if (provCat) {
    const cityWord = providers.map((s) => s.city).find((c) => t.includes(normalize(c)))
    const candidates = providers.filter((s) => normalize(s.category) === provCat && (!cityWord || s.city === cityWord))
    const pool = candidates.length ? candidates : providers.filter((s) => normalize(s.category) === provCat)
    const s = pool.find((x) => x.tariff) || pool[0]
    if (s?.tariff && (has(t, 'combien', 'prix', 'tarif', 'cout', 'devis') || /\d/.test(t))) {
      const nums = (t.match(/\d+/g) || []).map(Number)
      const qty = nums[0] || minQty(s.tariff)
      const dur = s.tariff.duration ? nums[1] || 1 : 1
      return {
        text: `${s.name} (${s.city}) a publié ses tarifs : ${fmt(s.tariff.price)} ${CURRENCY} HT par ${s.tariff.unit}${
          s.tariff.duration ? ` et par ${s.tariff.duration}` : ''
        }.\nPour ${fmt(qty)} ${plural(s.tariff.unit, qty)}${s.tariff.duration ? ` pendant ${fmt(dur)} ${plural(s.tariff.duration, dur)}` : ''} : ${fmt(
          estimate(s.tariff, qty, dur),
        )} ${CURRENCY} HT (estimation, à confirmer dans le devis).`,
        items: [providerLink(s)],
      }
    }
    if (pool.length) {
      return {
        text: `Voici ${pool.length > 1 ? 'les prestataires' : 'le prestataire'} « ${pool[0].category.toLowerCase()} »${cityWord ? ` à ${cityWord}` : ''} :`,
        items: pool.slice(0, 3).map(providerLink),
      }
    }
  }

  // Market prices and commodities
  if (has(t, 'prix', 'cours', 'bourse', 'cotation')) {
    const row = getMarketPrices().find((p) => words.some((w) => normalize(p.product).includes(w.replace(/s$/, ''))))
    const com = getCommodities().find((c) => words.some((w) => normalize(c.name).includes(w.replace(/s$/, ''))))
    const hit = row || com
    if (hit) {
      const label = row ? `${row.product} à ${row.market}` : `${com.name} (${com.place})`
      return {
        text: `${label} : ${fmt(hit.price)} ${hit.unit}, ${hit.change >= 0 ? 'en hausse' : 'en baisse'} de ${fmt(Math.abs(hit.change))} % sur la semaine.`,
        links: [{ to: '/actualites', label: 'Voir tous les cours' }],
      }
    }
  }

  if (has(t, 'salon', 'foire', 'evenement')) {
    return {
      text: `Prochains salons et foires :\n${getFairs().slice(0, 3).map((f) => `• ${fmtDay(f.starts_on)} ${fmtMonth(f.starts_on)} : ${f.name}, ${f.city}`).join('\n')}`,
      links: [{ to: '/actualites', label: 'Voir le calendrier' }],
    }
  }

  if (has(t, 'forum', 'discussion', 'groupe')) {
    return {
      text: 'Discussions actives en ce moment :',
      links: getThreads().slice(0, 3).map((th) => ({ to: `/forum/${th.id}`, label: th.title })),
    }
  }

  if (has(t, 'document', 'certificat', 'exporter', 'procedure')) {
    return {
      text: 'Pour une expédition, on vous demande le plus souvent : facture commerciale, liste de colisage, certificat d’origine, certificat phytosanitaire, document de transport et déclaration d’export. Un transitaire de l’annuaire peut s’en charger.',
      items: providers.filter((s) => s.category === 'Transit et dédouanement').map(providerLink),
    }
  }

  if (has(t, 'devis', 'contacter', 'demande')) {
    return {
      text: 'Ouvrez un lot ou une fiche prestataire, puis remplissez « Contacter ». Le vendeur reçoit votre demande et son assistant vous répond tout de suite ; vous retrouvez tout dans « Demandes ».',
    }
  }

  // Product / provider search
  if (words.length) {
    const ps = products
      .map((p) => ({ p, s: score(productText(p), words) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
    if (ps.length) {
      const best = ps.filter((x) => x.s === ps[0].s).slice(0, 4)
      return {
        text: `J’ai trouvé ${best.length} lot${best.length > 1 ? 's' : ''} qui correspond${best.length > 1 ? 'ent' : ''} :`,
        items: best.map((x) => productLink(x.p)),
      }
    }
    const ss = providers
      .map((s) => ({ s, n: score(providerText(s), words) }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n)
    if (ss.length) return { text: 'Ces prestataires peuvent vous aider :', items: ss.slice(0, 3).map((x) => providerLink(x.s)) }
  }

  return {
    text: 'Je n’ai pas trouvé de réponse précise. Je transmets votre question à l’équipe support, qui vous répond dans votre messagerie. Vous pouvez aussi essayer :',
    suggestions: MARKET_SUGGESTIONS,
  }
}

function landingReply(t) {
  if (/\bia\b/.test(t) || has(t, 'intelligence', 'assistant', 'automatique')) {
    return {
      text: 'L’IA de SolTrade fait quatre choses :\n• elle répond à vos questions à toute heure (c’est moi) ;\n• elle résume les annonces, les discussions du forum et l’actualité ;\n• elle répond automatiquement aux demandes de prix pour les vendeurs, à partir de leurs tarifs ;\n• elle vous recommande des lots, des prestataires et des partenaires selon votre activité.',
      links: [{ to: '/marche', label: 'Voir le marché' }],
    }
  }
  if (has(t, 'marche', 'comment', 'fonctionne')) {
    return {
      text: 'Vous créez votre profil (producteur, exportateur ou prestataire), vous publiez ou vous cherchez, puis vous envoyez une demande de devis directement depuis la fiche. La réponse arrive dans votre messagerie.',
      links: [{ to: '/inscription', label: 'Créer mon profil' }],
    }
  }
  if (has(t, 'froid', 'frigo', 'transport', 'transit', 'prestataire', 'emballage')) {
    return {
      text: 'L’annuaire classe les prestataires par métier : chambres froides, transport frigorifique, transit, fret, emballage, contrôle qualité. Chaque fiche donne capacité, températures, localisation et tarifs. Essayez la recherche :',
      links: [{ to: '/marche?onglet=prestataires', label: 'Voir les prestataires' }],
    }
  }
  if (has(t, 'document', 'export', 'certificat', 'debut')) {
    return {
      text: 'Les documents les plus demandés : facture commerciale, liste de colisage, certificat d’origine, certificat phytosanitaire, document de transport, déclaration d’export. L’espace ressources explique quand et comment les obtenir.',
    }
  }
  if (has(t, 'prix', 'tarif', 'cout', 'gratuit', 'abonnement')) {
    return { text: 'Les offres et tarifs de SolTrade vous sont communiqués par l’équipe. Écrivez-nous à contact@soltrade.dz.', links: [{ to: CONTACT_URL, label: 'Contacter l’équipe' }] }
  }
  if (has(t, 'langue', 'arabe', 'anglais')) {
    return { text: 'La plateforme fonctionne en français, en arabe et en anglais, et l’IA traduit vos annonces et vos messages.' }
  }
  if (has(t, 'actu', 'salon', 'foire', 'loi', 'bourse', 'forum')) {
    return {
      text: 'En accès libre : l’actualité agricole (prix, bourse de marchandises, salons et foires, lois et réglementation, nouveaux produits) et un forum pour échanger entre professionnels.',
      links: [
        { to: '/actualites', label: 'Actualité agricole' },
        { to: '/forum', label: 'Forum' },
      ],
    }
  }
  if (has(t, 'inscri', 'compte', 'profil')) {
    return { text: 'L’inscription se fait en quelques minutes : vous choisissez votre profil, puis vous décrivez votre activité.', links: [{ to: '/inscription', label: 'Créer mon profil' }] }
  }
  return {
    text: 'Je transmets votre question à l’équipe SolTrade. En attendant, vous pouvez :',
    suggestions: LANDING_SUGGESTIONS,
    links: [{ to: '/marche', label: 'Voir le marché' }],
  }
}
