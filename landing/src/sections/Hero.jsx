import { Logo, Postmark } from '../components/Brand.jsx'
import { LangNav } from '../components/LangNav.jsx'
import { images, src } from '../content/images.js'
import { Link } from 'react-router-dom'
import { SIGNUP_URL, LOGIN_URL } from '../content/links.js'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <div className="header-actions">
          <Link className="link-quiet" to={LOGIN_URL}>
            Se connecter
          </Link>
          <a className="btn btn-primary btn-small" href={SIGNUP_URL}>
            <span className="cta-long">Créer mon profil</span>
            <span className="cta-short">S’inscrire</span>
          </a>
          <LangNav />
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Full-bleed background photo, darkened by .hero::before so the text stays readable. */}
      <img
        className="hero-bg"
        src={src(images.hero.id, 1920)}
        srcSet={[768, 1280, 1920, 2560].map((w) => `${src(images.hero.id, w)} ${w}w`).join(', ')}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="container hero-top">
        <div className="hero-copy">
          <h1 id="hero-title" className="display">
            Du champ au conteneur, <em>chaque lot trouve sa route.</em>
          </h1>
          <p className="hero-lead">
            Vous produisez, vous exportez, ou vous louez le froid et le camion qui font le lien.
            Sur SolTrade, vous publiez ce que vous avez, vous trouvez ce qu’il vous manque, et vous
            contactez directement la bonne entreprise, avant que la récolte n’attende. Un assistant IA répond à vos
            questions à toute heure et vous signale les bons partenaires.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={SIGNUP_URL}>
              Créer mon profil <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="link-cue" href="#comment-ca-marche">
              Voir comment ça marche <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-note">Producteur, exportateur ou prestataire : vous choisissez votre profil à l’inscription.</p>
        </div>

        <div className="hero-stamp-wrap" aria-hidden="true">
          <div className="stamp-tilt">
            <div className="stamp">
              <div className="stamp-inner">
              <img
                src={src(images.stamp.id, 520, 600)}
                width="260"
                height="300"
                alt=""
                decoding="async"
              />
                <span className="stamp-caption">SOLTRADE</span>
              </div>
            </div>
          </div>
          <Postmark className="hero-postmark" />
        </div>
      </div>

    </section>
  )
}
