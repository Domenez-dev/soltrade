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
| `/` | Landing page |
| `/connexion` | Login. No account backend yet: submitting explains that and points to the demo. |
| `/marche` | Marketplace demo: products and providers, category tiles, AI recommendations, search, filters, sort, favourites, detail panel with AI summary, quote requests with vendor auto-replies. |
| `/marche/actualites` | Actualité agricole: market prices, commodity exchange, fairs calendar, regulation, new products, AI briefs, alerts. |
| `/marche/forum` | Forum: categories, search, new discussion, threads with AI summary, replies, group discussions. |
| anything else | "Coming soon" page (sign-up, contact, importer demo…) |

Search, filters and the tab are kept in the URL (`?onglet=prestataires&q=froid`), so a filtered view can be shared.

Hosting: this is a single-page app, so the server must send `index.html` for every route
(Netlify `_redirects`, Vercel rewrites, or `try_files $uri /index.html` on nginx).

## Where things live

- `src/data/` — `types.ts` (future tables) and `mock.ts` (demo rows).
- `src/services/` — `db.ts` (data) and `ai.ts` (AI): where the backend plugs in.
- `src/ai/` — the assistant UI, and the rules that stand in for the AI in the demo.
- `src/lib/catalog.js` — search, formatting and price helpers.
- `src/pages/` — one file per route. `src/sections/` — the parts of the landing page.
- `src/components/` — shared UI. `components/market/` has the cards and the detail panel.
- `src/content/` — static texts, links and images.

## Before going live

Replace the invented content: testimonials (`mock.ts`), partners (`sections/Partners.jsx`) and the Unsplash
photos (`content/images.js`).
