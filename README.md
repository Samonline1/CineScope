# CineScope

## 1. Title
CineScope is a movie discovery app where I combined movies, actors, and anime into one searchable experience with favorites, detail pages, and protected routes.

## 2. Live Demo
- https://cine-scoope.netlify.app/

## 3. What I Built
I built CineScope as a frontend-heavy demo that focuses on the parts that matter most in a modern React app:
- React Query for server-state management
- Caching to reduce repeat requests
- Loading states for smoother UX
- Error handling for failed API calls
- Cleaner architecture with routes, pages, features, APIs, and shared components split apart

## 4. Authentication Note
Authentication is implemented on the client side using `localStorage` for demo purposes.

No real backend authentication is used.

I want to be clear about that because this project is meant to show frontend architecture and UX handling, not pretend to be a secure production auth system.

If someone inspects the code, they should immediately recognize:

- "Frontend-only demo auth."

That is not a bad thing for this project.

What would be bad is pretending it is secure.

## 5. Why I Chose This Approach
Instead of spending time building a weak backend, I focused on the frontend decisions that are easier to evaluate in an interview or code review:
- how data is fetched
- how data is cached
- how loading and error states are handled
- how routes and pages are separated
- how reusable UI stays isolated from page-level logic

That makes the project easier to maintain and gives recruiters a clearer signal about my React skills.

## 6. Features
- Search across movies, actors, and anime
- Filter search by `All`, `Content`, `Actors`, or `Anime`
- Protected pages for profile, favorites, and detail views
- Client-side sign in and sign up using persisted local state
- Add and remove favorites
- Loading states and empty-result states
- Toast notifications for search and favorite actions
- Responsive UI

## 7. Tech Stack
- React
- Vite
- React Router
- React Query
- Redux Toolkit
- Tailwind CSS
- React Toastify
- react-icons

## 8. Architecture
I reorganized the app to keep concerns separated:
- `src/routes/` holds the router setup and protected route logic
- `src/pages/` holds route-level screens
- `src/components/` holds shared UI pieces
- `src/api/` holds API client helpers
- `src/features/` holds feature-specific query hooks and logic
- `src/providers/` holds the React Query provider
- `src/redux/` holds client-side auth and favorites state

This structure keeps page logic from getting mixed into presentational components.

## 9. Folder Structure
```txt
src/
├─ api/
│  ├─ client.js
│  ├─ movieApi.js
│  └─ animeApi.js
├─ components/
│  ├─ Actor.jsx
│  ├─ Anime.jsx
│  ├─ AppLayout.jsx
│  ├─ AuthPopup.jsx
│  ├─ CineScopeSearch.jsx
│  ├─ DefaultHome.jsx
│  ├─ Favorite.jsx
│  ├─ MovieDetails.jsx
│  ├─ NotFound.jsx
│  ├─ Profile.jsx
│  └─ ...
├─ features/
│  ├─ movies/
│  │  └─ queries.js
│  └─ anime/
│     └─ queries.js
├─ pages/
│  ├─ Home.jsx
│  ├─ Search.jsx
│  └─ Details.jsx
├─ providers/
│  └─ QueryProvider.jsx
├─ redux/
│  ├─ featureSlice.js
│  └─ store.js
├─ routes/
│  └─ AppRoutes.jsx
├─ App.jsx
└─ main.jsx
```

## 10. Setup Instructions
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production build:
   ```bash
   npm run preview
   ```

## 11. API Routes
The app uses public APIs directly from the client:
- `https://api.tvmaze.com/search/shows?q={query}`
- `https://api.tvmaze.com/search/people?q={query}`
- `https://api.tvmaze.com/shows/{id}`
- `https://api.jikan.moe/v4/anime?q={query}`
- `https://api.jikan.moe/v4/anime/{id}`

## 12. What I Learned
- Frontend architecture matters as much as UI polish
- React Query makes async state much easier to manage
- Good loading and error states make the app feel more finished
- Separating routes, pages, components, and APIs makes the code easier to scale
- Clear honesty about demo auth is better than pretending a client-only setup is secure

## 13. Future Improvements
- Add a real backend auth system if production security is needed
- Add pagination or infinite scroll for larger result sets
- Add stronger error fallbacks and retry UI
- Expand favorites with sorting and categories
- Improve accessibility and keyboard navigation
