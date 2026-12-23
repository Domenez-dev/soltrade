import { useEffect } from 'react'
import { Picture } from '../components/Picture.jsx'
import { SiteFooter } from '../components/SiteFooter.jsx'
import { Assistant } from '../ai/Assistant.jsx'
import { images } from '../content/images.js'
import { useReveal } from '../lib/useReveal.js'
import { Audience, FitCheck } from '../sections/Audience.jsx'
import { AiSection } from '../sections/Ai.jsx'
import { Markets } from '../sections/Markets.jsx'
import { Network } from '../sections/Network.jsx'
import { Resources } from '../sections/Resources.jsx'
import { Proof, Faq, Closing } from '../sections/Closing.jsx'

const TOPICS = [
  ['Pour qui', 'metiers'],
  ['L’IA', 'ia'],
  ['L’actualité', 'marches'],
  ['Le forum', 'forum'],
  ['Les ressources', 'ressources'],
  ['Témoignages', 'temoignages'],
  ['Questions fréquentes', 'faq'],
]

const PRINCIPLES = [
  ['Un contact direct', 'Vous parlez à l’entreprise qui produit, qui achète ou qui transporte. SolTrade n’achète et ne revend rien.'],
  ['Toute la chaîne au même endroit', 'Les produits, mais aussi le froid, le camion, la douane, l’emballage et le contrôle qualité.'],
  ['L’information avant le départ', 'Prix, réglementation, salons et retours d’expérience, pour décider avant que le lot ne soit chargé.'],
]

function Intro() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <h1 id="about-title" className="display about-title">
            À propos de SolTrade
          </h1>
          <p className="about-lead">
            SolTrade est une plateforme pour les professionnels de l’export agricole. Elle réunit les producteurs, les
            exportateurs et les prestataires qui stockent, transportent et dédouanent la marchandise.
          </p>
          <p>
            Une récolte n’attend pas. Pourtant, trouver le bon acheteur, une chambre froide libre ou un transitaire passe
            encore souvent par une longue chaîne d’appels et d’intermédiaires. Nous voulons que chacun puisse publier ce
            qu’il a, trouver ce qui lui manque et contacter directement la bonne entreprise.
          </p>
          <nav className="about-topics" aria-label="Sur cette page">
            {TOPICS.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <Picture image={images.exporter} ratio={4 / 5} widths={[480, 720, 960]} sizes="(min-width: 900px) 460px, 92vw" priority />
      </div>
      <dl className="container about-principles">
        {PRINCIPLES.map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function About() {
  useReveal()
  useEffect(() => {
    document.title = 'À propos · SolTrade'
  }, [])
  return (
    <>
      <main id="main">
        <Intro />
        <Audience />
        <FitCheck />
        <AiSection />
        <Markets />
        <Network />
        <Resources />
        <Proof />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      <Assistant context="landing" />
    </>
  )
}
