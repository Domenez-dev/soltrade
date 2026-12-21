import { useEffect, useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Logo } from '../../components/Brand.jsx'
import { SiteFooter } from '../../components/SiteFooter.jsx'
import { Assistant, AiMark } from '../../ai/Assistant.jsx'
import { products, providers } from '../../demo/data.js'
import { threads as seedThreads } from '../../demo/forum.js'
import { Drawer, ProductDetail, ProviderDetail, RequestsList } from '../../demo/Detail.jsx'
import { MarketContext } from './context.js'

const FAV_KEY = 'soltrade-demo-favoris'

function useFavorites() {
  const [favs, setFavs] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'))
    } catch {
      return new Set()
    }
  })
  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favs]))
  }, [favs])
  const toggleFav = (id) =>
    setFavs((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  return [favs, toggleFav]
}

const ROOT = '/demo/client'

export default function MarketLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const onMarket = location.pathname === ROOT
  const providersTab = onMarket && params.get('onglet') === 'prestataires'

  const [favs, toggleFav] = useFavorites()
  const [favsOnly, setFavsOnly] = useState(false)
  const [requests, setRequests] = useState([])
  const [viewed, setViewed] = useState([])
  const [selected, setSelected] = useState(null)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [threads, setThreads] = useState(seedThreads)

  useEffect(() => {
    document.title = 'Espace client (démo) · SolTrade'
    // The app UI runs on a smaller type scale than the landing page (see .is-app in theme.css).
    document.documentElement.classList.add('is-app')
    return () => document.documentElement.classList.remove('is-app')
  }, [])

  const ctx = useMemo(
    () => ({
      favs,
      toggleFav,
      favsOnly,
      setFavsOnly,
      requests,
      viewed,
      threads,
      openItem(kind, id) {
        setSelected({ kind, id })
        if (kind === 'product' || kind === 'provider') setViewed((v) => [...v.filter((x) => x !== id), id])
      },
      sendRequest(req) {
        const at = new Date().toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })
        setRequests((prev) => [{ id: `${Date.now()}`, at, ...req }, ...prev])
      },
      addThread(thread) {
        setThreads((prev) => [thread, ...prev])
      },
      addReply(threadId, post) {
        setThreads((prev) =>
          prev.map((t) => (t.id === threadId ? { ...t, posts: [...t.posts, post], lastActivity: 'à l’instant' } : t)),
        )
      },
    }),
    // toggleFav is recreated each render but only closes over setFavs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [favs, favsOnly, requests, viewed, threads],
  )

  function onSearch(value) {
    if (onMarket) {
      const next = new URLSearchParams(params)
      if (value) next.set('q', value)
      else next.delete('q')
      setParams(next, { replace: true })
    } else {
      navigate(`${ROOT}?q=${encodeURIComponent(value)}`)
    }
  }

  const item =
    selected?.kind === 'product'
      ? products.find((p) => p.id === selected.id)
      : selected?.kind === 'provider'
        ? providers.find((s) => s.id === selected.id)
        : null

  const navItems = [
    ['Marché', ROOT, onMarket && !providersTab],
    ['Prestataires', `${ROOT}?onglet=prestataires`, providersTab],
    ['Actualités', `${ROOT}/actualites`, location.pathname.startsWith(`${ROOT}/actualites`)],
    ['Forum', `${ROOT}/forum`, location.pathname.startsWith(`${ROOT}/forum`)],
  ]

  return (
    <MarketContext.Provider value={ctx}>
      <div className="app">
        <header className="app-bar">
          <div className="app-wide app-bar-inner">
            <Logo href={ROOT} />
            <form className="app-search" role="search" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="app-q" className="sr-only">
                Rechercher
              </label>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                id="app-q"
                type="search"
                value={onMarket ? params.get('q') || '' : ''}
                onChange={(e) => onSearch(e.target.value)}
                placeholder={providersTab ? 'Service, ville, température…' : 'Produit, variété, région, producteur…'}
                autoComplete="off"
              />
            </form>
            <div className="app-actions">
              <button
                type="button"
                className={`app-action ${favsOnly ? 'is-on' : ''}`}
                onClick={() => {
                  setFavsOnly((v) => !v)
                  if (!onMarket) navigate(ROOT)
                }}
                aria-pressed={favsOnly}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"
                    fill={favsOnly ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
                <span className="app-action-label">Favoris</span>
                <span className="app-count">{favs.size}</span>
              </button>
              <button type="button" className="app-action" onClick={() => setSelected({ kind: 'requests' })}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M4 6h16v10H8l-4 3.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                <span className="app-action-label">Demandes</span>
                <span className="app-count">{requests.length}</span>
              </button>
              <span className="app-user">
                <span className="app-avatar" aria-hidden="true">
                  CD
                </span>
                <span className="app-user-name">Client démo</span>
              </span>
              <Link className="app-exit" to="/connexion">
                Quitter
              </Link>
            </div>
          </div>
          <nav className="app-nav" aria-label="Sections">
            <div className="app-wide app-nav-inner">
              {navItems.map(([label, to, active]) => (
                <Link key={label} to={to} className={`app-nav-link ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                  {label}
                </Link>
              ))}
              <button type="button" className="app-nav-ai" onClick={() => setAssistantOpen(true)}>
                <AiMark size={18} /> Assistant IA
              </button>
            </div>
          </nav>
        </header>

        <p className="demo-strip">
          <span className="app-wide">
            Espace client en démonstration : les entreprises, les volumes, les prix et les discussions sont fictifs.
          </span>
        </p>

        <Outlet />

        <SiteFooter compact />

        <Drawer
          open={!!selected}
          onClose={() => setSelected(null)}
          label={selected?.kind === 'requests' ? 'Mes demandes' : item?.name || 'Détail'}
        >
          {selected?.kind === 'product' && item && (
            <ProductDetail
              key={item.id}
              product={item}
              fav={favs.has(item.id)}
              onFav={() => toggleFav(item.id)}
              onSend={ctx.sendRequest}
              onOpenItem={ctx.openItem}
            />
          )}
          {selected?.kind === 'provider' && item && (
            <ProviderDetail
              key={item.id}
              provider={item}
              fav={favs.has(item.id)}
              onFav={() => toggleFav(item.id)}
              onSend={ctx.sendRequest}
            />
          )}
          {selected?.kind === 'requests' && <RequestsList requests={requests} />}
        </Drawer>

        <Assistant context="market" open={assistantOpen} onOpenChange={setAssistantOpen} onOpenItem={ctx.openItem} />
      </div>
    </MarketContext.Provider>
  )
}
