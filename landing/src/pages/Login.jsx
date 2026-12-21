import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Brand.jsx'
import { images, src } from '../content/images.js'
import { SIGNUP_URL } from '../content/links.js'

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState(false)

  // No account backend yet: the form explains that and points to the demo
  // instead of pretending to sign anyone in. Nothing typed here is stored or sent.
  function handleSubmit(e) {
    e.preventDefault()
    setNotice(true)
  }

  return (
    <div className="auth">
      <aside className="auth-side" style={{ '--auth-bg': `url("${src(images.hero.id, 1200, 1500)}")` }}>
        <Logo />
        <div className="auth-side-copy">
          <p className="auth-side-title">Vos annonces, vos demandes et vos contacts vous attendent.</p>
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-panel">
          <h1 className="auth-title">Se connecter</h1>
          <p className="auth-sub">
            Pas encore de compte ? <Link to={SIGNUP_URL}>Créer mon profil</Link>
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate={false}>
            <label className="field">
              <span>Adresse e-mail</span>
              <input type="email" name="email" autoComplete="email" required placeholder="vous@entreprise.com" />
            </label>
            <label className="field">
              <span className="field-row">
                Mot de passe
                <Link to="/mot-de-passe-oublie" className="field-link">
                  Mot de passe oublié ?
                </Link>
              </span>
              <span className="field-password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="field-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'Masquer' : 'Afficher'}
                </button>
              </span>
            </label>
            <label className="check">
              <input type="checkbox" name="remember" /> Rester connecté sur cet appareil
            </label>
            <button type="submit" className="btn btn-primary auth-submit">
              Se connecter
            </button>
            {notice && (
              <p className="auth-notice" role="status">
                La connexion aux comptes arrive bientôt. En attendant, découvrez la plateforme avec l’accès démo
                ci-dessous.
              </p>
            )}
          </form>

          <div className="demo-access">
            <h2 className="demo-title">Essayer sans compte</h2>
            <button type="button" className="demo-option" onClick={() => navigate('/demo/client')}>
              <span className="demo-option-text">
                <strong>Espace client</strong>
                <span>Parcourez les produits et les prestataires comme un acheteur : recherche, filtres, demandes de devis.</span>
              </span>
              <span className="demo-option-arrow" aria-hidden="true">
                →
              </span>
            </button>
            <button type="button" className="demo-option" disabled aria-describedby="importer-soon">
              <span className="demo-option-text">
                <strong>Espace importateur</strong>
                <span id="importer-soon">Bientôt disponible.</span>
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
