import { Children, cloneElement, useEffect, useLayoutEffect, useRef } from 'react'

function Arrow({ back, label, onClick }) {
  return (
    <button type="button" className={`roles-nav carousel-arrow ${back ? 'is-prev' : 'is-next'}`} onClick={onClick} aria-label={label}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}

/**
 * An endless scrolling list with an arrow on its left and right edges.
 * The <li> children are drawn three times; the middle set is the real one. Jumping by exactly
 * one set is invisible, so there is always something to scroll to on both sides.
 * Needs at least 3 children, and more than fit on screen.
 */
export function Carousel({ className = '', trackClass, previous, next, children, ...rest }) {
  const track = useRef(null)
  const items = Children.toArray(children)
  const count = items.length

  // Width of one set of cards
  const setWidth = () => {
    const cards = track.current.children
    return cards[count].getBoundingClientRect().left - cards[0].getBoundingClientRect().left
  }

  useLayoutEffect(() => {
    track.current.scrollLeft = setWidth()
    // Copies work with the mouse but are skipped by the Tab key.
    track.current.querySelectorAll('[aria-hidden="true"] :is(a, button)').forEach((el) => (el.tabIndex = -1))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  // Once scrolling stops, come back near the middle set.
  useEffect(() => {
    const el = track.current
    let timer
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const width = setWidth()
        if (el.scrollLeft < width * 0.5) el.scrollLeft += width
        else if (el.scrollLeft >= width * 1.5) el.scrollLeft -= width
      }, 150)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      el.removeEventListener('scroll', onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  // One screenful at a time.
  function move(dir) {
    const el = track.current
    const [, a, b] = el.children // the first card may be wider
    const step = b.offsetLeft - a.offsetLeft
    const distance = Math.max(1, Math.round(el.clientWidth / step)) * step
    const width = setWidth()
    if (dir < 0 && el.scrollLeft < distance) el.scrollLeft += width
    if (dir > 0 && el.scrollLeft + distance + el.clientWidth > el.scrollWidth) el.scrollLeft -= width
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * distance, behavior: reduced ? 'auto' : 'smooth' })
  }

  const copy = (name) => items.map((li) => cloneElement(li, { key: `${name}${li.key}`, 'aria-hidden': true }))

  return (
    <div className={`carousel ${className}`} {...rest}>
      <Arrow back label={previous} onClick={() => move(-1)} />
      <ul className={trackClass} ref={track}>
        {copy('before')}
        {items}
        {copy('after')}
      </ul>
      <Arrow label={next} onClick={() => move(1)} />
    </div>
  )
}
