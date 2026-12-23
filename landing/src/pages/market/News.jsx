import { useState } from 'react'
import { NEWS_TYPES } from '../../data/types.ts'
import { TYPE_CLASS, fmt, fmtDate, fmtDay, fmtMonth } from '../../lib/catalog.js'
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
  const [type, setType] = useState('Tout')
  const [alerts, setAlerts] = useState(() => new Set())
  const [fairAlerts, setFairAlerts] = useState(() => new Set())

  const toggleIn = (setter) => (v) =>
    setter((prev) => {
      const next = new Set(prev)
      if (next.has(v)) next.delete(v)
      else next.add(v)
      return next
    })

  const list = type === 'Tout' ? articles : articles.filter((a) => a.type === type)
  const showPrices = type === 'Tout' || type === 'Prix et cours'
  const showBourse = type === 'Tout' || type === 'Bourse de marchandises'
  const showFairs = type === 'Tout' || type === 'Salons et foires'

  return (
    <main className="page">
      <div className="app-wide">
        <header className="page-head">
          <div>
            <h1 className="app-title">Actualité agricole</h1>
            <p className="page-lead">
              Prix et cours, bourse de marchandises, salons et foires, lois et réglementation, nouveaux produits.
            </p>
          </div>
          <button
            type="button"
            className={`btn-pill ${alerts.has(type) ? 'is-on' : ''}`}
            onClick={() => toggleIn(setAlerts)(type)}
            aria-pressed={alerts.has(type)}
          >
            {alerts.has(type) ? 'Alerte activée' : `Activer une alerte${type === 'Tout' ? '' : ` « ${type} »`}`}
          </button>
        </header>

        <div className="pills" role="tablist" aria-label="Type d’actualité">
          {['Tout', ...NEWS_TYPES].map((t) => (
            <button key={t} type="button" role="tab" aria-selected={type === t} className="pill" onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="news-layout">
          <div className="news-main">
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

            {list.length === 0 && <p className="page-lead">Pas d’article de ce type cette semaine. Consultez les tableaux ci-contre.</p>}

            <ol className="articles">
              {list.map((a) => (
                <li key={a.id} className="article">
                  <p className="article-meta">
                    <span className={`type-tag ${TYPE_CLASS[a.type]}`}>{a.type}</span>
                    <time>{fmtDate(a.published_on)}</time>
                  </p>
                  <h3 className="article-title">{a.title}</h3>
                  <p className="article-summary">
                    <AiTag>En bref</AiTag> {a.summary}
                  </p>
                  <details>
                    <summary>Lire l’article</summary>
                    <p>{a.body}</p>
                  </details>
                </li>
              ))}
            </ol>
          </div>

          <aside className="news-side">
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
