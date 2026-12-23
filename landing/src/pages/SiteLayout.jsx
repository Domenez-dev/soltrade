import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header.jsx'

/** Landing and "À propos". The header stays in place while a page loads. */
export default function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Header />
      <Outlet />
    </>
  )
}
