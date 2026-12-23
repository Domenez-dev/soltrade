import { createElement, lazy } from 'react'
import { useLocation } from 'react-router-dom'
import { Loader } from '../components/Loader.jsx'

/** A lazy page that shows its skeleton first, again for each new address. */
export function screen(load, Skeleton) {
  const Page = lazy(load)
  return function Screen() {
    const { pathname } = useLocation()
    return createElement(Loader, { key: pathname, load, Page, Skeleton })
  }
}
