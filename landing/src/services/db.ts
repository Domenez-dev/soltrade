// Every data read and write goes through this file. Demo: rows come from mock.ts
// and new ones live in memory. See BACKEND.md for the Supabase version.
import * as mock from '../data/mock.ts'
import type {
  Article,
  Commodity,
  Fair,
  ForumPost,
  ForumThread,
  MarketPrice,
  NewQuoteRequest,
  NewThread,
  PostWithAuthor,
  Product,
  Profile,
  Provider,
  QuoteRequest,
  Testimonial,
  ThreadWithPosts,
} from '../data/types.ts'

// ---------- Reads ----------

export const getCurrentUser = (): Profile => mock.currentUser
export const getProducts = (): Product[] => mock.products
export const getProviders = (): Provider[] => mock.providers
export const getArticles = (): Article[] => mock.articles
export const getMarketPrices = (): MarketPrice[] => mock.marketPrices
export const getCommodities = (): Commodity[] => mock.commodities
export const getFairs = (): Fair[] => mock.fairs
export const getTestimonials = (): Testimonial[] => mock.testimonials

const withAuthor = <T extends { author_id: string }>(row: T): T & { author: Profile } => ({
  ...row,
  author: mock.profiles.find((p) => p.id === row.author_id)!,
})

export const getThreads = (): ThreadWithPosts[] =>
  mock.forumThreads.map((t) => ({
    ...withAuthor(t),
    posts: mock.forumPosts.filter((p) => p.thread_id === t.id).map(withAuthor),
  }))

// ---------- Writes ----------

const newId = (prefix: string) => `${prefix}-${Date.now()}`
const now = () => new Date().toISOString()

export async function createRequest(input: NewQuoteRequest): Promise<QuoteRequest> {
  return { ...input, id: newId('r'), auto_reply: null, created_at: now() }
}

export async function createPost(threadId: string, text: string): Promise<PostWithAuthor> {
  const post: ForumPost = {
    id: newId('post'),
    thread_id: threadId,
    author_id: getCurrentUser().id,
    text,
    created_at: now(),
  }
  return withAuthor(post)
}

export async function createThread({ title, category, text }: NewThread): Promise<ThreadWithPosts> {
  const thread: ForumThread = {
    id: newId('t'),
    title,
    category,
    author_id: getCurrentUser().id,
    summary: ['Nouvelle discussion, en attente de réponses.'],
    group_members: null,
  }
  return { ...withAuthor(thread), posts: [await createPost(thread.id, text)] }
}

// ---------- Favorites (localStorage in the demo) ----------

const FAV_KEY = 'soltrade-favoris'

export function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]')
  } catch {
    return []
  }
}

export async function setFavorite(itemId: string, on: boolean): Promise<void> {
  const others = getFavorites().filter((id) => id !== itemId)
  localStorage.setItem(FAV_KEY, JSON.stringify(on ? [...others, itemId] : others))
}
