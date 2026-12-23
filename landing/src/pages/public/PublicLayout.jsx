import { Outlet } from 'react-router-dom'
import { Assistant } from '../../ai/Assistant.jsx'
import { PortalHeader } from '../../components/Header.jsx'
import { SiteFooter } from '../../components/SiteFooter.jsx'

/** Actualités and Forum: open to everyone, outside the client space. */
export default function PublicLayout() {
  return (
    <div className="app portal">
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <PortalHeader />
      <Outlet />
      <SiteFooter />
      <Assistant context="landing" />
    </div>
  )
}
