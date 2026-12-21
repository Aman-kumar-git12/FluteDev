# Project Change Desk – Frontend

React 18 + Vite + React Router. Plain CSS, with the organisation's brand colour applied from its config.

## Run locally

```bash
cd Frontend
npm install
cp .env.example .env     # defaults work for local dev
npm run dev              # http://localhost:5173  (Backend must run on :4000)
```

In dev, leave `VITE_API_URL` empty: Vite forwards API calls to the Backend, so the session cookie is same-origin.

Production build: `npm run build` creates `dist/` (static files). Set `VITE_API_URL` to the Backend
address only (e.g. `https://pcd-backend.example.com`, no `/api`; the app adds it), add this site to the Backend's `CLIENT_ORIGIN`, and set `COOKIE_SECURE=true` on the Backend.

## Environment variables

| Name | Purpose |
|---|---|
| `VITE_API_URL` | Backend address only, no path (empty = same origin / dev proxy); the app adds `/api` |
| `VITE_DEV_API_PROXY` | dev only: where Vite forwards API calls (default `http://localhost:4000`) |

Everything prefixed `VITE_` ends up in the browser bundle, so **no secrets ever go here**. The AI key
lives only in the Agent service, and the session is an httpOnly cookie that JavaScript cannot read.

## Screens

| Route | Who | What |
|---|---|---|
| `/login`, `/signup` | everyone | sign in; join with a company code (needs reviewer activation) |
| `/projects` | all roles | organisation's projects: version count, pending count, approved values |
| `/projects/:id` | all roles | current approved values; version history (view text); upload (designer); run AI comparison and retry failed runs (designer); changes with status filter |
| `/review` | reviewer (decide), designer (view) | pending changes with old/new values, evidence, departments, inferred label; approve/reject with comment |
| `/changes/:id` | all roles* | one change plus its decision history |
| `/feed` | all roles | approved changes, filter by project / department |
| `/alerts` | all roles | department alerts, unread badge in the nav, mark read |
| `/team` | reviewer | company join code, activate new members, set roles |

\* Marketing/Sales only ever see approved changes. The Backend enforces this.

Hiding buttons by role is only for convenience: every rule is enforced again by the Backend
(403/404), so a direct URL or API call cannot bypass it.

## Structure

```
src/
  api/client.js        fetch wrapper (cookies, errors, 401 -> sign-out)
  api/endpoints.js     one function per Backend endpoint
  context/AuthContext  session, organisation branding, role permissions
  hooks/useAsync.js    loading / error / reload for data fetching
  components/          Layout (nav, alert badge), ChangeCard, ReviewForm, UI bits
  pages/               one file per screen
  utils/               role permissions, formatting, client-side file checks
```
