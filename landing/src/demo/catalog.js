import { CURRENCY } from './data.js'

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
