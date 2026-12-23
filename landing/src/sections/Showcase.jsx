import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Carousel } from '../components/Carousel.jsx'
import { Photo } from '../components/Photo.jsx'
import { Picture } from '../components/Picture.jsx'
import { services } from '../content/services.js'
import { src } from '../content/images.js'
import { fmt } from '../lib/catalog.js'
import { getProducts, getProviders } from '../services/db.ts'
import { Drawer, MiniList, ProviderDetail } from '../components/market/Detail.jsx'

// Shown first in the products carousel, which holds SHOWN lots in all.
const SHOWN = 8
const FEATURED = ['p-deglet-nour', 'p-tomate-ronde', 'p-orange-thomson', 'p-huile-olive']

const membersOf = (service) => getProviders().filter((p) => p.category === service.name)

function ServiceDetail({ service, onOpenItem }) {
  const members = membersOf(service)
  return (
    <article className="detail">
      <div className="detail-media">
        <Photo src={src(members[0].image, 960, 480)} width="960" height="480" alt="" />
      </div>
      <header className="detail-head">
        <p className="card-kicker">Prestataires de services</p>
        <h2 className="detail-title">{service.name}</h2>
        <p className="detail-sub">{service.text}</p>
      </header>
      <section className="service-includes">
        <h3 className="detail-h3">Ce que vous pouvez demander</h3>
        <ul>
          {service.includes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      <MiniList
        title="Prestataires"
        tag={null}
        items={members.map((item) => ({ item, kind: 'provider', reason: `${item.city} · ${item.summary}` }))}
        onOpenItem={onOpenItem}
      />
    </article>
  )
}

export function Showcase() {
  const products = getProducts()
  const featured = [
    ...FEATURED.map((id) => products.find((p) => p.id === id)),
    ...products.filter((p) => !FEATURED.includes(p.id)),
  ].slice(0, SHOWN)
  const [selected, setSelected] = useState(null)
  const openItem = (kind, id) => setSelected({ kind, id })

  const item =
    selected?.kind === 'service'
      ? services.find((s) => s.name === selected.id)
      : getProviders().find((p) => p.id === selected?.id)

  return (
    <section id="vitrine" className="section showcase" aria-label="Vitrine commerciale et prestataires de services">
      <div className="container showcase-stack">
        <div className="showcase-panel showcase-products" data-reveal>
          <div className="showcase-copy">
            <h2 className="section-title">Vitrine commerciale</h2>
            <p>Les produits prêts à partir, présentés par ceux qui les cultivent.</p>
            <Link className="link-cue" to="/marche">
              Voir tous les produits <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Carousel className="showcase-carousel" trackClass="showcase-row showcase-track" previous="Produits précédents" next="Produits suivants">
            {featured.map((p) => (
              <li key={p.id}>
                <Link className="showcase-item" to={`/marche?q=${encodeURIComponent(p.name)}`}>
                  <Picture eager image={{ id: p.image, alt: '' }} ratio={1} widths={[240, 360, 480]} sizes="(min-width: 1100px) 190px, 44vw" />
                  <strong>{p.name}</strong>
                  <span>
                    {p.region} · {fmt(p.quantity)} t
                  </span>
                </Link>
              </li>
            ))}
          </Carousel>
        </div>

        <div className="showcase-panel showcase-services" data-reveal>
          <div className="showcase-copy">
            <h2 className="section-title">Prestataires de services</h2>
            <p>Le froid, le camion, la douane, l’emballage : choisissez un service pour voir ce qu’il couvre et qui le propose.</p>
            <Link className="link-arrow" to="/marche?onglet=prestataires">
              Voir l’annuaire <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Carousel className="showcase-carousel" trackClass="showcase-row showcase-track" previous="Services précédents" next="Services suivants">
            {services.map((s) => {
              const members = membersOf(s)
              return (
                <li key={s.name}>
                  <button type="button" className="showcase-item" onClick={() => openItem('service', s.name)}>
                    <Picture eager image={{ id: members[0].image, alt: '' }} ratio={1} widths={[240, 360, 480]} sizes="(min-width: 1100px) 190px, 44vw" />
                    <strong>{s.name}</strong>
                    <span>
                      {members.length} prestataire{members.length > 1 ? 's' : ''}
                    </span>
                  </button>
                </li>
              )
            })}
          </Carousel>
        </div>
      </div>

      <Drawer open={!!item} onClose={() => setSelected(null)} label={item?.name || 'Détail'}>
        {selected?.kind === 'provider' && item && <ProviderDetail key={item.id} provider={item} />}
        {selected?.kind === 'service' && item && <ServiceDetail service={item} onOpenItem={openItem} />}
      </Drawer>
    </section>
  )
}
