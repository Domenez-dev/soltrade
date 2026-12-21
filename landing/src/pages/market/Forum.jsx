import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FORUM_CATEGORIES } from '../../demo/forum.js'
import { matches } from '../../demo/catalog.js'
import { Avatar } from '../../demo/Cards.jsx'
import { AiTag } from '../../ai/Assistant.jsx'
import { useMarket } from './context.js'

const ME = { name: 'Client démo', role: 'Acheteur', city: 'Alger' }

function NewThread({ onCreate, onCancel }) {
  return (
    <form
      className="new-thread"
      onSubmit={(e) => {
        e.preventDefault()
        const d = Object.fromEntries(new FormData(e.currentTarget))
        onCreate(d)
      }}
    >
      <h2 className="side-title">Nouvelle discussion</h2>
      <label className="field">
        <span>Titre</span>
        <input name="title" required placeholder="ex. Qui connaît un transitaire à Oran ?" />
      </label>
      <label className="field">
        <span>Rubrique</span>
        <select name="category" className="select">
          {FORUM_CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="text" rows="4" required />
      </label>
      <div className="row-actions">
        <button type="submit" className="btn btn-primary btn-small">
          Publier
        </button>
        <button type="button" className="btn-ghost" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  )
}

export function ForumList() {
  const { threads, addThread } = useMarket()
  const [cat, setCat] = useState('Toutes')
  const [q, setQ] = useState('')
  const [composing, setComposing] = useState(false)

  const list = threads.filter(
    (t) => (cat === 'Toutes' || t.category === cat) && matches([t.title, t.category, ...t.posts.map((p) => p.text)].join(' '), q),
  )
  const count = (c) => threads.filter((t) => t.category === c).length

  return (
    <main className="page">
      <div className="app-wide">
        <header className="page-head">
          <div>
            <h1 className="app-title">Forum</h1>
            <p className="page-lead">Partagez une information, posez une question, ouvrez une discussion de groupe.</p>
          </div>
          <button type="button" className="btn btn-primary btn-small" onClick={() => setComposing(true)}>
            Nouvelle discussion
          </button>
        </header>

        <div className="forum-layout">
          <aside className="forum-side">
            <label className="forum-search">
              <span className="sr-only">Rechercher dans le forum</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher dans le forum…" />
            </label>
            <nav aria-label="Rubriques">
              <ul className="forum-nav">
                {['Toutes', ...FORUM_CATEGORIES].map((c) => (
                  <li key={c}>
                    <button type="button" className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)} aria-pressed={cat === c}>
                      <span>{c}</span>
                      <span className="filter-count">{c === 'Toutes' ? threads.length : count(c)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <section aria-label="Discussions">
            {composing && (
              <NewThread
                onCancel={() => setComposing(false)}
                onCreate={(d) => {
                  addThread({
                    id: `t-${Date.now()}`,
                    title: d.title,
                    category: d.category,
                    author: ME,
                    lastActivity: 'à l’instant',
                    summary: ['Nouvelle discussion, en attente de réponses.'],
                    posts: [{ author: ME.name, role: `${ME.role} · ${ME.city}`, when: 'à l’instant', text: d.text }],
                  })
                  setComposing(false)
                }}
              />
            )}

            {list.length === 0 && (
              <div className="empty">
                <p className="empty-title">Aucune discussion trouvée.</p>
                <p>Lancez-la : quelqu’un a sûrement la réponse.</p>
              </div>
            )}

            <ol className="threads">
              {list.map((t) => (
                <li key={t.id} className="thread-row">
                  <Avatar name={t.author.name} size={44} />
                  <div className="thread-main">
                    <p className="thread-meta">
                      <span className="type-tag t-navy">{t.category}</span>
                      {t.group && <span className="type-tag t-green">Groupe · {t.group.members} membres</span>}
                    </p>
                    <h2 className="thread-title">
                      <Link to={`/demo/client/forum/${t.id}`}>{t.title}</Link>
                    </h2>
                    <p className="thread-ai">
                      <AiTag>Résumé IA</AiTag> {t.summary[0]}
                    </p>
                    <p className="thread-by">
                      {t.author.name} · {t.author.role}, {t.author.city}
                    </p>
                  </div>
                  <div className="thread-stats">
                    <strong>{t.posts.length - 1}</strong>
                    <span>réponse{t.posts.length - 1 > 1 ? 's' : ''}</span>
                    <span className="thread-when">{t.lastActivity}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </main>
  )
}

export function ForumThread() {
  const { id } = useParams()
  const { threads, addReply } = useMarket()
  const t = threads.find((x) => x.id === id)
  const [draft, setDraft] = useState('')

  if (!t) {
    return (
      <main className="page">
        <div className="app-wide">
          <p className="page-lead">Cette discussion n’existe pas.</p>
          <Link to="/demo/client/forum">← Retour au forum</Link>
        </div>
      </main>
    )
  }

  const related = threads.filter((x) => x.id !== t.id && x.category === t.category).slice(0, 3)

  return (
    <main className="page">
      <div className="app-wide thread-page">
        <div className="thread-content">
          <Link className="back" to="/demo/client/forum">
            ← Forum
          </Link>
          <p className="thread-meta">
            <span className="type-tag t-navy">{t.category}</span>
            {t.group && <span className="type-tag t-green">Discussion de groupe · {t.group.members} membres</span>}
          </p>
          <h1 className="app-title thread-h1">{t.title}</h1>

          <section className="ai-summary ai-summary-lg" aria-label="Résumé IA">
            <AiTag>Résumé IA de la discussion</AiTag>
            <ul>
              {t.summary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          <ol className="posts">
            {t.posts.map((p, i) => (
              <li key={i} className="post">
                <Avatar name={p.author} size={40} />
                <div>
                  <p className="post-by">
                    <strong>{p.author}</strong> <span>{p.role}</span> <time>{p.when}</time>
                  </p>
                  <p className="post-text">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <form
            className="reply"
            onSubmit={(e) => {
              e.preventDefault()
              if (!draft.trim()) return
              addReply(t.id, { author: ME.name, role: `${ME.role} · ${ME.city}`, when: 'à l’instant', text: draft.trim() })
              setDraft('')
            }}
          >
            <label className="field">
              <span>Votre réponse</span>
              <textarea rows="4" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Partagez votre expérience…" />
            </label>
            <button type="submit" className="btn btn-primary btn-small" disabled={!draft.trim()}>
              Répondre
            </button>
          </form>
        </div>

        <aside className="thread-side">
          {related.length > 0 && (
            <section className="side-card">
              <h2 className="side-title">
                Dans la même rubrique <AiTag>Recommandé</AiTag>
              </h2>
              <ul className="related">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link to={`/demo/client/forum/${r.id}`}>{r.title}</Link>
                    <span>
                      {r.posts.length - 1} réponses · {r.lastActivity}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="side-card">
            <h2 className="side-title">Règles du forum</h2>
            <p className="side-text">
              Pas de vente directe dans les discussions : publiez vos lots dans le marché. Restez factuel et citez vos
              sources pour les prix et la réglementation.
            </p>
          </section>
        </aside>
      </div>
    </main>
  )
}
