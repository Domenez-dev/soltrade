import { Link } from 'react-router-dom'
import { Logo } from './Brand.jsx'
import { LangNav } from './LangNav.jsx'
import { SIGNUP_URL, CONTACT_EMAIL, CONTACT_URL, WHATSAPP_NUMBER, WHATSAPP_URL, signupFor } from '../content/links.js'

const columns = [
  {
    title: 'La plateforme',
    links: [
      ['Marché des produits', '/marche'],
      ['Annuaire des prestataires', '/marche?onglet=prestataires'],
      ['Actualité agricole', '/marche/actualites'],
      ['Forum', '/marche/forum'],
      ['Espace ressources', '/ressources'],
    ],
  },
  {
    title: 'Pour vous',
    links: [
      ['Producteurs', signupFor('producteur')],
      ['Exportateurs', signupFor('exportateur')],
      ['Prestataires', signupFor('prestataire')],
      ['Importateurs (bientôt)', '/importateurs'],
    ],
  },
  {
    title: 'SolTrade',
    links: [
      ['À propos', '/a-propos'],
      ['Questions fréquentes', '/#faq'],
      ['Contact', CONTACT_URL],
      ['Se connecter', '/connexion'],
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
          <ul>
            <li>
              <a href={CONTACT_URL}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp : <span className="nowrap">{WHATSAPP_NUMBER}</span>
              </a>
            </li>
          </ul>
          {/* The landing page has the languages in its header. */}
          {compact && <LangNav className="footer-lang" />}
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
