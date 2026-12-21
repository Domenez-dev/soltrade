import { WaxSeal } from '../components/Brand.jsx'

const topics = [
  ['Procédures d’export', 'Les étapes, dans l’ordre, de la commande à l’embarquement.'],
  ['Documents', 'Lesquels sont demandés, par qui, et comment les obtenir.'],
  ['Normes et certifications', 'Ce que chaque marché exige de vos produits et de vos emballages.'],
  ['Guides pratiques', 'Écrits pour les producteurs qui débutent à l’export comme pour les exportateurs.'],
]

// Commonly requested export documents (general knowledge, not platform data).
const documents = [
  'Facture commerciale',
  'Liste de colisage',
  'Certificat d’origine',
  'Certificat phytosanitaire',
  'Document de transport (connaissement, LTA ou CMR)',
  'Déclaration d’exportation',
]

export function Resources() {
  return (
    <section className="section resources" aria-labelledby="resources-title">
      <div className="container resources-grid">
        <div className="resources-copy" data-reveal>
          <h2 id="resources-title" className="section-title">
            Les papiers de l’export, expliqués avant le départ.
          </h2>
          <p className="section-lead">
            Vous débutez à l’export, ou vous ouvrez un nouveau marché ? L’espace ressources rassemble ce qu’il faut
            savoir avant d’expédier.
          </p>
          <dl className="topics">
            {topics.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="docsheet" data-reveal>
          <div className="docsheet-paper">
            <p className="docsheet-kicker">Dossier d’expédition</p>
            <h3>Les documents les plus souvent demandés</h3>
            <ol>
              {documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            <p className="docsheet-foot">Les guides détaillent quand chaque document est exigé, et par qui il est délivré.</p>
          </div>
          <WaxSeal className="docsheet-seal" />
        </div>
      </div>
    </section>
  )
}
