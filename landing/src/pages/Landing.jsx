import { useEffect, useRef, useState } from 'react'
import { Hero } from '../sections/Hero.jsx'
import { NewsCarousel } from '../sections/NewsCarousel.jsx'
import { AiSearch } from '../sections/AiSearch.jsx'
import { Showcase } from '../sections/Showcase.jsx'
import { Steps } from '../sections/Steps.jsx'
import { SiteFooter } from '../components/SiteFooter.jsx'
import { Assistant } from '../ai/Assistant.jsx'
import { useReveal } from '../lib/useReveal.js'

// Scroll check, not IntersectionObserver, so anchor jumps past the element count too.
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
  const aiTrigger = useRef(null)
  const launcherVisible = useReached(aiTrigger)
  useEffect(() => {
    document.title = 'SolTrade : producteurs, exportateurs et prestataires de l’export agricole'
  }, [])
  return (
    <>
      <main id="main">
        <Hero />
        <NewsCarousel />
        <AiSearch ref={aiTrigger} />
        <Showcase />
        <Steps />
      </main>
      <SiteFooter />
      <Assistant context="landing" launcherVisible={launcherVisible} />
    </>
  )
}
