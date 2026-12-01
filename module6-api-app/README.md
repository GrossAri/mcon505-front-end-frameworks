# Module 6 — API-Connected React Application

MCON 505: Front-End Frameworks. A React + TypeScript + Vite app that fetches users from the JSONPlaceholder API and displays them as cards, deployed to Vercel.

**Live app:** https://module6-api-app.vercel.app

**API:** `GET https://jsonplaceholder.typicode.com/users`

## What it demonstrates

- **`useEffect` data fetching:** `loadUsers()` runs once on mount (empty dependency array `[]`)
- **TypeScript interfaces:** `User` types the API response; `UserCardProps` types the component props; state is typed with `useState<User[]>`
- **Loading, error and success states:** "Loading users..." while the request is in flight, "Unable to load users." if it fails (network error or non-OK HTTP status), and the user list on success
- **Rendering API data:** `users.map()` renders a reusable `UserCard` per user with `key={user.id}`
- **Summary:** "Total Users" updates automatically after the data loads
- **Deployment:** hosted on Vercel from the `module6-api-app` folder of the course repo

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

## Structure

```
src/
├── components/
│   └── UserCard.tsx
├── App.tsx
├── App.css
└── main.tsx
```

## Screenshots

See the `screenshots/` folder: loading state, loaded user data, browser DevTools with no errors, the live Vercel deployment, and the Vercel deploy-success page.
