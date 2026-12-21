import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { reply, MARKET_SUGGESTIONS, LANDING_SUGGESTIONS } from './engine.js'

export function AiMark({ size = 18 }) {
  // Speech bubble with a small "spark": the assistant's mark across the product.
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="ai-mark">
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z"
        fill="currentColor"
        opacity="0.25"
      />
      <path d="M12 6.2l1.1 2.6 2.6 1.1-2.6 1.1L12 13.6l-1.1-2.6-2.6-1.1 2.6-1.1z" fill="currentColor" />
    </svg>
  )
}

export function AiTag({ children = 'IA' }) {
  return (
    <span className="ai-tag">
      <AiMark size={14} />
      {children}
    </span>
  )
}

const INTRO = {
  market:
    'Bonjour ! Je peux chercher un lot ou un prestataire, estimer un prix à partir des tarifs publiés, résumer une discussion ou l’actualité, et répondre à vos questions sur la plateforme.',
  landing:
    'Bonjour ! Je suis l’assistant SolTrade. Posez-moi une question sur la plateforme, l’export ou les prestataires.',
}

/**
 * Floating support assistant. `open`/`onOpenChange` are optional, so another
 * button (e.g. in the marketplace nav) can open it.
 */
export function Assistant({ context = 'market', onOpenItem, open: openProp, onOpenChange, launcherVisible }) {
  const [openState, setOpenState] = useState(false)
  const open = openProp ?? openState
  const setOpen = (v) => (onOpenChange ? onOpenChange(v) : setOpenState(v))
  const [messages, setMessages] = useState([
    { from: 'ai', text: INTRO[context], suggestions: context === 'market' ? MARKET_SUGGESTIONS : LANDING_SUGGESTIONS },
  ])
  // `launcherVisible` left out: the launcher is always there. Given: it waits off screen and pops in.
  const reveal = launcherVisible === undefined ? '' : launcherVisible ? 'is-revealed' : 'is-waiting'
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, typing])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function ask(text) {
    const q = text.trim()
    if (!q || typing) return
    setMessages((m) => [...m, { from: 'me', text: q }])
    setDraft('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'ai', ...reply(q, context) }])
      setTyping(false)
    }, 450)
  }

  return (
    <>
      <button
        type="button"
        className={`ai-launcher ${reveal} ${open ? 'is-hidden' : ''}`}
        tabIndex={launcherVisible === false ? -1 : undefined}
        aria-hidden={launcherVisible === false ? true : undefined}
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="ai-panel"
      >
        <AiMark size={22} />
        <span>Assistant</span>
      </button>

      <section id="ai-panel" className={`ai-panel ${open ? 'is-open' : ''}`} aria-label="Assistant SolTrade" hidden={!open}>
        <header className="ai-head">
          <span className="ai-head-mark">
            <AiMark size={20} />
          </span>
          <div>
            <p className="ai-head-title">Assistant SolTrade</p>
            <p className="ai-head-sub">Répond à toute heure · version démo</p>
          </div>
          <button type="button" className="ai-close" onClick={() => setOpen(false)} aria-label="Fermer l’assistant">
            ×
          </button>
        </header>

        <div className="ai-messages" ref={listRef} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ai-msg-${m.from}`}>
              <p>{m.text}</p>
              {m.items && (
                <ul className="ai-items">
                  {m.items.map((it) => (
                    <li key={it.id}>
                      <button type="button" onClick={() => onOpenItem?.(it.kind, it.id)} disabled={!onOpenItem}>
                        <strong>{it.label}</strong>
                        <span>{it.meta}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {m.links && (
                <ul className="ai-links">
                  {m.links.map((l) => (
                    <li key={l.to + l.label}>
                      <Link to={l.to} onClick={() => context === 'landing' || setOpen(false)}>
                        {l.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {m.suggestions && i === messages.length - 1 && (
                <div className="ai-suggest">
                  {m.suggestions.map((s) => (
                    <button key={s} type="button" onClick={() => ask(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="ai-msg ai-msg-ai ai-typing" aria-label="L’assistant écrit">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <form
          className="ai-form"
          onSubmit={(e) => {
            e.preventDefault()
            ask(draft)
          }}
        >
          <label htmlFor="ai-input" className="sr-only">
            Votre question
          </label>
          <input
            id="ai-input"
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Posez votre question…"
            autoComplete="off"
          />
          <button type="submit" aria-label="Envoyer" disabled={!draft.trim()}>
            →
          </button>
        </form>
      </section>
    </>
  )
}
