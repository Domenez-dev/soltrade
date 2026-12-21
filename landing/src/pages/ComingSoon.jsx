import { Link } from 'react-router-dom'
import { Logo } from '../components/Brand.jsx'

// Placeholder for routes the app does not have yet (sign-up, contact, legal…).
export default function ComingSoon() {
  return (
    <div className="soon">
      <Logo />
      <h1 className="soon-title">Cette page arrive bientôt.</h1>
      <p>En attendant, vous pouvez parcourir la plateforme avec l’accès démo.</p>
      <div className="soon-actions">
        <Link className="btn btn-primary" to="/demo/client">
          Ouvrir l’espace client démo
        </Link>
        <Link className="link-cue" to="/">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  )
}
