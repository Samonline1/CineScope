# CineScope

CineScope is a TV show and people discovery app built with React. Search TVmaze, browse show details and episodes, view cast and character artwork, and save titles to favorites.

## Features

- Search TV shows and people, with category filters and debounced suggestions
- Featured home carousel and recent search shortcuts
- Show details, cast and character views, and episode cards
- Favorites, search history, and profile pages
- Loading placeholders, image fallbacks, and error screens
- Responsive layouts and keyboard-accessible controls

## Tech stack

- React and Vite
- React Router
- TanStack React Query
- Redux Toolkit
- Tailwind CSS
- React Toastify and React Icons

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` for local configuration, then run:

```bash
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_TVMAZE_API_BASE_URL` | `https://api.tvmaze.com` | TVmaze API base URL |

The app uses TVmaze’s public data endpoints, which do not require an API key. The separate TVmaze user API is for authenticated user data and is not used by CineScope. See the [TVmaze API documentation](https://www.tvmaze.com/api).

Set `VITE_TVMAZE_API_BASE_URL` in the deployment environment if you need to override the public API base URL. Vite exposes `VITE_` values in browser code, so private keys should not be stored in these variables.

## Project layout

```text
src/
├── api/                         # HTTP client and TVmaze endpoints
├── components/
│   ├── account/                 # Profile and favorites views
│   ├── details/                 # Show and person detail views
│   ├── home/                    # Home discovery, hero, recent searches
│   ├── layout/                  # App shell, navigation, search dock, footer
│   └── shared/                  # Reusable image, error, auth, loading UI
├── features/movies/             # React Query hooks and query keys
├── pages/                       # Route-level page wrappers
├── providers/                   # React Query provider
├── redux/                       # Client-side user and favorites state
├── routes/                      # Router and protected route logic
└── utils/                       # Search history storage helpers
```

## Notes

Authentication and favorites are client-side demo features stored in browser state. They are not backed by a secure server authentication system.

The app uses TVmaze show search, people search, show detail, cast, episode, and person credit endpoints. TVmaze attribution is available through the source URLs returned by its API.
