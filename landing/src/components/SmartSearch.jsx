import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AiMark } from '../ai/Assistant.jsx'
import { interpretRequest, marketUrl } from '../ai/search.js'

// Free-text request → the AI picks products or services and the keywords → marketplace.
export function SmartSearch() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle') // idle | pending | error
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  async function onSubmit(e) {
    e.preventDefault()
    const request = text.trim()
    if (!request || status === 'pending') return
    setStatus('pending')
    try {
      const search = await interpretRequest(request)
      // The visitor may have left the page while the AI was answering.
      if (mounted.current) navigate(marketUrl(search))
    } catch {
      if (mounted.current) setStatus('error')
    }
  }

  const pending = status === 'pending'
  return (
    <form className="smart-search" role="search" onSubmit={onSubmit} aria-busy={pending} data-reveal>
      <label htmlFor="smart-q">Dites-nous ce que vous cherchez</label>
      <div className="smart-search-bar">
        <AiMark size={26} />
        <input
          id="smart-q"
          type="text"
          enterKeyHint="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="J’ai besoin de tomates…"
          aria-describedby="smart-q-hint"
          autoComplete="off"
          maxLength={300}
        />
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? 'Recherche…' : 'Rechercher'}
        </button>
      </div>
      <p id="smart-q-hint" className="smart-search-hint" role="status">
        {status === 'error'
          ? 'La recherche n’a pas abouti. Réessayez dans un instant.'
          : 'Écrivez comme vous parlez, par exemple « Y a-t-il des chambres froides à Biskra ? ». L’IA vous oriente vers les produits ou les prestataires.'}
      </p>
    </form>
  )
}
