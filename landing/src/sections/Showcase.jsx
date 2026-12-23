import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '../components/Picture.jsx'
import { SmartSearch } from '../components/SmartSearch.jsx'
import { services } from '../content/services.js'
import { src } from '../content/images.js'
import { products, providers } from '../demo/data.js'
import { fmt } from '../demo/catalog.js'
import { Drawer, MiniList, ProviderDetail } from '../demo/Detail.jsx'

const FEATURED = ['p-deglet-nour', 'p-tomate-ronde', 'p-orange-thomson', 'p-huile-olive']
const featured = FEATURED.map((id) => products.find((p) => p.id === id))

function ServiceDetail({ service, onOpenItem }) {
  const members = providers.filter((p) => p.category === service.name)
  return (
    <article className="detail">
      <div className="detail-media">
        <img src={src(members[0].image, 960, 480)} width="960" height="480" alt="" />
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

// Two horizontal panels: the products on show, then the services around them.
// Products lead to the marketplace; services open their details in the side panel.
export function Showcase() {
  const [selected, setSelected] = useState(null)
  const openItem = (kind, id) => setSelected({ kind, id })

  const item =
    selected?.kind === 'service'
      ? services.find((s) => s.name === selected.id)
      : providers.find((p) => p.id === selected?.id)

  return (
    <section id="vitrine" className="section showcase" aria-label="Vitrine commerciale et prestataires de services">
      <div className="container showcase-stack">
        <SmartSearch />

        <div className="showcase-panel showcase-products" data-reveal>
          <div className="showcase-copy">
            <h2 className="section-title">Vitrine commerciale</h2>
            <p>Les produits prêts à partir, présentés par ceux qui les cultivent.</p>
            <Link className="link-cue" to="/marche">
              Voir tous les produits <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="showcase-row">
            {featured.map((p) => (
              <li key={p.id}>
                <Link className="showcase-item" to={`/marche?q=${encodeURIComponent(p.name)}`}>
                  <Picture image={{ id: p.image, alt: '' }} ratio={4 / 5} widths={[240, 360, 480]} sizes="(min-width: 1100px) 190px, 44vw" />
                  <strong>{p.name}</strong>
                  <span>
                    {p.region} · {fmt(p.quantity)} t
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="showcase-panel showcase-services" data-reveal>
          <div className="showcase-copy">
            <h2 className="section-title">Prestataires de services</h2>
            <p>Le froid, le camion, la douane, l’emballage : choisissez un service pour voir ce qu’il couvre et qui le propose.</p>
            <Link className="link-arrow" to="/marche?onglet=prestataires">
              Voir l’annuaire <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="service-list">
            {services.map((s) => (
              <li key={s.name}>
                <button type="button" onClick={() => openItem('service', s.name)}>
                  <strong>{s.name}</strong>
                  <span>{s.short}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Drawer open={!!item} onClose={() => setSelected(null)} label={item?.name || 'Détail'}>
        {selected?.kind === 'provider' && item && <ProviderDetail key={item.id} provider={item} />}
        {selected?.kind === 'service' && item && <ServiceDetail service={item} onOpenItem={openItem} />}
      </Drawer>
    </section>
  )
}
