import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Picture } from '../components/Picture.jsx'
import { images } from '../content/images.js'
import { signupFor } from '../content/links.js'

const roles = [
  {
    key: 'producteur',
    tab: 'Producteur',
    who: 'Vous produisez',
    title: 'Vendez votre récolte avant qu’elle n’attende.',
    points: [
      'Publiez vos produits (variété, quantité, calibre, période de disponibilité) et gérez vos annonces depuis votre profil.',
      'Les exportateurs qui cherchent ce que vous cultivez vous trouvent dans le catalogue et vous écrivent directement.',
      'Consultez les besoins d’approvisionnement publiés par les exportateurs, et répondez à ceux qui vous correspondent.',
    ],
    cta: 'Créer mon profil producteur',
    image: images.producer,
    ratio: 4 / 5,
  },
  {
    key: 'exportateur',
    tab: 'Exportateur',
    who: 'Vous exportez',
    title: 'Trouvez le bon lot, chez le bon producteur.',
    points: [
      'Parcourez le catalogue et recherchez les producteurs par produit.',
      'Publiez un besoin d’approvisionnement : ce sont les producteurs qui viennent à vous.',
      'Retrouvez vos demandes et vos contacts au même endroit, et échangez avec d’autres exportateurs en discussion de groupe.',
    ],
    cta: 'Créer mon profil exportateur',
    image: images.exporter,
    ratio: 4 / 5,
  },
  {
    key: 'prestataire',
    tab: 'Accompagnez l’export',
    who: 'Vous accompagnez l’export',
    title: 'Soyez trouvé au moment où la marchandise doit partir.',
    points: [
      'Présentez votre entreprise, vos services et vos coordonnées dans un annuaire classé par métier.',
      'Recevez des demandes de renseignements et de devis de producteurs et d’exportateurs.',
      'Publiez vos tarifs : l’assistant répond aux premières questions de prix à votre place.',
    ],
    cta: 'Créer mon profil prestataire',
    image: images.provider,
    ratio: 4 / 5,
  },
]

const SLIDE_MS = 760
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)' // ease-in-out

function reducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function Audience() {
  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState(null)
  const media = useRef([])
  const texts = useRef([])
  const busy = useRef(false)

  function go(to) {
    if (busy.current || to === active || to < 0 || to >= roles.length) return
    const from = active

    if (reducedMotion()) {
      setActive(to)
      return
    }

    // Every slide is laid out in the same grid cell, so both images can be measured now.
    const imgOut = media.current[from].querySelector('img')
    const imgIn = media.current[to].querySelector('img')
    const a = imgOut.getBoundingClientRect()
    const b = imgIn.getBoundingClientRect()
    let dx = a.left + a.width / 2 - (b.left + b.width / 2)
    const dy = a.top + a.height / 2 - (b.top + b.height / 2)
    const scale = a.height / b.height
    // Stacked (mobile) layout: the image keeps its column, so give it a short slide in the right direction.
    if (Math.abs(dx) < 4) dx = (to > from ? 1 : -1) * Math.min(80, b.width * 0.18)

    busy.current = true
    flushSync(() => {
      setLeaving(from)
      setActive(to)
    })

    const opts = { duration: SLIDE_MS, easing: EASE, fill: 'both' }
    const outImg = imgOut.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${-dx}px, ${-dy}px) scale(${1 / scale})`, opacity: 0 },
      ],
      opts,
    )
    imgIn.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      ],
      opts,
    )
    texts.current[from].animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: SLIDE_MS * 0.4,
      easing: EASE,
      fill: 'both',
    })
    texts.current[to].animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: SLIDE_MS * 0.55, delay: SLIDE_MS * 0.45, easing: EASE, fill: 'both' },
    )

    outImg.finished.finally(() => {
      // Hide the old slide before dropping its animation, or it flashes back at full opacity for a frame.
      flushSync(() => setLeaving(null))
      ;[imgOut, imgIn, texts.current[from], texts.current[to]].forEach((el) =>
        el.getAnimations().forEach((an) => an.cancel()),
      )
      busy.current = false
    })
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') go(active + 1)
    if (e.key === 'ArrowLeft') go(active - 1)
  }

  return (
    <section className="section audience" aria-labelledby="audience-title">
      <div className="container">
        <h2 id="audience-title" className="section-title" data-reveal>
          Trois métiers, une même récolte à faire voyager.
        </h2>

        <div
          className="roles-carousel"
          role="region"
          aria-roledescription="carrousel"
          aria-label="Les trois métiers"
          onKeyDown={onKeyDown}
          data-reveal
        >
          <div className="roles-tabs" aria-label="Choisir un métier">
            {roles.map((role, i) => (
              <button
                key={role.key}
                type="button"
                className={`roles-tab role-${i + 1}${i === active ? ' is-active' : ''}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => go(i)}
              >
                {role.tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="roles-nav roles-prev"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            aria-label="Métier précédent"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <ol className="roles" aria-live="polite">
            {roles.map((role, i) => (
              <li
                key={role.key}
                className={`role role-${i + 1}${i === active ? ' is-active' : ''}${i === leaving ? ' is-leaving' : ''}`}
                aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${roles.length} : ${role.who}`}
                aria-hidden={i !== active}
                inert={i !== active}
              >
                <div className="role-text" ref={(el) => (texts.current[i] = el)}>
                  <p className="role-who">{role.who}</p>
                  <h3 className="role-title">{role.title}</h3>
                  <ul className="role-points">
                    {role.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <a className="link-arrow" href={signupFor(role.key)}>
                    {role.cta} <span aria-hidden="true">→</span>
                  </a>
                </div>
                <div className="role-media" ref={(el) => (media.current[i] = el)}>
                  <Picture
                    image={role.image}
                    ratio={role.ratio}
                    widths={[480, 720, 960]}
                    sizes="(min-width: 960px) 420px, 92vw"
                    eager
                  />
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="roles-nav roles-next"
            onClick={() => go(active + 1)}
            disabled={active === roles.length - 1}
            aria-label="Métier suivant"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export function FitCheck() {
  return (
    <section className="section fit" aria-labelledby="fit-title">
      <div className="container fit-inner" data-reveal>
        <h2 id="fit-title" className="section-title fit-title">
          Avant de vous inscrire, vérifiez que c’est pour vous.
        </h2>
        <div className="fit-cols">
          <div className="fit-col fit-yes">
            <h3>C’est pour vous si…</h3>
            <ul>
              <li>vous produisez, exportez, ou rendez un service à l’export de produits agricoles et agroalimentaires ;</li>
              <li>vous vendez ou achetez entre professionnels ;</li>
              <li>vous voulez parler directement à votre futur partenaire, sans personne au milieu.</li>
            </ul>
          </div>
          <div className="fit-col fit-no">
            <h3>Ce n’est pas pour vous si…</h3>
            <ul>
              <li>vous vendez au détail, à des particuliers ;</li>
              <li>
                vous cherchez quelqu’un qui achète et revend votre marchandise à votre place : SolTrade vous met en
                relation, la négociation reste entre vous ;
              </li>
              <li>votre activité ne touche pas la filière agricole.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
