# Kanbee Frontend

React + TypeScript + Vite + Tailwind CSS v4 frontend for Kanbee.

## Stack

- React 19
- TypeScript 7
- Vite 8
- Tailwind CSS v4 via `@tailwindcss/vite`
- react-router-dom 7
- Vitest 5 and oxlint

## Pages and routes

| Route | Page | Notes |
|---|---|---|
| `/` | Landing page | Public |
| `/login` | Login | Public; sets session cookies via API |
| `/register` | Register | Public |
| `/dashboard` | Dashboard | Protected; summary cards are placeholders |
| `/projects` | Projects list | Protected; create-project entry point |
| `/projects/new` | Create project | Protected |
| `/projects/:projectId` | Project tasks | Protected; create, edit, delete, and inline status updates |

Authentication state lives in `AuthContext` / `AuthProvider`. `ProtectedRoute`
redirects unauthenticated users to `/login`.

## Scripts

```bash
npm run dev      # Vite dev server, http://localhost:5173
npm run lint     # oxlint
npm test         # Vitest run
npm run build    # tsc -b && vite build
npm run preview  # preview the production build
npx tsc -b       # typecheck only
```

## Testing

Current tests use Vitest for service and utility behavior and cover the API
client refresh flow, API URL configuration, and task validation/services
(17 tests). React Testing Library, jsdom, and MSW are planned in M0.4 for
component tests.

## Environment

Copy `.env.example` to `.env` and adjust if needed:

```
VITE_API_URL=http://localhost:5000
```

In development, an empty or unset `VITE_API_URL` falls back to
`http://localhost:5000`. In production, leave it empty so the frontend uses the
same-origin `/api` path handled by the Vercel rewrite to the Render API; this
keeps session cookies first-party.
