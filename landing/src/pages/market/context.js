import { createContext, useContext } from 'react'

// Shared demo state for the marketplace pages: favourites, requests,
// viewed items (for recommendations), forum posts and the detail drawer.
export const MarketContext = createContext(null)
export const useMarket = () => useContext(MarketContext)

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

// Stable avatar colour per name, picked from the palette.
const AVATAR_COLORS = ['#5e7552', '#74303b', '#213a5c', '#b63a3a', '#8a6a45']
export const avatarColor = (name) =>
  AVATAR_COLORS[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % AVATAR_COLORS.length]
