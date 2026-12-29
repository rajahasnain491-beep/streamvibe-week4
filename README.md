# StreamVibe — Interactive Media & Video Streaming Hub (Week 4)

A responsive React + Vite streaming catalog powered by the live [TVMaze API](https://www.tvmaze.com/api), featuring a global **WatchlistContext**, persistent `localStorage` state, custom **StarRating** component, dedicated `/watchlist` page, and a Hero banner with custom `useRef` video controls.

## Features
- **Global Watchlist Context (`src/context/WatchlistContext.jsx`)**
  - Holds full show objects (`id`, `name`, `image`, `rating`, `genres`, `summary`) so `/watchlist` renders instantly without refetching.
  - Exposes `watchlist`, `add`, `remove`, `isInWatchlist`, `ratings`, `setRating`, and `getRating`.
  - Automatically loads from and saves to `localStorage` on every change.
- **Reusable `StarRating` Component (`src/components/StarRating.jsx`)**
  - Clickable 1–5 star ratings saved per show ID inside `WatchlistContext`.
- **Client-Side Routing (`react-router-dom`)**
  - `/` — Home page with Hero video banner, live TVMaze shows, and search
  - `/show/:id` — Full show detail page with cast section (`Stretch Goal`)
  - `/watchlist` — Dedicated saved watchlist page with personal ratings
- **Deployment Ready**
  - Includes `public/_redirects` for Netlify SPA deep-link refreshes.
  - Includes `vercel.json` for Vercel SPA routing.
- **Responsive Layout**
  - Optimized for desktop, tablet, and mobile screens.

## Setup & Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Screenshots
*(Add 2–3 screenshots of your Home page, Show Detail page, and Watchlist page here before submitting.)*
