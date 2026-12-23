import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AiMark } from '../ai/Assistant.jsx'
import { marketUrl } from '../lib/catalog.js'
import { interpretRequest } from '../services/ai.ts'

const EXAMPLES = [
  'J’ai besoin de tomates',
  'Une chambre froide à Biskra',
  'Des dattes bio pour l’export',
  'Un transitaire à Alger',
]

// Types and erases the examples in the placeholder while the field is empty.
function useTypedExample(paused) {
  const [text, setText] = useState(EXAMPLES[0])
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let example = 0
    let length = EXAMPLES[0].length
    let erasing = true
    let timer
    const tick = () => {
      length += erasing ? -1 : 1
      setText(EXAMPLES[example].slice(0, length))
      let delay = erasing ? 24 : 58
      if (erasing && length === 0) {
        erasing = false
        example = (example + 1) % EXAMPLES.length
        delay = 320
      } else if (!erasing && length === EXAMPLES[example].length) {
        erasing = true
        delay = 2400
      }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 2400)
    return () => clearTimeout(timer)
  }, [paused])
  return paused ? EXAMPLES[0] : text
}

export function AiSearch({ ref }) {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [focused, setFocused] = useState(false)
  const [status, setStatus] = useState('idle') // idle | pending | error
  const placeholder = useTypedExample(focused || text !== '')
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  async function search(value) {
    const request = value.trim()
    if (!request || status === 'pending') return
    setStatus('pending')
    try {
      const intent = await interpretRequest(request)
      // The visitor may have left the page while the AI was answering.
      if (mounted.current) navigate(marketUrl(intent))
    } catch {
      if (mounted.current) setStatus('error')
    }
  }

  // The light behind the bar follows the pointer.
  function onPointerMove(e) {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }

  const pending = status === 'pending'
  return (
    <section id="recherche" ref={ref} className="ai-search" aria-labelledby="ai-search-title" onPointerMove={onPointerMove}>
      <div className="ai-search-sky" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="container ai-search-inner">
        <h2 id="ai-search-title" className="display ai-search-title" data-reveal>
          Dites-nous ce que <em>vous cherchez.</em>
        </h2>
        <p id="ai-search-hint" className="ai-search-lead" data-reveal>
          Écrivez comme vous parlez. L’IA de SolTrade vous oriente vers les produits ou les prestataires qui correspondent.
        </p>

        <form
          className={`ai-search-form ${pending ? 'is-pending' : ''}`}
          role="search"
          aria-busy={pending}
          data-reveal
          onSubmit={(e) => {
            e.preventDefault()
            search(text)
          }}
        >
          <div className="ai-search-bar">
            <AiMark size={30} />
            <label htmlFor="ai-q" className="sr-only">
              Votre recherche
            </label>
            <input
              id="ai-q"
              type="text"
              enterKeyHint="search"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={placeholder}
              aria-describedby="ai-search-hint"
              autoComplete="off"
              maxLength={300}
            />
            <button type="submit" className="btn btn-primary" disabled={pending} aria-label="Rechercher">
              <span className="ai-search-btn-label">{pending ? 'Recherche…' : 'Rechercher'}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>

        <ul className="ai-search-examples" aria-label="Exemples de recherche" data-reveal>
          {EXAMPLES.map((example) => (
            <li key={example}>
              <button
                type="button"
                disabled={pending}
                onClick={() => {
                  setText(example)
                  search(example)
                }}
              >
                {example}
              </button>
            </li>
          ))}
        </ul>
        <p className="ai-search-status" role="status">
          {status === 'error' && 'La recherche n’a pas abouti. Réessayez dans un instant.'}
        </p>
      </div>
    </section>
  )
}
