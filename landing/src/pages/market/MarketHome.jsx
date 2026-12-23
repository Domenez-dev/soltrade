import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard, ProviderCard } from '../../components/market/Cards.jsx'
import { Photo } from '../../components/Photo.jsx'
import { src } from '../../content/images.js'
import { AiTag } from '../../ai/Assistant.jsx'
import { byNewest, countBy, matches, productText, providerText, toggle, unique } from '../../lib/catalog.js'
import { recommendProducts, providersForProduct } from '../../services/ai.ts'
import { getProducts, getProviders } from '../../services/db.ts'
import { useMarket } from './context.js'

const EMPTY_PRODUCT_FILTERS = { categories: [], regions: [], certifications: [], availability: 'all', minQty: 0 }
const EMPTY_PROVIDER_FILTERS = { categories: [], cities: [], tariffOnly: false }

const PRODUCT_SORTS = {
  recent: ['Plus récents', byNewest],
  volume: ['Volume disponible', (a, b) => b.quantity - a.quantity],
  name: ['Nom (A → Z)', (a, b) => a.name.localeCompare(b.name, 'fr')],
}
const PROVIDER_SORTS = {
  recent: ['Plus récents', byNewest],
  name: ['Nom (A → Z)', (a, b) => a.name.localeCompare(b.name, 'fr')],
}

// [category, photo of its first listing]
const categoryTiles = (items) =>
  unique(items.map((i) => i.category)).map((c) => [c, items.find((i) => i.category === c).image])

function CheckGroup({ legend, options, selected, counts, onChange }) {
  return (
    <fieldset className="filter-group">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o} className={`filter-check ${counts[o] ? '' : 'is-empty'}`}>
          <input type="checkbox" checked={selected.includes(o)} onChange={() => onChange(toggle(selected, o))} />
          <span>{o}</span>
          <span className="filter-count">{counts[o] || 0}</span>
        </label>
      ))}
    </fieldset>
  )
}

