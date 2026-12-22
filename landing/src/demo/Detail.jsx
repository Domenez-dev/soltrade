import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SIGNUP_URL } from '../content/links.js'
import { src } from '../content/images.js'
import { CURRENCY } from './data.js'
import { estimate, fmt, minQty, plural, tariffLabel } from './catalog.js'
import { Availability, FavButton } from './Cards.jsx'
import { AiTag, AiMark } from '../ai/Assistant.jsx'
import { summarizeProduct, summarizeProvider, providersForProduct, similarProducts, vendorAutoReply } from '../ai/smart.js'

// Side panel built on <dialog>: focus trap, Esc to close and inert page for free.
export function Drawer({ open, onClose, label, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  // Back to the top when another item opens in the same panel.
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
  }, [label])
  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="drawer-inner">
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        {open && children}
      </div>
    </dialog>
  )
}

function Specs({ rows }) {
  return (
    <dl className="detail-specs">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function AiSummary({ text }) {
  return (
    <div className="ai-summary">
      <AiTag>Résumé IA</AiTag>
      <p>{text}</p>
    </div>
  )
}

function AutoReply({ from, text }) {
  return (
    <div className="auto-reply">
      <p className="auto-reply-who">
        <AiMark size={14} /> Réponse automatique de {from}
      </p>
      <p>{text}</p>
    </div>
  )
}

function RequestForm({ to, itemId, kinds, defaults, onSend }) {
  const [kind, setKind] = useState(kinds[0])
  const [sent, setSent] = useState(null)
  const [answer, setAnswer] = useState(null)

  function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const req = { ...data, kind, itemId }
    onSend(req)
    setSent(req)
    setAnswer(null)
    setTimeout(() => setAnswer(vendorAutoReply(req)), 900)
  }

  if (sent) {
    return (
      <div className="request-sent" role="status">
        <p>
          <strong>Demande envoyée à {to}.</strong> Vous la retrouvez dans « Demandes ».
        </p>
        {answer ? (
          <AutoReply from={to} text={answer} />
        ) : (
          <p className="auto-reply-wait">
            <AiMark size={14} /> L’assistant de {to} prépare une réponse…
          </p>
        )}
        <button type="button" className="btn-ghost" onClick={() => setSent(null)}>
          Envoyer une autre demande
        </button>
      </div>
    )
  }

  return (
    <form className="request" onSubmit={submit}>
      <h3 className="detail-h3">Contacter {to}</h3>
      <fieldset className="segmented">
        <legend className="sr-only">Type de demande</legend>
        {kinds.map((k) => (
          <label key={k}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
            <span>{k}</span>
          </label>
        ))}
      </fieldset>
      <div className="request-row">
        {defaults.fields.map((f) => (
          <label key={f.name} className="field">
            <span>{f.label}</span>
            <input name={f.name} type={f.type || 'text'} defaultValue={f.value} placeholder={f.placeholder} required={f.required} />
          </label>
        ))}
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows="4" defaultValue={defaults.message} required />
      </label>
      <p className="request-hint">
        <AiMark size={14} /> Le vendeur a activé les réponses automatiques : vous recevez une première réponse tout de suite.
      </p>
      <button type="submit" className="btn btn-primary">
        Envoyer la demande
      </button>
    </form>
  )
}

export function MiniList({ title, items, onOpenItem, tag = 'Recommandé' }) {
  return (
    <section className="mini">
      <h3 className="detail-h3">
        {title} {tag && <AiTag>{tag}</AiTag>}
      </h3>
      <ul className="mini-list">
        {items.map(({ item, reason, kind }) => (
          <li key={item.id}>
            <button type="button" onClick={() => onOpenItem(kind, item.id)}>
              <img src={src(item.image, 160, 160)} width="80" height="80" alt="" loading="lazy" />
              <span>
                <strong>{item.name}</strong>
                <span>{reason}</span>
              </span>
              <span aria-hidden="true" className="mini-arrow">
                →
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

// Shown instead of the request form outside the client space (no onSend): contacting needs an account.
function SignupToContact({ to }) {
  return (
    <div className="request">
      <h3 className="detail-h3">Contacter {to}</h3>
      <p>Créez votre profil pour envoyer une demande de devis ou de renseignements.</p>
      <div className="signup-actions">
        <Link className="btn btn-primary" to={SIGNUP_URL}>
          Créer mon profil
        </Link>
        <Link className="link-arrow" to="/marche">
          Voir le marché <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}

export function ProductDetail({ product: p, fav, onFav, onSend, onOpenItem }) {
  const shipping = providersForProduct(p).map((x) => ({ ...x, kind: 'provider' }))
  const similar = similarProducts(p).map((item) => ({
    item,
    kind: 'product',
    reason: `${item.category} · ${item.city} · ${fmt(item.quantity)} t`,
  }))
  return (
    <article className="detail">
      <div className="detail-media">
        <img src={src(p.image, 960, 540)} width="960" height="540" alt={p.name} />
        <Availability product={p} />
      </div>
      <header className="detail-head">
        <p className="card-kicker">
          {p.category} · {p.region}
        </p>
        <div className="detail-title-row">
          <h2 className="detail-title">{p.name}</h2>
          <FavButton active={fav} onClick={onFav} label={p.name} />
        </div>
        <p className="detail-sub">
          {p.variety} · <strong>{p.producer}</strong>, {p.city}
        </p>
      </header>
      <AiSummary text={summarizeProduct(p)} />
      <Specs
        rows={[
          ['Volume disponible', `${fmt(p.quantity)} t`],
          ['Période', p.period],
          ['Calibre', p.caliber],
          ['Conditionnement', p.packaging],
          ['Commande minimum', p.minOrder],
          ['Prix indicatif', p.price],
          ['Certifications', p.certifications.join(', ') || 'Aucune'],
        ]}
      />
      <p className="detail-desc">{p.description}</p>
      <RequestForm
        to={p.producer}
        itemId={p.id}
        kinds={['Devis', 'Renseignements', 'Échantillon']}
        defaults={{
          fields: [
            { name: 'quantite', label: 'Quantité souhaitée', placeholder: 'ex. 20 t', required: true },
            { name: 'destination', label: 'Pays de destination', placeholder: 'ex. France' },
          ],
          message: `Bonjour, votre lot de ${p.name.toLowerCase()} m’intéresse. Pouvez-vous m’indiquer vos conditions et vos dates de chargement ?`,
        }}
        onSend={(data) => onSend({ item: p.name, to: p.producer, ...data })}
      />
      {onOpenItem && <MiniList title="Pour expédier ce lot" items={shipping} onOpenItem={onOpenItem} />}
      {onOpenItem && <MiniList title="Lots similaires" items={similar} onOpenItem={onOpenItem} />}
    </article>
  )
}

function PriceEstimator({ provider: s, qty, setQty, duration, setDuration }) {
  const t = s.tariff
  const min = minQty(t)
  const total = estimate(t, qty, duration)
  return (
    <section className="estimator" aria-labelledby="estimator-title">
      <h3 id="estimator-title" className="detail-h3">
        Prix instantané <AiTag>Réponse automatique</AiTag>
      </h3>
      <div className="estimator-q">
        <span>Combien pour</span>
        <input
          type="number"
          min="1"
          inputMode="numeric"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          aria-label={`Nombre de ${plural(t.unit, 2)}`}
        />
        <span>
          {plural(t.unit, qty)}
          {t.duration ? '' : '\u00a0?'}
        </span>
        {t.duration && (
          <>
            <span>pendant</span>
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={duration}
              onChange={(e) => setDuration(Math.max(1, Number(e.target.value) || 1))}
              aria-label={`Durée en ${plural(t.duration, 2)}`}
            />
            <span>{plural(t.duration, duration)}&nbsp;?</span>
          </>
        )}
      </div>
      <div className="estimator-answer" aria-live="polite">
        <p className="estimator-who">
          <AiMark size={14} /> Assistant de {s.name}
        </p>
        <p>
          D’après nos tarifs publiés : {fmt(qty)} {plural(t.unit, qty)}
          {t.duration ? ` × ${fmt(duration)} ${plural(t.duration, duration)}` : ''} × {fmt(t.price)} {CURRENCY} ={' '}
          <strong>
            {fmt(total)} {CURRENCY} HT
          </strong>
          .
        </p>
        {qty < min && <p className="estimator-warn">Attention : le minimum est de {t.minimum}.</p>}
        <p className="estimator-note">Estimation indicative, confirmée dans le devis.</p>
      </div>
    </section>
  )
}

export function ProviderDetail({ provider: s, fav, onFav, onSend }) {
  const [qty, setQty] = useState(() => (s.tariff ? Math.max(minQty(s.tariff), s.tariff.unit === 'palette' ? 20 : 1) : 1))
  const [duration, setDuration] = useState(2)
  const unit = s.tariff?.unit
  return (
    <article className="detail">
      <div className="detail-media">
        <img src={src(s.image, 960, 540)} width="960" height="540" alt={s.name} />
      </div>
      <header className="detail-head">
        <p className="card-kicker">
          {s.category} · {s.city}
        </p>
        <div className="detail-title-row">
          <h2 className="detail-title">{s.name}</h2>
          {onFav && <FavButton active={fav} onClick={onFav} label={s.name} />}
        </div>
        <p className="detail-sub">{s.summary}</p>
      </header>
      <AiSummary text={summarizeProvider(s)} />
      <Specs
        rows={[
          ...s.specs,
          ['Tarifs publiés', s.tariff ? `${tariffLabel(s.tariff)} · minimum ${s.tariff.minimum}` : 'Sur devis'],
          ['Certifications', s.certifications.join(', ') || 'Aucune'],
          ['Coordonnées', 'Visibles une fois connecté'],
        ]}
      />
      {s.tariff && (
        <PriceEstimator provider={s} qty={qty} setQty={setQty} duration={duration} setDuration={setDuration} />
      )}
      {onSend ? (
        <RequestForm
          key={`${qty}-${duration}`}
          to={s.name}
          itemId={s.id}
          kinds={['Devis', 'Renseignements']}
          defaults={{
            fields: [
              {
                name: 'quantite',
                label: 'Quantité',
                value: unit ? `${qty} ${plural(unit, qty)}${s.tariff.duration ? `, ${duration} ${plural(s.tariff.duration, duration)}` : ''}` : '',
                required: true,
              },
              { name: 'date', label: 'À partir du', type: 'date' },
            ],
            message: `Bonjour, je souhaite un devis pour ${s.category.toLowerCase()}. Pouvez-vous me confirmer vos disponibilités ?`,
          }}
          onSend={(data) => onSend({ item: s.category, to: s.name, ...data })}
        />
      ) : (
        <SignupToContact to={s.name} />
      )}
    </article>
  )
}

export function RequestsList({ requests }) {
  return (
    <div className="detail detail-plain">
      <h2 className="detail-title">Mes demandes</h2>
      {requests.length === 0 ? (
        <p className="detail-desc">
          Aucune demande pour l’instant. Ouvrez un produit ou un prestataire pour envoyer votre première demande.
        </p>
      ) : (
        <>
          <div className="ai-summary">
            <AiTag>Résumé IA</AiTag>
            <p>
              {requests.length} demande{requests.length > 1 ? 's' : ''} envoyée{requests.length > 1 ? 's' : ''},{' '}
              {requests.length} réponse{requests.length > 1 ? 's' : ''} automatique{requests.length > 1 ? 's' : ''} reçue
              {requests.length > 1 ? 's' : ''}. Les vendeurs confirment leurs prix sous 24 h.
            </p>
          </div>
          <ol className="requests">
            {requests.map((r) => (
              <li key={r.id}>
                <p className="requests-top">
                  <strong>{r.kind}</strong> · {r.item}
                  <span className="requests-status">Réponse reçue</span>
                </p>
                <p>À {r.to}</p>
                {r.quantite && <p className="requests-meta">Quantité : {r.quantite}</p>}
                <p className="requests-meta">{r.at}</p>
                <AutoReply from={r.to} text={vendorAutoReply(r)} />
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  )
}
