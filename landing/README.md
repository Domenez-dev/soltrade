# SolTrade — landing page

React + Vite. No UI framework; one stylesheet (`src/index.css`).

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
| `/demo/client` | Marketplace demo: products and providers, category tiles, AI recommendations, search, filters, sort, favourites, detail panel with AI summary, quote requests with vendor auto-replies. |
| `/demo/client/actualites` | Actualité agricole: market prices, commodity exchange, fairs calendar, regulation, new products, AI briefs, alerts. |
| `/demo/client/forum` | Forum: categories, search, new discussion, threads with AI summary, replies, group discussions. |
| anything else | "Coming soon" page (sign-up, contact, importer demo…) |

The demo data (fictional companies, volumes, prices, news and discussions) lives in `src/demo/`.

## The AI layer

- `src/ai/Assistant.jsx` — floating support assistant (landing and marketplace).
- `src/ai/engine.js` — its answers. In the demo these are intent rules over the demo data, no model is called;
  swap `reply()` for a call to the real AI service.
- `src/ai/smart.js` — listing summaries, recommendations and vendor auto-replies, computed from the data.
Search, filters and the tab are kept in the URL (`?onglet=prestataires&q=froid`), so a filtered view can be shared.

Hosting: this is a single-page app, so the server must send `index.html` for every route
(Netlify `_redirects`, Vercel rewrites, or `try_files $uri /index.html` on nginx).

## Where things live

- `src/sections/` — one file per part of the page, in page order (see `src/App.jsx`).
- `src/content/images.js` — every photo, its role and its alt text. They are Unsplash stand-ins:
  replace them with real photos from SolTrade members as soon as you have them.
- `src/content/links.js` — sign-up, login and contact URLs (the page only links to them).
- `src/components/Brand.jsx` — simplified SVG mark, postmark and wax seal. Swap the mark for the
  vector logo once delivered.

## Before going live

Search the code for `[PLACEHOLDER` — testimonials, partner logos, pricing (also in the FAQ) and contact
details are left visibly empty on purpose rather than invented.