export default function MarketHome() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('onglet') === 'prestataires' ? 'providers' : 'products'
  const query = params.get('q') || ''
  const { favs, toggleFav, favsOnly, setFavsOnly, viewed, openItem } = useMarket()

  const products = getProducts()
  const providers = getProviders()
  const tiles = useMemo(() => categoryTiles(tab === 'products' ? products : providers), [tab, products, providers])

  const [pf, setPf] = useState(EMPTY_PRODUCT_FILTERS)
  const [sf, setSf] = useState(EMPTY_PROVIDER_FILTERS)
  const [sort, setSort] = useState({ products: 'recent', providers: 'recent' })
  const [filtersOpen, setFiltersOpen] = useState(false)

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const productsInQuery = useMemo(() => products.filter((p) => matches(productText(p), query)), [products, query])
  const providersInQuery = useMemo(() => providers.filter((s) => matches(providerText(s), query)), [providers, query])

  const productResults = useMemo(() => {
    const list = productsInQuery.filter(
      (p) =>
        (!pf.categories.length || pf.categories.includes(p.category)) &&
        (!pf.regions.length || pf.regions.includes(p.region)) &&
        (!pf.certifications.length || pf.certifications.every((c) => p.certifications.includes(c))) &&
        (pf.availability === 'all' || p.availability === pf.availability) &&
        p.quantity >= pf.minQty &&
        (!favsOnly || favs.has(p.id)),
    )
    return list.sort(PRODUCT_SORTS[sort.products][1])
  }, [productsInQuery, pf, favsOnly, favs, sort.products])

  const providerResults = useMemo(() => {
    const list = providersInQuery.filter(
      (s) =>
        (!sf.categories.length || sf.categories.includes(s.category)) &&
        (!sf.cities.length || sf.cities.includes(s.city)) &&
        (!sf.tariffOnly || s.tariff) &&
        (!favsOnly || favs.has(s.id)),
    )
    return list.sort(PROVIDER_SORTS[sort.providers][1])
  }, [providersInQuery, sf, favsOnly, favs, sort.providers])

  const results = tab === 'products' ? productResults : providerResults

  const chips =
    tab === 'products'
      ? [
          ...pf.categories.map((v) => [v, () => setPf({ ...pf, categories: toggle(pf.categories, v) })]),
          ...pf.regions.map((v) => [v, () => setPf({ ...pf, regions: toggle(pf.regions, v) })]),
          ...pf.certifications.map((v) => [v, () => setPf({ ...pf, certifications: toggle(pf.certifications, v) })]),
          ...(pf.availability !== 'all'
            ? [[pf.availability === 'now' ? 'Disponible maintenant' : 'À venir', () => setPf({ ...pf, availability: 'all' })]]
            : []),
          ...(pf.minQty ? [[`${pf.minQty} t et plus`, () => setPf({ ...pf, minQty: 0 })]] : []),
        ]
      : [
          ...sf.categories.map((v) => [v, () => setSf({ ...sf, categories: toggle(sf.categories, v) })]),
          ...sf.cities.map((v) => [v, () => setSf({ ...sf, cities: toggle(sf.cities, v) })]),
          ...(sf.tariffOnly ? [['Prix instantané', () => setSf({ ...sf, tariffOnly: false })]] : []),
        ]
  if (favsOnly) chips.push(['Mes favoris', () => setFavsOnly(false)])
  if (query) chips.unshift([`« ${query} »`, () => setParam('q', '')])

  function clearAll() {
    setPf(EMPTY_PRODUCT_FILTERS)
    setSf(EMPTY_PROVIDER_FILTERS)
    setFavsOnly(false)
    setParam('q', '')
  }

  // Hidden while searching or filtering.
  const showRecs = chips.length === 0
  const recs = useMemo(() => {
    if (tab === 'products') return recommendProducts({ favs, viewed }, 5)
    const lastProduct = [...viewed].reverse().map((id) => products.find((p) => p.id === id)).find(Boolean)
    if (lastProduct) {
      return {
        reasonTitle: `Pour expédier votre dernier lot consulté (${lastProduct.name}, ${lastProduct.city})`,
        items: providersForProduct(lastProduct, 5),
      }
    }
    return {
      reasonTitle: 'Prestataires qui affichent leurs prix et répondent tout de suite',
      items: providers
        .filter((s) => s.tariff)
        .slice(0, 5)
        .map((s) => ({ item: s, reason: `Prix instantané · ${s.city}` })),
    }
  }, [tab, favs, viewed, products, providers])

  const activeTiles = tab === 'products' ? pf.categories : sf.categories
  function toggleTile(cat) {
    if (tab === 'products') setPf({ ...pf, categories: toggle(pf.categories, cat) })
    else setSf({ ...sf, categories: toggle(sf.categories, cat) })
  }

  const resultLabel =
    tab === 'products'
      ? `${results.length} ${results.length > 1 ? 'lots' : 'lot'}`
      : `${results.length} ${results.length > 1 ? 'prestataires' : 'prestataire'}`

  return (
    <main id="main" className="market">
      <section className="market-hero">
        <div className="app-wide">
          <div className="market-hero-head">
            <h1 className="app-title">
              {tab === 'products' ? 'Que cherchez-vous aujourd’hui ?' : 'Le bon prestataire, au bon endroit.'}
            </h1>
            <div className="tabs" role="tablist" aria-label="Catalogue">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'products'}
                aria-controls="results"
                className="tab"
                onClick={() => setParam('onglet', '')}
              >
                Produits <span className="tab-count">{productResults.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'providers'}
                aria-controls="results"
                className="tab"
                onClick={() => setParam('onglet', 'prestataires')}
              >
                Prestataires <span className="tab-count">{providerResults.length}</span>
              </button>
            </div>
          </div>

          <ul className="tiles" aria-label="Catégories">
            {tiles.map(([cat, img]) => (
              <li key={cat}>
                <button
                  type="button"
                  className={`tile ${activeTiles.includes(cat) ? 'is-active' : ''}`}
                  onClick={() => toggleTile(cat)}
                  aria-pressed={activeTiles.includes(cat)}
                >
                  <Photo src={src(img, 200, 200)} width="100" height="100" alt="" loading="lazy" />
                  <span>{cat}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showRecs && (
        <section className="recs" aria-labelledby="recs-title">
          <div className="app-wide">
            <div className="recs-head">
              <h2 id="recs-title" className="recs-title">
                Recommandé pour vous <AiTag>Recommandations IA</AiTag>
              </h2>
              <p className="recs-why">{recs.reasonTitle}</p>
            </div>
            <div className="recs-row">
              {recs.items.map(({ item, reason }) =>
                tab === 'products' ? (
                  <ProductCard
                    key={item.id}
                    product={item}
                    reason={reason}
                    fav={favs.has(item.id)}
                    onFav={() => toggleFav(item.id)}
                    onOpen={() => openItem('product', item.id)}
                  />
                ) : (
                  <ProviderCard
                    key={item.id}
                    provider={item}
                    reason={reason}
                    fav={favs.has(item.id)}
                    onFav={() => toggleFav(item.id)}
                    onOpen={() => openItem('provider', item.id)}
                  />
                ),
              )}
            </div>
          </div>
        </section>
      )}

      <div className="app-wide app-layout">
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Filtres">
          <div className="filters-head">
            <h2>Filtres</h2>
            <button type="button" className="link-btn" onClick={clearAll}>
              Tout effacer
            </button>
          </div>

          {tab === 'products' ? (
            <>
              <CheckGroup
                legend="Catégorie"
                options={unique(products.map((p) => p.category))}
                selected={pf.categories}
                counts={countBy(productsInQuery, 'category')}
                onChange={(v) => setPf({ ...pf, categories: v })}
              />
              <fieldset className="filter-group">
                <legend>Disponibilité</legend>
                {[
                  ['all', 'Toutes'],
                  ['now', 'Disponible maintenant'],
                  ['soon', 'À venir'],
                ].map(([v, l]) => (
                  <label key={v} className="filter-check">
                    <input
                      type="radio"
                      name="availability"
                      checked={pf.availability === v}
                      onChange={() => setPf({ ...pf, availability: v })}
                    />
                    <span>{l}</span>
                  </label>
                ))}
              </fieldset>
              <label className="filter-group filter-select">
                <span className="filter-legend">Volume minimum</span>
                <select value={pf.minQty} onChange={(e) => setPf({ ...pf, minQty: Number(e.target.value) })}>
                  <option value="0">Tous les volumes</option>
                  <option value="10">10 t et plus</option>
                  <option value="50">50 t et plus</option>
                  <option value="100">100 t et plus</option>
                </select>
              </label>
              <CheckGroup
                legend="Région"
                options={unique(products.map((p) => p.region)).sort()}
                selected={pf.regions}
                counts={countBy(productsInQuery, 'region')}
                onChange={(v) => setPf({ ...pf, regions: v })}
              />
              <CheckGroup
                legend="Certifications"
                options={unique(products.flatMap((p) => p.certifications)).sort()}
                selected={pf.certifications}
                counts={countBy(productsInQuery, 'certifications')}
                onChange={(v) => setPf({ ...pf, certifications: v })}
              />
            </>
          ) : (
            <>
              <CheckGroup
                legend="Métier"
                options={unique(providers.map((s) => s.category))}
                selected={sf.categories}
                counts={countBy(providersInQuery, 'category')}
                onChange={(v) => setSf({ ...sf, categories: v })}
              />
              <fieldset className="filter-group">
                <legend>Tarifs</legend>
                <label className="filter-check">
                  <input type="checkbox" checked={sf.tariffOnly} onChange={() => setSf({ ...sf, tariffOnly: !sf.tariffOnly })} />
                  <span>Avec prix instantané</span>
                  <span className="filter-count">{providersInQuery.filter((s) => s.tariff).length}</span>
                </label>
              </fieldset>
              <CheckGroup
                legend="Ville"
                options={unique(providers.map((s) => s.city)).sort()}
                selected={sf.cities}
                counts={countBy(providersInQuery, 'city')}
                onChange={(v) => setSf({ ...sf, cities: v })}
              />
            </>
          )}

          <button type="button" className="btn btn-primary filters-done" onClick={() => setFiltersOpen(false)}>
            Voir {resultLabel}
          </button>
        </aside>

        <section id="results" className="results" role="tabpanel" aria-label={tab === 'products' ? 'Produits' : 'Prestataires'}>
          <div className="results-bar">
            <p className="results-count" aria-live="polite">
              <span className="results-prefix">{tab === 'products' ? 'Tous les lots' : 'Tous les prestataires'} · </span>
              {resultLabel}
            </p>
            <button type="button" className="btn-ghost filters-toggle" onClick={() => setFiltersOpen(true)}>
              Filtres{chips.length ? ` (${chips.length})` : ''}
            </button>
            <label className="results-sort">
              <span>Trier par</span>
              <select value={sort[tab]} onChange={(e) => setSort({ ...sort, [tab]: e.target.value })}>
                {Object.entries(tab === 'products' ? PRODUCT_SORTS : PROVIDER_SORTS).map(([k, [label]]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {chips.length > 0 && (
            <ul className="chips" aria-label="Filtres actifs">
              {chips.map(([label, remove]) => (
                <li key={label}>
                  <button type="button" onClick={remove} aria-label={`Retirer le filtre ${label}`}>
                    {label} <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {results.length === 0 ? (
            <div className="empty">
              <p className="empty-title">Aucun résultat avec ces critères.</p>
              <p>Essayez un autre mot, retirez un filtre, ou demandez à l’assistant IA.</p>
              <button type="button" className="btn-ghost" onClick={clearAll}>
                Effacer la recherche et les filtres
              </button>
            </div>
          ) : (
            <div className="grid">
              {tab === 'products'
                ? results.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      fav={favs.has(p.id)}
                      onFav={() => toggleFav(p.id)}
                      onOpen={() => openItem('product', p.id)}
                    />
                  ))
                : results.map((s) => (
                    <ProviderCard
                      key={s.id}
                      provider={s}
                      fav={favs.has(s.id)}
                      onFav={() => toggleFav(s.id)}
                      onOpen={() => openItem('provider', s.id)}
                    />
                  ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
