import { Link } from 'react-router-dom'
import { Picture } from '../components/Picture.jsx'
import { images } from '../content/images.js'
import { FORUM_CATEGORIES } from '../demo/forum.js'

export function Network() {
  return (
    <section id="forum" className="section network" aria-labelledby="network-title">
      <div className="container network-grid">
        <div className="network-forum" data-reveal>
          <p className="eyebrow-dark">Forum</p>
          <h2 id="network-title" className="section-title">
            Entre professionnels, on partage ce qui marche.
          </h2>
          <p className="section-lead">
            Un transitaire fiable, un document refusé à l’arrivée, un acheteur qui cherche un volume que vous ne pouvez
            pas fournir seul : le forum sert à ça. Posez une question, partagez une opportunité, ou ouvrez une discussion
            de groupe entre exportateurs.
          </p>
          <div className="network-photo">
            <Picture image={images.network} ratio={16 / 10} widths={[640, 960, 1280]} sizes="(min-width: 960px) 600px, 92vw" />
          </div>
        </div>

        <div className="forum-panel" data-reveal>
          <h3 className="forum-panel-title">Les rubriques du forum</h3>
          <ul className="forum-cats">
            {FORUM_CATEGORIES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Link className="link-cue" to="/demo/client/forum">
            Voir le forum dans la démo →
          </Link>
        </div>
      </div>
    </section>
  )
}
