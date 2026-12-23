# SolTrade

Landing page and marketplace demo. React + Vite, no UI framework.
Frontend only: see [BACKEND.md](BACKEND.md) to connect Supabase and the AI.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Landing page: hero, news, AI search, showcase, the three steps. |
| `/a-propos` | About SolTrade, plus the sections that used to be on the landing page. |
| `/actualites`, `/actualites/:id` | Public. Articles with photos, filters and search, market prices, commodity exchange, fairs calendar, alerts. |
| `/forum`, `/forum/:id` | Public. Categories, search, new discussion, threads with AI summary, replies, group discussions. |
| `/connexion` | Login. No account backend yet: submitting explains that and points to the demo. |
| `/marche` | Marketplace demo: products and providers, category tiles, AI recommendations, search, filters, sort, favourites, detail panel with AI summary, quote requests with vendor auto-replies. |
| `/marche/actualites`, `/marche/forum` | Old addresses, redirected to the public pages. |
| anything else | "Coming soon" page (sign-up, contact, importer demo…) |

Search, filters and the tab are kept in the URL (`?onglet=prestataires&q=froid`), so a filtered view can be shared.

Hosting: this is a single-page app, so the server must send `index.html` for every route
(Netlify `_redirects`, Vercel rewrites, or `try_files $uri /index.html` on nginx).

## Where things live

- `src/data/` — `types.ts` (future tables) and `mock.ts` (demo rows).
- `src/services/` — `db.ts` (data) and `ai.ts` (AI): where the backend plugs in.
- `src/ai/` — the assistant UI, and the rules that stand in for the AI in the demo.
- `src/lib/catalog.js` — search, formatting and price helpers.
- `src/pages/` — one file per route. `src/sections/` — the parts of the landing and About pages.
- `src/components/` — shared UI. `components/market/` has the cards and the detail panel.
- `src/components/Skeletons.jsx` — loading placeholders, one per page. `Loader.jsx` shows them for at least `LOADING_MS`
  (1 second, only for show in the demo).
- `src/content/` — static texts, links and images.

## Before going live

Replace the invented content: testimonials (`mock.ts`), partners (`sections/Partners.jsx`) and the Unsplash
photos (`content/images.js`).
