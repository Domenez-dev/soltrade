// Turns a request written in plain words ("je besoin de tomate", "y a-t-il des
// chambres froides à Biskra ?") into a marketplace search.
//
// TODO: placeholder. No AI is connected yet, so every request is read as a search
// for tomatoes. To plug the API in, replace the body of interpretRequest and keep
// the same result:
//   type:  'produit' | 'prestation'  which marketplace tab to open
//   query: string                    keywords for the marketplace search; every
//                                    word must match, so keep it short
// eslint-disable-next-line no-unused-vars
export async function interpretRequest(text) {
  return { type: 'produit', query: 'tomate' }
}

export function marketUrl({ type, query }) {
  const params = new URLSearchParams()
  if (type === 'prestation') params.set('onglet', 'prestataires')
  if (query) params.set('q', query)
  return `/marche?${params}`
}
