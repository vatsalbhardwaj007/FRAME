# FRAME

FRAME is a premium movie, series and anime discovery interface built with React, Vite, Tailwind CSS and Lucide React. It uses a local structured dataset of 30+ sample entries and works without an API key or paid service.

## Run locally

```bash
npm install
npm run dev
```

## Important limitation

Authentication is intentionally frontend-only for this demo. Sign-in and sign-up values are stored in the browser's `localStorage`; there is no backend, session service, password hashing, or production-grade security. Watchlists and theme preference also persist locally in the browser.
