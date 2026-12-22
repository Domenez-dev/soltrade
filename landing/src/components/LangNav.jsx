import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// The Arabic and English versions do not exist yet: their links open the "coming soon" page.
const LANGS = [
  ['fr', 'FR', 'Français', '/'],
  ['ar', 'AR', 'العربية', '/ar'],
  ['en', 'EN', 'English', '/en'],
]
const CURRENT = 'fr'

// One button showing the current language; the others open in a small menu.
export function LangNav({ className = '' }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      ref.current.querySelector('button').focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav
      ref={ref}
      aria-label="Langue"
      className={`lang-nav ${className}`}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        type="button"
        className="lang-toggle"
        aria-expanded={open}
        aria-label="Langue : français. Changer de langue"
        onClick={() => setOpen((v) => !v)}
      >
        {LANGS.find(([code]) => code === CURRENT)[1]}
        <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="lang-menu">
          {LANGS.map(([code, short, name, to]) => (
            <li key={code}>
              <Link to={to} hrefLang={code} aria-current={code === CURRENT ? 'true' : undefined} onClick={() => setOpen(false)}>
                <span lang={code}>{name}</span>
                <span aria-hidden="true">{short}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
