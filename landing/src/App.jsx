import { useEffect, useRef } from 'react'
import { Navigate, Routes, Route, useLocation, useParams } from 'react-router-dom'
import { screen } from './lib/screen.js'
import * as Skeletons from './components/Skeletons.jsx'
import SiteLayout from './pages/SiteLayout.jsx'
import MarketLayout from './pages/market/MarketLayout.jsx'
import PublicLayout from './pages/public/PublicLayout.jsx'

const Landing = screen(() => import('./pages/Landing.jsx'), Skeletons.LandingSkeleton)
const About = screen(() => import('./pages/About.jsx'), Skeletons.AboutSkeleton)
const Login = screen(() => import('./pages/Login.jsx'), Skeletons.LoginSkeleton)
const ComingSoon = screen(() => import('./pages/ComingSoon.jsx'), Skeletons.SoonSkeleton)
const MarketHome = screen(() => import('./pages/market/MarketHome.jsx'), Skeletons.MarketSkeleton)
const News = screen(() => import('./pages/public/News.jsx'), Skeletons.NewsSkeleton)
const Article = screen(() => import('./pages/public/Article.jsx'), Skeletons.ArticleSkeleton)
const ForumList = screen(() => import('./pages/public/Forum.jsx').then((m) => ({ default: m.ForumList })), Skeletons.ForumSkeleton)
const ForumThread = screen(() => import('./pages/public/Forum.jsx').then((m) => ({ default: m.ForumThread })), Skeletons.ThreadSkeleton)

// New page → top. Link with a #hash → that section, on this page or another one.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const lastPath = useRef(null)
  useEffect(() => {
    const newPage = lastPath.current !== pathname
    lastPath.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: newPage ? 'instant' : 'auto' })
    else if (newPage) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

function OldThreadUrl() {
  const { id } = useParams()
  return <Navigate to={`/forum/${id}`} replace />
}

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/a-propos" element={<About />} />
        </Route>
        <Route path="/connexion" element={<Login />} />
        <Route element={<PublicLayout />}>
          <Route path="/actualites" element={<News />} />
          <Route path="/actualites/:id" element={<Article />} />
          <Route path="/forum" element={<ForumList />} />
          <Route path="/forum/:id" element={<ForumThread />} />
        </Route>
        <Route path="/marche" element={<MarketLayout />}>
          <Route index element={<MarketHome />} />
        </Route>
        {/* News and forum used to live inside the client space. */}
        <Route path="/marche/actualites" element={<Navigate to="/actualites" replace />} />
        <Route path="/marche/forum" element={<Navigate to="/forum" replace />} />
        <Route path="/marche/forum/:id" element={<OldThreadUrl />} />
        <Route path="/demo/client/*" element={<Navigate to="/marche" replace />} />
        <Route path="*" element={<ComingSoon />} />
      </Routes>
      <ScrollManager />
    </>
  )
}
