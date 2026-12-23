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
export const getArticles = (): Article[] =>
  [...mock.articles].sort((a, b) => b.published_on.localeCompare(a.published_on))
export const getArticle = (id: string): Article | undefined => mock.articles.find((a) => a.id === id)
export const getMarketPrices = (): MarketPrice[] => mock.marketPrices
export const getCommodities = (): Commodity[] => mock.commodities
export const getFairs = (): Fair[] => mock.fairs
export const getTestimonials = (): Testimonial[] => mock.testimonials

const withAuthor = <T extends { author_id: string }>(row: T): T & { author: Profile } => ({
  ...row,
  author: mock.profiles.find((p) => p.id === row.author_id)!,
})

// Demo tables that visitors can add to. Kept until the page is reloaded.
const threads = [...mock.forumThreads]
const posts = [...mock.forumPosts]
const requests: QuoteRequest[] = []

export const getRequests = (): QuoteRequest[] => [...requests]

export const getThreads = (): ThreadWithPosts[] =>
  threads.map((t) => ({
    ...withAuthor(t),
    posts: posts.filter((p) => p.thread_id === t.id).map(withAuthor),
  }))

// ---------- Writes ----------

const newId = (prefix: string) => `${prefix}-${Date.now()}`
const now = () => new Date().toISOString()

export async function createRequest(input: NewQuoteRequest): Promise<QuoteRequest> {
  const request = { ...input, id: newId('r'), auto_reply: null, created_at: now() }
  requests.unshift(request)
  return request
}

export async function saveAutoReply(requestId: string, auto_reply: string): Promise<void> {
  const i = requests.findIndex((r) => r.id === requestId)
  if (i >= 0) requests[i] = { ...requests[i], auto_reply }
}

export async function createPost(threadId: string, text: string): Promise<PostWithAuthor> {
  const post: ForumPost = {
    id: newId('post'),
    thread_id: threadId,
    author_id: getCurrentUser().id,
    text,
    created_at: now(),
  }
  posts.push(post)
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
  threads.unshift(thread)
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
