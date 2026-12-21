import roadmap from '../assets/roadmap.webp'

const steps = [
  {
    title: 'Créez votre profil',
    text: 'Producteur, exportateur ou prestataire. Décrivez votre activité, ce que vous cultivez, ce que vous cherchez ou ce que vous proposez.',
  },
  {
    title: 'Publiez, ou cherchez',
    text: 'Une annonce produit, un besoin d’approvisionnement, une fiche de service. Ou l’inverse : parcourez celles des autres.',
  },
  {
    title: 'Prenez contact',
    text: 'Depuis une fiche, envoyez une demande de renseignements ou de devis. La réponse arrive dans votre messagerie.',
  },
]

export function Steps() {
  return (
    <section id="comment-ca-marche" className="section steps" aria-labelledby="steps-title">
      <div className="container">
        <h2 id="steps-title" className="section-title" data-reveal>
          De l’inscription à la première demande de devis, trois étapes.
        </h2>

        <div className="steps-road" data-reveal>
          {/* A flat image (rendered from the old inline SVG) so the stop numbers can't be selected as text. */}
          <img className="road" src={roadmap} alt="" width="2680" height="300" draggable="false" />

          <ol className="steps-list">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="step-num-mobile" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
