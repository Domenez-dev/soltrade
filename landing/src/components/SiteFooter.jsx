import { Link } from 'react-router-dom'
import { Logo } from './Brand.jsx'
import { SIGNUP_URL, CONTACT_URL, signupFor } from '../content/links.js'

const columns = [
  {
    title: 'La plateforme',
    links: [
      ['Marché des produits', '/demo/client'],
      ['Annuaire des prestataires', '/demo/client?onglet=prestataires'],
      ['Actualité agricole', '/demo/client/actualites'],
      ['Forum', '/demo/client/forum'],
      ['Espace ressources', '/ressources'],
    ],
  },
  {
    title: 'Pour vous',
    links: [
      ['Producteurs', signupFor('producteur')],
      ['Exportateurs', signupFor('exportateur')],
      ['Prestataires', signupFor('prestataire')],
      ['Importateurs (bientôt)', '/demo/importateur'],
    ],
  },
  {
    title: 'SolTrade',
    links: [
      ['À propos', '/a-propos'],
      ['Questions fréquentes', '/#faq'],
      ['Contact', CONTACT_URL],
      ['Essayer la démo', '/connexion'],
    ],
  },
]

export function SiteFooter({ compact = false }) {
  return (
    <footer className={`site-footer ${compact ? 'is-compact' : ''}`}>
      <div className="footer-stripe" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-pitch">
            La plateforme qui relie producteurs, exportateurs et prestataires de l’export agricole, avec un assistant
            IA à chaque étape.
          </p>
          {!compact && (
            <Link className="btn btn-primary btn-small" to={SIGNUP_URL}>
              Créer mon profil
            </Link>
          )}
        </div>

        {columns.map((col) => (
          <nav key={col.title} className="footer-col" aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="footer-col footer-contact">
          <h2>Nous joindre</h2>
          <p className="placeholder-inline">[PLACEHOLDER: e-mail, téléphone, adresse]</p>
          <nav aria-label="Langue" className="footer-lang">
            <a href="/" aria-current="true">
              FR
            </a>
            <a href="/ar" lang="ar">
              العربية
            </a>
            <a href="/en" lang="en">
              EN
            </a>
          </nav>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 SolTrade · Export &amp; Logistics Platform</p>
        <nav aria-label="Informations légales">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <Link to="/cgu">Conditions d’utilisation</Link>
        </nav>
      </div>
    </footer>
  )
}
