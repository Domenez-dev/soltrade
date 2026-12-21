import { Picture } from '../components/Picture.jsx'
import { images } from '../content/images.js'

// Directory categories. Adjust to the categories the platform actually ships with.
const categories = [
  'Chambres froides',
  'Transport frigorifique',
  'Transit et dédouanement',
  'Fret maritime et aérien',
  'Emballage et conditionnement',
  'Contrôle qualité et certification',
  'Stockage et entreposage',
]

export function Providers() {
  return (
    <section className="section providers" aria-labelledby="providers-title">
      <div className="container providers-grid">
        <div className="providers-copy" data-reveal>
          <h2 id="providers-title" className="section-title">
            Tous les prestataires de l’export, classés par métier.
          </h2>
          <p className="section-lead">
            Trouvez le bon prestataire, voyez ses tarifs et ses disponibilités, et demandez-lui un devis directement.
          </p>
          <ul className="categories" aria-label="Métiers de l’annuaire">
            {categories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="providers-media" data-reveal>
          <Picture image={images.coldRoom} ratio={4 / 3} widths={[480, 720, 960]} sizes="(min-width: 960px) 440px, 92vw" />
        </div>
      </div>
    </section>
  )
}
