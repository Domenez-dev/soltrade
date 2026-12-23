import { Photo } from '../Photo.jsx'
import { src, srcSet } from '../../content/images.js'
import { fmt, tariffLabel } from '../../lib/catalog.js'
import { initials, avatarColor } from '../../pages/market/context.js'

function CardImage({ id, alt }) {
  return (
    <Photo
      className="card-img"
      src={src(id, 640, 480)}
      srcSet={srcSet(id, [360, 480, 640], 4 / 3)}
      sizes="(min-width: 1200px) 300px, (min-width: 700px) 45vw, 92vw"
      width="640"
      height="480"
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}

export function Avatar({ name, size = 28 }) {
  return (
    <span className="avatar" style={{ '--avatar': avatarColor(name), width: size, height: size, fontSize: Math.round(size * 0.38) }} aria-hidden="true">
      {initials(name)}
    </span>
  )
}

export function FavButton({ active, onClick, label }) {
  return (
    <button
      type="button"
      className={`fav ${active ? 'is-active' : ''}`}
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? `Retirer ${label} des favoris` : `Ajouter ${label} aux favoris`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />
      </svg>
    </button>
  )
}

export function Availability({ product }) {
  return product.availability === 'now' ? (
    <span className="avail avail-now">Disponible</span>
  ) : (
    <span className="avail avail-soon">À venir · {product.period.split(' à ')[0].trim()}</span>
  )
}

export function ProductCard({ product: p, fav, onFav, onOpen, reason }) {
  return (
    <article className="card">
      <div className="card-media">
        <button type="button" className="card-media-btn" onClick={onOpen} tabIndex={-1} aria-hidden="true">
          <CardImage id={p.image} alt="" />
        </button>
        <FavButton active={fav} onClick={onFav} label={p.name} />
        <Availability product={p} />
      </div>
      <div className="card-body">
        {reason && <p className="card-reason">{reason}</p>}
        <p className="card-kicker">
          {p.category} · {p.region}
        </p>
        <h3 className="card-title">
          <button type="button" className="card-link" onClick={onOpen}>
            {p.name}
          </button>
        </h3>
        <p className="card-sub">{p.variety}</p>
        <p className="card-seller">
          <Avatar name={p.producer} size={24} />
          <span>
            {p.producer} · {p.city}
          </span>
        </p>
        <dl className="card-facts">
          <div>
            <dt>Volume</dt>
            <dd>{fmt(p.quantity)} t</dd>
          </div>
          <div>
            <dt>Période</dt>
            <dd>{p.period}</dd>
          </div>
        </dl>
        {p.certifications.length > 0 && (
          <ul className="tags" aria-label="Certifications">
            {p.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
        <div className="card-foot">
          <span className={`card-price ${p.price === 'Sur demande' ? 'is-muted' : ''}`}>{p.price}</span>
          <button type="button" className="btn-pill" onClick={onOpen}>
            Voir le lot
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProviderCard({ provider: s, fav, onFav, onOpen, reason }) {
  return (
    <article className="card">
      <div className="card-media">
        <button type="button" className="card-media-btn" onClick={onOpen} tabIndex={-1} aria-hidden="true">
          <CardImage id={s.image} alt="" />
        </button>
        <FavButton active={fav} onClick={onFav} label={s.name} />
        {s.tariff && <span className="avail avail-instant">Prix instantané</span>}
      </div>
      <div className="card-body">
        {reason && <p className="card-reason">{reason}</p>}
        <p className="card-kicker">
          {s.category} · {s.city}
        </p>
        <h3 className="card-title">
          <button type="button" className="card-link" onClick={onOpen}>
            {s.name}
          </button>
        </h3>
        <p className="card-sub">{s.summary}</p>
        <dl className="card-facts card-facts-single">
          <div>
            <dt>{s.specs[0][0]}</dt>
            <dd>{s.specs[0][1]}</dd>
          </div>
        </dl>
        <div className="card-foot">
          <span className={`card-price ${s.tariff ? '' : 'is-muted'}`}>
            {s.tariff ? `Dès ${tariffLabel(s.tariff)}` : 'Sur devis'}
          </span>
          <button type="button" className="btn-pill" onClick={onOpen}>
            Voir la fiche
          </button>
        </div>
      </div>
    </article>
  )
}
