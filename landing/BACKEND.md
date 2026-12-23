# Backend integration

The app is a frontend-only demo. Components never touch the mock data directly:

```
components / pages → services/db.ts → data/mock.ts          (later: Supabase)
                   → services/ai.ts → ai/engine.js, smart.js (later: Edge Function → AI API)
```

| File | Role |
| --- | --- |
| `src/data/types.ts` | One interface per table. Field names = column names. |
| `src/data/mock.ts` | Demo rows, one array per table. Use it as seed data. |
| `src/services/db.ts` | All reads and writes |
| `src/services/ai.ts` | All AI features |

Keep the function names and return types in `services/`, and replace the bodies.

## Tables

| Table | Type | Notes |
| --- | --- | --- |
| `profiles` | `Profile` | `id` → `auth.users.id` |
| `products` | `Product` | `certifications` is `text[]`. Add `owner_id` → `profiles`. |
| `providers` | `Provider` | `specs` and `tariff` are `jsonb`. Add `owner_id`. |
| `quote_requests` | `QuoteRequest` | Add `sender_id`. `item_id` is a product or a provider. |
| `favorites` | `Favorite` | Add `user_id`, primary key `(user_id, item_id)` |
| `forum_threads` | `ForumThread` | `summary` is `text[]`. Add `created_at`. |
| `forum_posts` | `ForumPost` | `thread_id`, `author_id` |
| `articles`, `market_prices`, `commodities`, `fairs`, `testimonials` | same names | Public read only |

The `owner_id`, `sender_id` and `user_id` columns are not in `types.ts` because the demo has no accounts.
You need them for the row level security (RLS) policies. Enable RLS on every table.

## Supabase

1. `npm install @supabase/supabase-js`
2. Put `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` (already ignored by git).
3. Create the client in `src/services/supabase.ts`.
4. Replace the bodies in `db.ts`:

```ts
export async function getThreads(): Promise<ThreadWithPosts[]> {
  const { data, error } = await supabase
    .from('forum_threads')
    .select('*, author:profiles(*), posts:forum_posts(*, author:profiles(*))')
    .order('created_at', { referencedTable: 'forum_posts' })
  if (error) throw error
  return data
}
```

**Writes** (`createRequest`, `createThread`, `createPost`, `setFavorite`) are already async: only the body changes.

**Reads** (`get…`) are synchronous in the demo and will become async. Each component that calls one then needs
a loading state and an error state:

| Function | Called in |
| --- | --- |
| `getProducts`, `getProviders` | `MarketHome`, `MarketLayout`, `Showcase`, `ai/` |
| `getThreads`, `getFavorites` | `MarketLayout`, `ai/` (threads) |
| `getArticles` | `News`, `NewsCarousel`, `ai/` |
| `getMarketPrices`, `getCommodities`, `getFairs` | `News`, `ai/` |
| `getTestimonials` | `Closing` |

Not in `db.ts` yet, because the demo has no logic for them:

- **Login**: `handleSubmit` in `pages/Login.jsx` → `supabase.auth.signInWithPassword`. Sign-up has no page yet.
- **News and fair alerts**: `alerts` and `fairAlerts` in `pages/market/News.jsx`, lost on reload.
- **Request history**: `requests` in `MarketLayout.jsx` starts empty. Load `quote_requests` there.

## AI

Never put the AI key in a `VITE_` variable: those are visible in the browser. Store it as a Supabase secret and
call the AI from an Edge Function:

```ts
export async function interpretRequest(text: string): Promise<SearchIntent> {
  const { data, error } = await supabase.functions.invoke('interpret-request', { body: { text } })
  if (error) throw error
  return data
}
```

| Function | Today | Later |
| --- | --- | --- |
| `interpretRequest` | Always searches for "tomate" | Edge Function |
| `askAssistant` | Keyword rules | Edge Function. Also handle errors in `Assistant.jsx`, or it stays on "typing". |
| `draftVendorReply` | Computed from the published tariff | Edge Function when a request is created, saved in `auto_reply` |
| `summarizeProduct`, `summarizeProvider`, `summarizeNews` | Text templates, synchronous | Generate on publish and store in a column, then read it |
| `summarizeRequests` | Text template | Can stay as is |
| `recommendProducts`, `providersForProduct`, `similarProducts` | Scoring rules | Can stay as is, no AI needed |

Once nothing in `ai.ts` uses them, delete `src/ai/engine.js` and `src/ai/smart.js`.
