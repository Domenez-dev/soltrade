import { Suspense, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Minimum time the skeleton stays on screen. The demo data is instant, so this is
// only for show: set it to 0 once pages wait for real data.
const LOADING_MS = 1000

// The page has just replaced its skeleton: a #hash can now be reached.
function ScrollToHash() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    // On arrival only; later hash changes are handled by ScrollManager.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

/** Shows `Skeleton`, then `Page`. `load` is the import() behind the lazy `Page`. */
export function Loader({ load, Page, Skeleton }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    load() // fetch the page's code while the skeleton shows
    const timer = setTimeout(() => setReady(true), LOADING_MS)
    return () => clearTimeout(timer)
  }, [load])

  if (!ready) return <Skeleton />
  return (
    <Suspense fallback={<Skeleton />}>
      <Page />
      <ScrollToHash />
    </Suspense>
  )
}
