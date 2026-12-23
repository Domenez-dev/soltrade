import { useEffect, useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Logo } from '../../components/Brand.jsx'
import { SiteFooter } from '../../components/SiteFooter.jsx'
import { Assistant, AiMark } from '../../ai/Assistant.jsx'
import { Drawer, ProductDetail, ProviderDetail, RequestsList } from '../../components/market/Detail.jsx'
import { draftVendorReply } from '../../services/ai.ts'
import {
  createPost,
  createRequest,
  createThread,
  getFavorites,
  getProducts,
  getProviders,
  getThreads,
  setFavorite,
} from '../../services/db.ts'
import { MarketContext } from './context.js'

const ROOT = '/marche'

export default function MarketLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const onMarket = location.pathname === ROOT
  const providersTab = onMarket && params.get('onglet') === 'prestataires'

  const [favs, setFavs] = useState(() => new Set(getFavorites()))
  const [favsOnly, setFavsOnly] = useState(false)
  const [requests, setRequests] = useState([])
  const [viewed, setViewed] = useState([])
  const [selected, setSelected] = useState(null)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [threads, setThreads] = useState(getThreads)

  useEffect(() => {
    document.title = 'Espace client · SolTrade'
    document.documentElement.classList.add('is-app')
    return () => document.documentElement.classList.remove('is-app')
  }, [])

  const ctx = useMemo(
    () => ({
      favs,
      toggleFav(id) {
        const on = !favs.has(id)
        setFavs((prev) => {
          const next = new Set(prev)
          if (on) next.add(id)
          else next.delete(id)
          return next
        })
        setFavorite(id, on)
      },
      favsOnly,
      setFavsOnly,
      requests,
      viewed,
      threads,
      openItem(kind, id) {
        setSelected({ kind, id })
        if (kind === 'product' || kind === 'provider') setViewed((v) => [...v.filter((x) => x !== id), id])
      },
      async sendRequest(input) {
        const request = await createRequest(input)
        setRequests((prev) => [request, ...prev])
        const auto_reply = await draftVendorReply(request)
        setRequests((prev) => prev.map((r) => (r.id === request.id ? { ...r, auto_reply } : r)))
        return auto_reply
      },
      async addThread(input) {
        const thread = await createThread(input)
        setThreads((prev) => [thread, ...prev])
      },
      async addReply(threadId, text) {
        const post = await createPost(threadId, text)
        setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, posts: [...t.posts, post] } : t)))
      },
    }),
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
      ? getProducts().find((p) => p.id === selected.id)
      : selected?.kind === 'provider'
        ? getProviders().find((s) => s.id === selected.id)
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
                  MC
                </span>
                <span className="app-user-name">Mon compte</span>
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
              onFav={() => ctx.toggleFav(item.id)}
              onSend={ctx.sendRequest}
              onOpenItem={ctx.openItem}
            />
          )}
          {selected?.kind === 'provider' && item && (
            <ProviderDetail
              key={item.id}
              provider={item}
              fav={favs.has(item.id)}
              onFav={() => ctx.toggleFav(item.id)}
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
