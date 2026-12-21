# Kanbee

Kanbee is a full-stack project and task management application. It lets a user
register, log in, organize projects, and manage the tasks inside each project.

Today the app includes authentication with rotating HTTP-only cookies, project
CRUD, task CRUD with status, priority, and due date, and a React frontend with
landing, auth, dashboard, projects, and project-tasks pages. Team features such
as membership, roles, assignment, and the Kanban board are planned in
[`ROADMAP.md`](ROADMAP.md).

## Planning and decisions

- [`ROADMAP.md`](ROADMAP.md) — milestones, order, and done-when criteria
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — architecture decisions and reasons
- [`docs/plan/M0-foundation.md`](docs/plan/M0-foundation.md) — M0 foundation plan
- [`docs/plan/M1-teams-and-roles.md`](docs/plan/M1-teams-and-roles.md) — M1 membership plan
- [`AGENTS.md`](AGENTS.md) — conventions and working rules

## Tech Stack

**Frontend**
- React 19
- TypeScript 7
- Vite 8
- Tailwind CSS v4
- react-router-dom 7
- Vitest 5 and oxlint

**Backend**
- Node.js (ES Modules, `node >=20`)
- Express 5
- MongoDB + Mongoose 8
- JWT authentication with HTTP-only cookies
- bcryptjs, Helmet, CORS, cookie-parser, express-rate-limit
- Tests: `node --test`, supertest, mongodb-memory-server

## Current features

- Auth: register, login, logout, refresh rotation, auth rate limit, origin check,
  HTTP-only cookies
- Projects: create, list, view, update, delete (owner-only)
- Tasks: create, list, view, update, delete with status, priority, and due date
- Frontend: landing page, login/register, protected dashboard, projects list,
  create project, project tasks page with create/edit/delete and inline status
  updates
- Backend tests for the main end-to-end flows and frontend service tests

Not yet implemented: members, roles, assignees, Kanban board and task ordering,
real dashboard data, seed script, CI, and project edit/delete UI. See
[`ROADMAP.md`](ROADMAP.md) for the full plan.

## Repository Layout

```
kanbee/
├── backend/      # Express API (ES Modules) + MongoDB
├── frontend/     # React + TypeScript + Vite + Tailwind CSS v4
├── docs/         # milestone plans and architecture decisions
├── ROADMAP.md
├── AGENTS.md
├── vercel.json   # Vercel build and /api rewrite to Render
└── README.md
```

The frontend and backend are independent packages, each with its own `package.json`
and `node_modules`.

## Getting Started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

The API listens on `http://localhost:5000` by default. Health check:
`GET /api/health`.

If no local MongoDB is running, start the repo-local development database in a
separate terminal before starting the API:

```bash
npm run db:dev
```

It listens on `mongodb://127.0.0.1:27017/kanbee` and keeps its data in
`backend/.mongo-data`. The API must use a MongoDB user that has read/write access
to the database named in `MONGODB_URI`; otherwise authentication requests fail
with an Atlas/MongoDB authorization error.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # optional, defaults to http://localhost:5000
npm run dev
```

The app runs on `http://localhost:5173` by default.

## Testing

Run each package's checks from its own directory:

```bash
# backend
cd backend
npm test

# frontend
cd frontend
npm run lint
npm test
npm run build
```

## Environment Variables

See `backend/.env.example` and `frontend/.env.example`.

Backend: `PORT`, `NODE_ENV`, `MONGODB_URI`, `JWT_ACCESS_SECRET`,
`JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_SECRET`, `JWT_REFRESH_EXPIRES_IN`,
`CLIENT_URL`, `DEV_DB_PORT`.

Frontend: `VITE_API_URL` (defaults to `http://localhost:5000` in development).

## Deployment Notes

- Backend (Render): set `NODE_ENV=production`, `MONGODB_URI` (Atlas), both JWT
  secrets, and `CLIENT_URL` to the exact Vercel origin (no trailing slash).
- Frontend (Vercel): leave `VITE_API_URL` empty in production. `vercel.json`
  rewrites `/api/:path*` to the Render API so cookies stay first-party.
- Set `CLIENT_URL` to the exact Vercel origin so CORS and the Origin check allow
  the frontend.
- Cross-site cookies: if the frontend and API are on different origins and
  `VITE_API_URL` points at Render directly, session cookies are third-party
  cookies. Safari (and some Chrome configurations) block these, which can break
  login. Keep the Vercel `/api` rewrite so cookies stay first-party.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in a user |
| POST | `/api/auth/refresh` | Rotate the refresh token and issue a new access token |
| POST | `/api/auth/logout` | Log out a user and clear session cookies |
| GET | `/api/auth/me` | Get the current user |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List the current user's projects |
| GET | `/api/projects/:projectId` | Get one project |
| PATCH | `/api/projects/:projectId` | Update a project |
| DELETE | `/api/projects/:projectId` | Delete a project and its tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/project/:projectId` | List tasks in a project |
| GET | `/api/tasks/:taskId` | Get one task |
| PATCH | `/api/tasks/:taskId` | Update a task |
| DELETE | `/api/tasks/:taskId` | Delete a task |
