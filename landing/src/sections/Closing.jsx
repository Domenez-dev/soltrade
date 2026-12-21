import { useRef, useState } from 'react'
import { images, src } from '../content/images.js'
import { SIGNUP_URL, CONTACT_URL } from '../content/links.js'

// Example testimonials for the demo. Replace them with real, consented quotes
// (name, company, city, photo) before going live.
const testimonials = [
  {
    name: 'Bouzara Zakaria',
    role: 'Producteur de dattes',
    place: 'Tolga, Biskra',
    quote:
      'J’ai publié mes Deglet Nour un lundi. Le jeudi, deux exportateurs m’avaient écrit directement, avec des quantités précises. Avant, il me fallait des semaines et trois intermédiaires pour en arriver là.',
  },
  {
    name: 'Ferhat Abderrahman',
    role: 'Exportateur de fruits et légumes',
    place: 'Alger',
    quote:
      'Je publie mes besoins d’approvisionnement et ce sont les producteurs qui viennent à moi. J’ai trouvé un nouveau fournisseur d’agrumes en une semaine.',
  },
  {
    name: 'Berkani Abdelkader',
    role: 'Chambre froide et transport',
    place: 'Biskra',
    quote:
      'Les demandes de devis arrivent avec la quantité, la durée et la température. L’assistant répond aux questions de prix le soir, je confirme le matin.',
  },
]

function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
}

export function Proof() {
  return (
    <section className="section proof" aria-labelledby="proof-title">
      <div className="container">
        <h2 id="proof-title" className="section-title" data-reveal>
          Ils sont déjà sur la route.
        </h2>
        <div className="proof-grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`testimonial testimonial-${i + 1}`} data-reveal>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <span className="testimonial-avatar" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span className="testimonial-meta">
                    {t.role} · {t.place}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="placeholder placeholder-logos" data-reveal>
          [PLACEHOLDER: logos des partenaires, chambres de commerce ou associations professionnelles, uniquement avec
          leur autorisation]
        </div>
      </div>
    </section>
  )
}

const faq = [
  {
    q: 'Qui peut s’inscrire ?',
    a: 'Les producteurs agricoles, les exportateurs, et les prestataires dont le métier sert l’export : stockage, froid, transport, transit, emballage, certification.',
  },
  {
    q: 'Combien coûte SolTrade ?',
    a: '[PLACEHOLDER: offre gratuite / abonnement / commission, à confirmer avant mise en ligne]',
  },
  {
    q: 'SolTrade achète-t-il ou revend-il des produits ?',
    a: 'Non. SolTrade vous met en relation avec le bon partenaire. Le prix, les quantités et les conditions se négocient directement entre vous.',
  },
  {
    q: 'Dans quelles langues fonctionne la plateforme ?',
    a: 'En français, en arabe et en anglais. L’assistant peut traduire vos annonces et vos messages d’une langue à l’autre.',
  },
  {
    q: 'Que fait l’IA de SolTrade ?',
    a: 'Elle répond à vos questions à toute heure, résume les annonces, les discussions du forum et l’actualité, répond automatiquement aux demandes de prix pour les vendeurs qui l’activent, et vous recommande des lots, des prestataires et des partenaires selon votre activité.',
  },
  {
    q: 'Comment fonctionne la réponse automatique sur les prix ?',
    a: 'Le prestataire publie ses tarifs sur sa fiche. Quand vous posez une question de prix, l’assistant vous répond à partir de ces tarifs, puis transmet votre demande au prestataire pour un devis précis.',
  },
  {
    q: 'Je n’ai jamais exporté. Par où commencer ?',
    a: 'Par l’espace ressources : procédures, documents, normes et guides pratiques. Puis par votre profil, pour que les exportateurs vous trouvent.',
  },
]

const FAQ_MS = 420
const FAQ_EASE = 'cubic-bezier(0.65, 0, 0.35, 1)'

// <details> that opens and closes with a height animation instead of snapping.
function FaqItem({ item }) {
  const ref = useRef(null)
  const anim = useRef(null)
  const [open, setOpen] = useState(false)

  function toggle(e) {
    e.preventDefault()
    const el = ref.current
    const summary = el.querySelector('summary')
    const opening = !open
    setOpen(opening)

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.open = opening
      return
    }

    const from = el.getBoundingClientRect().height
    anim.current?.cancel()
    if (opening) el.open = true
    const border = el.offsetHeight - el.clientHeight
    const to = (opening ? el.scrollHeight : summary.offsetHeight) + border
    el.style.overflow = 'hidden'
    anim.current = el.animate({ height: [`${from}px`, `${to}px`] }, { duration: FAQ_MS, easing: FAQ_EASE })
    el.querySelector('.faq-answer').animate(
      { opacity: opening ? [0, 1] : [1, 0], transform: opening ? ['translateY(-6px)', 'none'] : ['none', 'translateY(-6px)'] },
      { duration: FAQ_MS, easing: FAQ_EASE, fill: 'both' },
    )
    anim.current.onfinish = () => {
      if (!opening) el.open = false
      el.style.overflow = ''
      anim.current = null
    }
  }

  return (
    <details ref={ref} className={open ? 'is-open' : undefined}>
      <summary onClick={toggle}>{item.q}</summary>
      <div className="faq-answer">
        <p className={item.a.startsWith('[PLACEHOLDER') ? 'placeholder-inline' : undefined}>{item.a}</p>
      </div>
    </details>
  )
}

export function Faq() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <h2 id="faq-title" className="section-title" data-reveal>
          Les questions qu’on nous pose.
        </h2>
        <div className="faq-list" data-reveal>
          {faq.map((item) => (
            <FaqItem key={item.q} item={item} />
          ))}
          <p className="faq-more">
            Une autre question ? <a href={CONTACT_URL}>Écrivez-nous</a>.
          </p>
        </div>
      </div>
    </section>
  )
}

const profiles = [
  ['producteur', 'Je produis'],
  ['exportateur', 'J’exporte'],
  ['prestataire', 'Je fournis un service'],
]

export function Closing() {
  const [profil, setProfil] = useState('producteur')
  return (
    <section
      className="closing"
      aria-labelledby="closing-title"
      style={{ '--closing-bg': `url("${src(images.closing.id, 1600, 900)}")` }}
    >
      <div className="container closing-inner">
        <h2 id="closing-title" className="display closing-title" data-reveal>
          Mettez votre activité sur la route.
        </h2>
        <form className="closing-form" action={SIGNUP_URL} method="get" data-reveal>
          <fieldset>
            <legend>Vous êtes…</legend>
            <div className="choice-row">
              {profiles.map(([value, label]) => (
                <label key={value} className="choice">
                  <input
                    type="radio"
                    name="profil"
                    value={value}
                    checked={profil === value}
                    onChange={() => setProfil(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="btn btn-primary btn-large">
            Créer mon profil <span className="btn-arrow" aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </section>
  )
}
