import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

// The marketplace is only downloaded when someone opens it, so the landing page stays light.
const MarketLayout = lazy(() => import('./pages/market/MarketLayout.jsx'))
const MarketHome = lazy(() => import('./pages/market/MarketHome.jsx'))
const News = lazy(() => import('./pages/market/News.jsx'))
const ForumList = lazy(() => import('./pages/market/Forum.jsx').then((m) => ({ default: m.ForumList })))
const ForumThread = lazy(() => import('./pages/market/Forum.jsx').then((m) => ({ default: m.ForumThread })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/marche" element={<MarketLayout />}>
            <Route index element={<MarketHome />} />
            <Route path="actualites" element={<News />} />
            <Route path="forum" element={<ForumList />} />
            <Route path="forum/:id" element={<ForumThread />} />
          </Route>
          {/* Old address of the marketplace. */}
          <Route path="/demo/client/*" element={<Navigate to="/marche" replace />} />
          <Route path="*" element={<ComingSoon />} />
        </Routes>
      </Suspense>
    </>
  )
}
