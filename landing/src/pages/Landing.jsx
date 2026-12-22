import { useEffect, useRef, useState } from 'react'
import { Header, Hero } from '../sections/Hero.jsx'
import { Audience, FitCheck } from '../sections/Audience.jsx'
import { Steps } from '../sections/Steps.jsx'
import { Markets } from '../sections/Markets.jsx'
import { Network } from '../sections/Network.jsx'
import { Resources } from '../sections/Resources.jsx'
import { Proof, Faq, Closing } from '../sections/Closing.jsx'
import { NewsCarousel } from '../sections/NewsCarousel.jsx'
import { Showcase } from '../sections/Showcase.jsx'
import { AiSection } from '../sections/Ai.jsx'
import { SiteFooter } from '../components/SiteFooter.jsx'
import { Assistant } from '../ai/Assistant.jsx'

// Fade/rise elements marked data-reveal once, as they enter the viewport.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// True once the top of the given element has entered the viewport (or been
// scrolled past), false again while it is still below the fold. A scroll check
// rather than an IntersectionObserver, so jumps across the element (anchor
// links, restored scroll) are caught too.
function useReached(ref) {
  const [reached, setReached] = useState(false)
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const el = ref.current
      if (el) setReached(el.getBoundingClientRect().top < window.innerHeight)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ref])
  return reached
}

export default function Landing() {
  useReveal()
  // The floating assistant only appears once the visitor reaches the "réponses automatiques" capability.
  const aiTrigger = useRef(null)
  const launcherVisible = useReached(aiTrigger)
  useEffect(() => {
    document.title = 'SolTrade : producteurs, exportateurs et prestataires de l’export agricole'
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Header />
      <main id="main">
        <Hero />
        <NewsCarousel />
        <AiSection triggerRef={aiTrigger} />
        <Showcase />
        <Audience />
        <FitCheck />
        <Steps />
        <Markets />
        <Network />
        <Resources />
        <Proof />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
      <Assistant context="landing" launcherVisible={launcherVisible} />
    </>
  )
}
