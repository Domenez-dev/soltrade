import { Link } from 'react-router-dom'
import { Picture } from '../components/Picture.jsx'
import { images } from '../content/images.js'

const feed = [
  {
    title: 'Prix et cours',
    text: 'Les prix des produits agricoles sur les marchés de gros étrangers, pour négocier en connaissant le marché.',
  },
  {
    title: 'Bourse de marchandises',
    text: 'Blé, maïs, sucre, huile d’olive : les cotations qui pèsent sur vos coûts et vos prix de vente.',
  },
  {
    title: 'Salons et foires',
    text: 'Le calendrier des salons nationaux et internationaux, avec dates, lieux et informations pratiques. Vous savez où aller, et quand réserver.',
  },
  {
    title: 'Lois et réglementation',
    text: 'Les nouvelles règles qui touchent vos produits et vos pays de destination, avant qu’un lot ne reste bloqué en douane.',
  },
  {
    title: 'Marchés étrangers',
    text: 'Les pays qui achètent, ce qu’ils demandent, et les opportunités d’export du moment.',
  },
  {
    title: 'Nouveaux produits',
    text: 'Variétés, emballages, tendances de l’agroalimentaire : ce que vos acheteurs vont vous demander.',
  },
]

export function Markets() {
  return (
    <section className="section markets" aria-labelledby="markets-title">
      <div className="container markets-grid">
        <div className="markets-media" data-reveal>
          <Picture image={images.market} ratio={4 / 5} widths={[480, 720, 960, 1200]} sizes="(min-width: 960px) 520px, 92vw" />
          <div className="markets-media-small">
            <Picture image={images.fair} ratio={4 / 3} widths={[320, 480, 640]} sizes="(min-width: 960px) 260px, 50vw" />
          </div>
        </div>

        <div className="markets-copy">
          <p className="eyebrow" data-reveal>
            Actualité agricole
          </p>
          <h2 id="markets-title" className="section-title" data-reveal>
            Ce qui bouge sur vos marchés, avant que ça ne vous coûte.
          </h2>
          <ul className="feed">
            {feed.map((f) => (
              <li key={f.title} data-reveal>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="markets-more" data-reveal>
            <Link to="/demo/client/actualites">Voir l’actualité dans la démo →</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
