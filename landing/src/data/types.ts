// One interface per future Supabase table. Field names are the column names.
// Timestamps are ISO strings (timestamptz), dates are 'YYYY-MM-DD' (date).

export const NEWS_TYPES = [
  'Prix et cours',
  'Bourse de marchandises',
  'Salons et foires',
  'Lois et réglementation',
  'Nouveaux produits',
] as const
export type NewsType = (typeof NEWS_TYPES)[number]

export const FORUM_CATEGORIES = [
  'Export et douane',
  'Prix et marchés',
  'Logistique et froid',
  'Normes et certifications',
  'Opportunités d’affaires',
  'Groupes d’exportateurs',
] as const
export type ForumCategory = (typeof FORUM_CATEGORIES)[number]

// ---------- Tables ----------

/** profiles */
export interface Profile {
  id: string
  name: string
  role: string
  city: string
}

/** products */
export interface Product {
  id: string
  name: string
  variety: string
  category: string
  /** Wilaya */
  region: string
  /** Commune */
  city: string
  producer: string
  /** Tonnes */
  quantity: number
  availability: 'now' | 'soon'
  period: string
  caliber: string
  packaging: string
  min_order: string
  certifications: string[]
  /** Display text, e.g. "Sur demande" */
  price: string
  /** Unsplash photo id, see content/images.js */
  image: string
  description: string
  created_at: string
}

/** Stored as jsonb in providers.tariff */
export interface Tariff {
  /** DA, excluding tax */
  price: number
  unit: string
  duration: string | null
  minimum: string
}

/** providers */
export interface Provider {
  id: string
  name: string
  category: string
  city: string
  summary: string
  /** [label, value] pairs, stored as jsonb */
  specs: [string, string][]
  certifications: string[]
  /** null = price on request */
  tariff: Tariff | null
  image: string
  created_at: string
}

/** quote_requests */
export interface QuoteRequest {
  id: string
  item_id: string
  item_name: string
  recipient: string
  kind: 'Devis' | 'Renseignements' | 'Échantillon'
  quantity: string
  destination?: string
  start_date?: string
  message: string
  /** null until the AI has answered */
  auto_reply: string | null
  created_at: string
}

/** favorites */
export interface Favorite {
  /** A product or provider id */
  item_id: string
}

/** forum_threads */
export interface ForumThread {
  id: string
  title: string
  category: ForumCategory
  /** profiles.id */
  author_id: string
  /** AI-generated key points */
  summary: string[]
  /** null = not a group discussion */
  group_members: number | null
}

/** forum_posts. The first post of a thread is its opening message. */
export interface ForumPost {
  id: string
  /** forum_threads.id */
  thread_id: string
  /** profiles.id */
  author_id: string
  text: string
  created_at: string
}

/** articles */
export interface Article {
  id: string
  type: NewsType
  title: string
  summary: string
  /** Blocks separated by a blank line: text, "## heading", "> quote" or "![caption](photo id)" */
  body: string
  /** Unsplash photo id, see content/images.js */
  image: string
  published_on: string
}

/** market_prices */
export interface MarketPrice {
  id: string
  product: string
  market: string
  price: number
  unit: string
  /** Weekly change, in % */
  change: number
}

/** commodities */
export interface Commodity {
  id: string
  name: string
  place: string
  price: number
  unit: string
  /** Weekly change, in % */
  change: number
}

/** fairs */
export interface Fair {
  id: string
  name: string
  city: string
  scope: 'National' | 'International'
  note: string
  starts_on: string
}

/** testimonials */
export interface Testimonial {
  id: string
  name: string
  role: string
  place: string
  quote: string
}

// ---------- Inputs and joined results (not tables) ----------

export type NewQuoteRequest = Omit<QuoteRequest, 'id' | 'auto_reply' | 'created_at'>

export interface NewThread {
  title: string
  category: ForumCategory
  text: string
}

export type PostWithAuthor = ForumPost & { author: Profile }

export type ThreadWithPosts = ForumThread & { author: Profile; posts: PostWithAuthor[] }

export interface SearchIntent {
  type: 'produit' | 'prestation'
  /** Every word must match, so keep it short */
  query: string
}

export interface AssistantReply {
  text: string
  items?: { kind: 'product' | 'provider'; id: string; label: string; meta: string }[]
  links?: { to: string; label: string }[]
  suggestions?: string[]
}
