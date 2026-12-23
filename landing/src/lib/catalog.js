export const CURRENCY = 'DA'

// Accent- and case-insensitive search: every word typed must appear somewhere.
export const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function matches(text, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (!words.length) return true
  const hay = normalize(text)
  return words.every((w) => hay.includes(w))
}

export const productText = (p) =>
  [p.name, p.variety, p.category, p.region, p.city, p.producer, p.description, p.packaging, ...p.certifications].join(' ')

export const providerText = (s) =>
  [s.name, s.category, s.city, s.summary, ...s.specs.flat(), ...s.certifications].join(' ')

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
export const fmt = (n) => nf.format(n)

const INVARIABLE = new Set(['kg', 'mois'])
export const plural = (word, n) => (n > 1 && !INVARIABLE.has(word) ? `${word}s` : word)

export const minQty = (tariff) => parseInt(tariff.minimum.replace(/\s/g, ''), 10) || 1

export function tariffLabel(t) {
  return `${fmt(t.price)} ${CURRENCY} HT / ${t.unit}${t.duration ? ` / ${t.duration}` : ''}`
}

export function estimate(t, qty, duration) {
  const d = t.duration ? duration : 1
  return t.price * qty * d
}

const HOUR = 3_600_000

export function timeAgo(iso) {
  const ms = Date.now() - new Date(iso)
  if (ms < 60_000) return 'à l’instant'
  if (ms < HOUR) return `il y a ${Math.floor(ms / 60_000)} min`
  if (ms < 24 * HOUR) return `il y a ${Math.floor(ms / HOUR)} h`
  return `il y a ${daysSince(iso)} j`
}

export const daysSince = (iso) => Math.floor((Date.now() - new Date(iso)) / (24 * HOUR))

// 'YYYY-MM-DD' is parsed as UTC, so it must be displayed in UTC too.
const dateFormat = (options) => {
  const f = new Intl.DateTimeFormat('fr-FR', { ...options, timeZone: 'UTC' })
  return (date) => f.format(new Date(date))
}
export const fmtDate = dateFormat({ dateStyle: 'medium' })
export const fmtDay = dateFormat({ day: '2-digit' })
export const fmtMonth = dateFormat({ month: 'short' })

export const fmtDateTime = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export const byNewest = (a, b) => b.created_at.localeCompare(a.created_at)

export const unique = (values) => [...new Set(values)]

export function marketUrl({ type, query }) {
  const params = new URLSearchParams()
  if (type === 'prestation') params.set('onglet', 'prestataires')
  if (query) params.set('q', query)
  return `/marche?${params}`
}

// Tag colour of each news type (.type-tag in theme.css).
export const TYPE_CLASS = {
  'Prix et cours': 't-red',
  'Bourse de marchandises': 't-navy',
  'Salons et foires': 't-kraft',
  'Lois et réglementation': 't-burgundy',
  'Nouveaux produits': 't-green',
}

export function toggle(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

export function countBy(items, key) {
  const out = {}
  for (const it of items) {
    const values = Array.isArray(it[key]) ? it[key] : [it[key]]
    for (const v of values) out[v] = (out[v] || 0) + 1
  }
  return out
}

/** Minutes, at 200 words a minute. */
export const readingTime = (text) => Math.max(1, Math.round(text.split(/\s+/).length / 200))
