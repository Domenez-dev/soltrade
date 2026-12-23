import { Link } from 'react-router-dom'
import { Picture } from '../Picture.jsx'
import { TYPE_CLASS, fmtDate, readingTime } from '../../lib/catalog.js'

/** Article preview. `lead` is the wide one at the top of the page. */
export function StoryCard({ article: a, lead = false }) {
  const Title = lead ? 'h2' : 'h3'
  return (
    <article className={`story ${lead ? 'story-lead' : ''}`}>
      <div className="story-media">
        <Picture
          image={{ id: a.image, alt: '' }}
          ratio={lead ? 16 / 10 : 3 / 2}
          widths={lead ? [640, 960, 1280] : [360, 560, 800]}
          sizes={lead ? '(min-width: 900px) 560px, 92vw' : '(min-width: 700px) 440px, 92vw'}
          priority={lead}
        />
      </div>
      <div className="story-body">
        <p className="article-meta">
          <span className={`type-tag ${TYPE_CLASS[a.type]}`}>{a.type}</span>
          <time dateTime={a.published_on}>{fmtDate(a.published_on)}</time>
        </p>
        <Title className="story-title">
          <Link to={`/actualites/${a.id}`}>{a.title}</Link>
        </Title>
        <p className="story-summary">{a.summary}</p>
        <p className="story-more">Lecture {readingTime(a.body)} min</p>
      </div>
    </article>
  )
}
