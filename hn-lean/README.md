# HN Lean

Beautiful, lean Hacker News reader built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- Top/New/Show/Ask/Jobs feeds
- Infinite-like pagination via "Load more"
- Search powered by Algolia HN API
- Minimal, clean UI with dark mode toggle

## Getting started

```bash
npm install
npm run dev
```

The app will start on a local address shown in the terminal. Open it in your browser.

## Production build

```bash
npm run build
npm run preview
```

## Tech stack

- React + Vite
- Tailwind CSS (via `@tailwindcss/vite` plugin)
- Algolia Hacker News API

## Notes

No server-side code is required; all data is fetched client-side from the public API.
