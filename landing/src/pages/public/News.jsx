import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { NEWS_TYPES } from '../../data/types.ts'
import { fmt, fmtDay, fmtMonth, matches } from '../../lib/catalog.js'
import { StoryCard } from '../../components/news/StoryCard.jsx'
import { summarizeNews } from '../../services/ai.ts'
import { getArticles, getCommodities, getFairs, getMarketPrices } from '../../services/db.ts'
import { AiTag } from '../../ai/Assistant.jsx'

function Change({ value }) {
  const up = value >= 0
  return (
    <span className={`change ${up ? 'is-up' : 'is-down'}`}>
      <span aria-hidden="true">{up ? '▲' : '▼'}</span> {up ? '+' : '−'}
      {fmt(Math.abs(value))} %<span className="sr-only">{up ? ' en hausse' : ' en baisse'}</span>
    </span>
  )
}

function QuoteTable({ caption, rows, cols }) {
  return (
    <table className="quotes">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

export default function News() {
  const articles = getArticles()
  const prices = getMarketPrices()
  const commodities = getCommodities()
  const fairs = getFairs()
  const [params, setParams] = useSearchParams()
  const type = NEWS_TYPES.includes(params.get('type')) ? params.get('type') : 'Tout'
  const q = params.get('q') || ''
  const [alerts, setAlerts] = useState(() => new Set())
  const [fairAlerts, setFairAlerts] = useState(() => new Set())

  useEffect(() => {
    document.title = 'Actualité agricole · SolTrade'
  }, [])

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const toggleIn = (setter) => (v) =>
    setter((prev) => {
      const next = new Set(prev)
      if (next.has(v)) next.delete(v)
      else next.add(v)
      return next
    })

  const found = articles.filter((a) => matches([a.title, a.summary, a.type, a.body].join(' '), q))
  const list = type === 'Tout' ? found : found.filter((a) => a.type === type)
  const [lead, ...rest] = list
  const showPrices = type === 'Tout' || type === 'Prix et cours'
  const showBourse = type === 'Tout' || type === 'Bourse de marchandises'
  const showFairs = type === 'Tout' || type === 'Salons et foires'

  return (
    <main id="main" className="page news-page">
      <div className="app-wide">
        <header className="page-head">
          <div>
            <h1 className="app-title">Actualité agricole</h1>
            <p className="page-lead">
              Prix et cours, bourse de marchandises, salons et foires, lois et réglementation, nouveaux produits.
            </p>
          </div>
          <label className="forum-search news-search">
            <span className="sr-only">Rechercher un article</span>
            <input type="search" value={q} onChange={(e) => setParam('q', e.target.value)} placeholder="Rechercher un article…" />
          </label>
        </header>

        <div className="news-tools">
          <div className="pills" role="group" aria-label="Type d’actualité">
            {['Tout', ...NEWS_TYPES].map((t) => (
              <button key={t} type="button" aria-pressed={type === t} className="pill" onClick={() => setParam('type', t === 'Tout' ? '' : t)}>
                {t} <span className="pill-count">{t === 'Tout' ? found.length : found.filter((a) => a.type === t).length}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`btn-pill ${alerts.has(type) ? 'is-on' : ''}`}
            onClick={() => toggleIn(setAlerts)(type)}
            aria-pressed={alerts.has(type)}
          >
            {alerts.has(type) ? 'Alerte activée' : `Activer une alerte${type === 'Tout' ? '' : ` « ${type} »`}`}
          </button>
        </div>

        <div className="news-layout">
          <div className="news-main">
            {lead ? (
              <>
                <StoryCard key={lead.id} article={lead} lead />
                <ul className="stories">
                  {rest.map((a) => (
                    <li key={a.id}>
                      <StoryCard article={a} />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="empty">
                <p className="empty-title">Aucun article trouvé.</p>
                <p>Essayez un autre mot, ou revenez à toutes les actualités.</p>
                <Link className="link-arrow" to="/actualites">
                  Voir toutes les actualités
                </Link>
              </div>
            )}
          </div>

          <aside className="news-side">
            <section className="brief" aria-labelledby="brief-title">
              <h2 id="brief-title" className="brief-title">
                Cette semaine, en bref <AiTag>Résumé IA</AiTag>
              </h2>
              <ul>
                {summarizeNews({ prices, commodities, fairs }).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            {showPrices && (
              <section className="side-card">
                <QuoteTable
                  caption="Prix sur les marchés de gros"
                  cols={['Produit', 'Prix', 'Semaine']}
                  rows={prices.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">
                        {r.product}
                        <span>{r.market}</span>
                      </th>
                      <td>
                        {fmt(r.price)} {r.unit}
                      </td>
                      <td>
                        <Change value={r.change} />
                      </td>
                    </tr>
                  ))}
                />
              </section>
            )}
            {showBourse && (
              <section className="side-card">
                <QuoteTable
                  caption="Bourse de marchandises"
                  cols={['Matière', 'Cours', 'Semaine']}
                  rows={commodities.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">
                        {r.name}
                        <span>{r.place}</span>
                      </th>
                      <td>
                        {fmt(r.price)} {r.unit}
                      </td>
                      <td>
                        <Change value={r.change} />
                      </td>
                    </tr>
                  ))}
                />
              </section>
            )}
            {showFairs && (
              <section className="side-card" aria-labelledby="fairs-title">
                <h2 id="fairs-title" className="side-title">
                  Salons et foires
                </h2>
                <ol className="fairs">
                  {fairs.map((f) => (
                    <li key={f.id}>
                      <span className="fair-date">
                        <strong>{fmtDay(f.starts_on)}</strong>
                        {fmtMonth(f.starts_on)}
                      </span>
                      <span className="fair-info">
                        <strong>{f.name}</strong>
                        <span>
                          {f.city} · {f.scope}
                        </span>
                        <span className="fair-note">{f.note}</span>
                      </span>
                      <button
                        type="button"
                        className={`fair-alert ${fairAlerts.has(f.id) ? 'is-on' : ''}`}
                        onClick={() => toggleIn(setFairAlerts)(f.id)}
                        aria-pressed={fairAlerts.has(f.id)}
                        aria-label={`Me prévenir pour ${f.name}`}
                      >
                        {fairAlerts.has(f.id) ? '✓ Rappel' : 'Me prévenir'}
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
