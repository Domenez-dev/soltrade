import { Link } from 'react-router-dom'
import { Carousel } from '../components/Carousel.jsx'
import { Picture } from '../components/Picture.jsx'
import { TYPE_CLASS, fmtDate } from '../lib/catalog.js'
import { getArticles, getThreads } from '../services/db.ts'

export function NewsCarousel() {
  const articles = getArticles().slice(0, 6)
  const [thread] = getThreads()

  return (
    <section id="actualites" className="section news-strip" aria-labelledby="news-strip-title">
      <div className="container">
        <div className="news-strip-head" data-reveal>
          <h2 id="news-strip-title" className="section-title">
            Actualités
          </h2>
          <Link className="link-arrow" to="/actualites">
            Toutes les actualités <span aria-hidden="true">→</span>
          </Link>
        </div>

        <Carousel trackClass="news-track" previous="Actualités précédentes" next="Actualités suivantes" data-reveal>
          {articles.map((a, i) => (
            <li key={a.id} className={`news-card ${i === 0 ? 'is-lead' : ''}`}>
              <Picture
                eager
                image={{ id: a.image, alt: '' }}
                ratio={i === 0 ? 8 / 5 : 4 / 5}
                widths={i === 0 ? [640, 960, 1440] : [400, 640, 800]}
                sizes={i === 0 ? '(min-width: 1000px) 820px, 95vw' : '(min-width: 1000px) 390px, (min-width: 640px) 45vw, 84vw'}
              />
              <div className="news-card-body">
                <p className="article-meta">
                  <span className={`type-tag ${TYPE_CLASS[a.type]}`}>{a.type}</span>
                  <time>{fmtDate(a.published_on)}</time>
                </p>
                <h3>
                  <Link to={`/actualites/${a.id}`}>{a.title}</Link>
                </h3>
                {i === 0 && <p className="news-card-summary">{a.summary}</p>}
              </div>
            </li>
          ))}
        </Carousel>

        <div className="forum-teaser" data-reveal>
          <p>
            <strong>Sur le forum</strong>
            <Link to={`/forum/${thread.id}`}>{thread.title}</Link>
          </p>
          <Link className="forum-teaser-btn" to="/forum">
            Entrer dans le forum <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
