import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '../components/Picture.jsx'
import { TYPE_CLASS, fmtDate } from '../lib/catalog.js'
import { getArticles } from '../services/db.ts'
import { src } from '../content/images.js'
import { Drawer } from '../components/market/Detail.jsx'

function Chevron({ back }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function NewsCarousel() {
  const articles = getArticles()
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const el = track.current
    const check = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    check()
    el.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      el.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  function move(dir) {
    const el = track.current
    const [, a, b] = el.children // the first card is wider
    const step = b.offsetLeft - a.offsetLeft
    const visible = Math.max(1, Math.round(el.clientWidth / step))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * visible * step, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="actualites" className="section news-strip" aria-labelledby="news-strip-title">
      <div className="container">
        <div className="news-strip-head" data-reveal>
          <h2 id="news-strip-title" className="section-title">
            Actualités
          </h2>
          <Link className="link-arrow" to="/marche/actualites">
            Toutes les actualités <span aria-hidden="true">→</span>
          </Link>
          <div className="news-strip-nav">
            <button type="button" className="roles-nav" onClick={() => move(-1)} disabled={edges.start} aria-label="Actualités précédentes">
              <Chevron back />
            </button>
            <button type="button" className="roles-nav" onClick={() => move(1)} disabled={edges.end} aria-label="Actualités suivantes">
              <Chevron />
            </button>
          </div>
        </div>

        <ul className="news-track" ref={track} data-reveal>
          {articles.map((a, i) => (
            <li key={a.id} className="news-card">
              <Picture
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
                  <button type="button" onClick={() => setSelected(a)}>
                    {a.title}
                  </button>
                </h3>
                {i === 0 && <p className="news-card-summary">{a.summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Drawer open={!!selected} onClose={() => setSelected(null)} label={selected?.title || 'Actualité'}>
        {selected && (
          <article className="detail">
            <div className="detail-media">
              <img src={src(selected.image, 960, 480)} width="960" height="480" alt="" />
            </div>
            <header className="detail-head">
              <p className="article-meta">
                <span className={`type-tag ${TYPE_CLASS[selected.type]}`}>{selected.type}</span>
                <time>{fmtDate(selected.published_on)}</time>
              </p>
              <h2 className="detail-title">{selected.title}</h2>
            </header>
            <p className="detail-desc">
              <strong>{selected.summary}</strong>
            </p>
            <p className="detail-desc">{selected.body}</p>
          </article>
        )}
      </Drawer>
    </section>
  )
}
