import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Picture } from '../../components/Picture.jsx'
import { StoryCard } from '../../components/news/StoryCard.jsx'
import { TYPE_CLASS, fmtDate, readingTime } from '../../lib/catalog.js'
import { getArticle, getArticles } from '../../services/db.ts'

// Body format: see Article in data/types.ts.
function Block({ text }) {
  const image = text.match(/^!\[(.*)\]\((.+)\)$/)
  if (image) {
    return (
      <figure>
        <Picture image={{ id: image[2], alt: '' }} ratio={16 / 9} widths={[640, 960, 1280]} sizes="(min-width: 800px) 720px, 92vw" />
        <figcaption>{image[1]}</figcaption>
      </figure>
    )
  }
  if (text.startsWith('## ')) return <h2>{text.slice(3)}</h2>
  if (text.startsWith('> ')) return <blockquote>{text.slice(2)}</blockquote>
  return <p>{text}</p>
}

function CopyLink() {
  const [label, setLabel] = useState('Copier le lien')
  return (
    <button
      type="button"
      className="btn-pill"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href)
          setLabel('Lien copié')
        } catch {
          setLabel('Copie impossible')
        }
      }}
    >
      <span aria-live="polite">{label}</span>
    </button>
  )
}

export default function Article() {
  const { id } = useParams()
  const article = getArticle(id)

  useEffect(() => {
    document.title = `${article ? article.title : 'Article introuvable'} · SolTrade`
  }, [article])

  if (!article) {
    return (
      <main id="main" className="page">
        <div className="app-wide">
          <h1 className="app-title">Cet article n’existe pas.</h1>
          <Link className="back" to="/actualites">
            ← Toutes les actualités
          </Link>
        </div>
      </main>
    )
  }

  // Same type first, then the most recent.
  const others = getArticles().filter((a) => a.id !== id)
  const related = [...others.filter((a) => a.type === article.type), ...others.filter((a) => a.type !== article.type)].slice(0, 3)

  return (
    <main id="main" className="page read">
      <article className="app-wide">
        <header className="read-head">
          <Link className="back" to="/actualites">
            ← Toutes les actualités
          </Link>
          <p className="article-meta">
            <Link className={`type-tag ${TYPE_CLASS[article.type]}`} to={`/actualites?type=${encodeURIComponent(article.type)}`}>
              {article.type}
            </Link>
            <time dateTime={article.published_on}>{fmtDate(article.published_on)}</time>
            <span>Lecture {readingTime(article.body)} min</span>
          </p>
          <h1 className="display read-title">{article.title}</h1>
          <p className="read-lead">{article.summary}</p>
        </header>

        <div className="read-hero">
          <Picture key={id} image={{ id: article.image, alt: '' }} ratio={21 / 10} widths={[768, 1280, 1920]} sizes="(min-width: 1320px) 1320px, 92vw" priority />
        </div>

        <div className="read-body">
          {article.body.split('\n\n').map((text) => (
            <Block key={text} text={text} />
          ))}
          <footer className="read-foot">
            <CopyLink key={id} />
            <Link className="link-arrow" to="/forum">
              En discuter sur le forum <span aria-hidden="true">→</span>
            </Link>
          </footer>
        </div>
      </article>

      <section className="app-wide read-next" aria-labelledby="read-next-title">
        <h2 id="read-next-title" className="section-title">
          À lire aussi
        </h2>
        <ul className="stories">
          {related.map((a) => (
            <li key={a.id}>
              <StoryCard article={a} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
