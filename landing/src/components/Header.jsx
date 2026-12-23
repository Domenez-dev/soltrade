import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from './Brand.jsx'
import { LangNav } from './LangNav.jsx'
import { LOGIN_URL } from '../content/links.js'

// [label, id of the landing section]. The logo leads back to the top.
const SECTIONS = [
  ['Actualités', 'actualites'],
  ['Recherche IA', 'recherche'],
  ['Vitrine', 'vitrine'],
  ['Étapes', 'comment-ca-marche'],
]
const PAGES = [
  ['Forum', '/forum'],
  ['À propos', '/a-propos'],
]

function HeaderActions() {
  return (
    <>
      <LangNav />
      {/* One entry point: the login page also leads to sign-up. */}
      <Link className="btn btn-primary btn-small" to={LOGIN_URL}>
        Connexion
      </Link>
    </>
  )
}

// The landing section being read, or null on other pages.
function useCurrentSection(enabled) {
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const check = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      const passed = SECTIONS.filter(([, id]) => document.getElementById(id)?.getBoundingClientRect().top <= line)
      setCurrent(passed.at(-1)?.[1] ?? null)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [enabled])
  return enabled ? current : null
}

/** Landing and "À propos". */
export function Header() {
  const { pathname } = useLocation()
  const current = useCurrentSection(pathname === '/')
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo href="/#accueil" />
        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Navigation principale">
          <ul>
            {SECTIONS.map(([label, id]) => (
              <li key={id}>
                <Link to={`/#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            {PAGES.map(([label, to], i) => (
              <li key={to} className={i === 0 ? 'site-nav-pages' : undefined}>
                <Link to={to} aria-current={pathname === to ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <HeaderActions />
          <button
            ref={toggle}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

// [label, short label for phones, path]
const PORTAL = [
  ['Page d’accueil', 'Accueil', '/'],
  ['Marketplace', 'Marketplace', '/marche'],
  ['Actualités', 'Actualités', '/actualites'],
  ['Forum', 'Forum', '/forum'],
]

/** Marketplace, Actualités and Forum: links to the other parts of the site. */
export function PortalHeader() {
  const { pathname } = useLocation()
  return (
    <header className="site-header portal-header">
      <div className="container header-inner">
        <Logo />
        <nav className="portal-nav" aria-label="Navigation principale">
          {PORTAL.map(([label, short, to]) => {
            const active = to !== '/' && pathname.startsWith(to)
            return (
              <Link key={to} to={to} aria-current={active ? 'page' : undefined}>
                <span className="portal-long">{label}</span>
                <span className="portal-short">{short}</span>
              </Link>
            )
          })}
        </nav>
        <div className="header-actions">
          <HeaderActions />
        </div>
      </div>
    </header>
  )
}
