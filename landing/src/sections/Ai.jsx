import { AiMark } from '../ai/Assistant.jsx'

const capabilities = [
  {
    title: 'Un assistant qui répond à toute heure',
    text: 'Un document d’export, une chambre froide libre, un devis : il répond tout de suite, en français, en arabe ou en anglais.',
  },
  {
    title: 'Une recherche qui vous comprend',
    text: '« J’ai besoin de tomates », « une chambre froide à Biskra » : écrivez comme vous parlez, l’IA trouve les produits ou les prestataires qui correspondent.',
  },
  {
    title: 'Des réponses automatiques pour les vendeurs',
    trigger: true, // reveals the floating assistant
    text: 'Vous publiez vos tarifs, l’IA répond aux demandes de prix à votre place, même la nuit, puis vous les transmet.',
  },
  {
    title: 'Des recommandations utiles',
    text: 'Des lots, des prestataires et des partenaires proposés selon votre activité, sans avoir à les chercher.',
  },
]

export function AiSection({ triggerRef }) {
  return (
    <section id="ia" className="section ai-section" aria-labelledby="ai-title">
      <div className="container ai-grid">
        <div className="ai-copy">
          <p className="eyebrow-ai" data-reveal>
            <AiMark size={18} /> SolTrade IA
          </p>
          <h2 id="ai-title" className="section-title" data-reveal>
            Moins de temps à chercher, à lire et à répondre.
          </h2>
          <ol className="ai-caps">
            {capabilities.map((c, i) => (
              <li key={c.title} ref={c.trigger ? triggerRef : undefined} data-reveal>
                <span className="ai-cap-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="ai-example" data-reveal>
          <figcaption>Une demande de prix reçue un soir</figcaption>
          <div className="ai-bubble ai-bubble-buyer">
            <p className="ai-bubble-who">Exportateur · 22:47</p>
            <p>Combien pour 20 palettes en chambre froide pendant 3 semaines ?</p>
          </div>
          <div className="ai-bubble ai-bubble-auto">
            <p className="ai-bubble-who">
              <AiMark size={14} /> Réponse automatique du prestataire · 22:47
            </p>
            <p>
              Sur la base de nos tarifs publiés : 20 palettes × 3 semaines × 600 DA = <strong>36 000 DA HT</strong>. Places
              libres à partir du 6 janvier. Un responsable confirme le devis demain matin.
            </p>
          </div>
          <div className="ai-bubble ai-bubble-summary">
            <p className="ai-bubble-who">
              <AiMark size={14} /> Résumé pour le prestataire · 07:30
            </p>
            <p>1 nouvelle demande : 20 palettes, 3 semaines, à partir du 6 janvier. Estimation envoyée, devis à valider.</p>
          </div>
        </figure>
      </div>
    </section>
  )
}
