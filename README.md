<!-- ============================== HEADER ============================== -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b7285,50:1c7ed6,100:5f3dc4&height=200&section=header&text=Project%20Change%20Desk&fontSize=46&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Frontend%20%C2%B7%20React%2018%20%2B%20Vite%20%C2%B7%20one%20app%2C%20every%20organisation&descAlignY=58&descSize=16" alt="Project Change Desk – Frontend" />
</p>

<p align="center">
  <a href="#-quick-start">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=2800&pause=900&color=1C7ED6&center=true&vCenter=true&width=720&lines=Upload+a+revised+brief+%F0%9F%93%84;See+exactly+what+changed+%F0%9F%94%8D;Approve+or+reject+with+a+comment+%E2%9C%85;Alerts+for+Marketing+%26+Sales+%F0%9F%94%94;Your+brand+colour%2C+no+code+change+%F0%9F%8E%A8" alt="Typing animation" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/React%20Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 6" />
  <img src="https://img.shields.io/badge/CSS-plain%2C%20no%20framework-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="Plain CSS" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Secrets%20in%20bundle-none-15803d?style=for-the-badge&logo=letsencrypt&logoColor=white" alt="No secrets in bundle" />
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-quick-start">Quick start</a> •
  <a href="#-screens">Screens</a> •
  <a href="#-how-it-works-sequence-diagrams">Sequence diagrams</a> •
  <a href="#-roles--what-each-one-sees">Roles</a> •
  <a href="#-design-system">Design</a> •
  <a href="#-deploy-on-vercel">Deploy</a> •
  <a href="#-troubleshooting">Troubleshooting</a>
</p>

<p align="center">
  <img src="docs/workflow.svg" width="100%" alt="Animated workflow: Upload → AI compare → Review → Approve → Alert" />
</p>

<p align="center"><b>🔗 Project repositories</b></p>
<p align="center">
  <a href="https://github.com/Aman-kumar-git12/FluteDev"><img src="https://img.shields.io/badge/Frontend-FluteDev%20(you%20are%20here)-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="Frontend repo: FluteDev" /></a>
  <a href="https://github.com/Aman-kumar-git12/FluteBackend"><img src="https://img.shields.io/badge/Backend-FluteBackend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Backend repo: FluteBackend" /></a>
  <a href="https://github.com/Aman-kumar-git12/FluteAgent/tree/main/Agent"><img src="https://img.shields.io/badge/Agent-FluteAgent-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Agent repo: FluteAgent" /></a>
</p>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 📌 Overview

This is the **web app** of Project Change Desk: the screens that designers, reviewers, Marketing and Sales
use every day. It talks only to the [Backend](https://github.com/Aman-kumar-git12/FluteBackend). The Backend calls the
[AI Agent](https://github.com/Aman-kumar-git12/FluteAgent/tree/main/Agent), so the browser **never** sees an AI key.

```mermaid
flowchart LR
    U["🧑‍💻 Browser<br/>React app"] -- "/api/* · httpOnly cookie" --> V["▲ Vercel<br/>static site + /api proxy"]
    V -- "rewrite /api/*" --> B["⚙️ Backend<br/>Express + MongoDB"]
    B -- "x-agent-key" --> A["🤖 Agent"]
    A --> G["✨ Google Gemini"]
```

### ✨ Highlights

| | |
|---|---|
| 🎨 **Branded per organisation** | The org's colour, logo and name come from its config. Every tint in the UI is derived from one `--brand` variable, so Alpha and Beta each look like their own product. |
| 🔍 **Clear change cards** | Old → new value, word-for-word evidence from both versions, affected departments, suggested action, confidence, and a yellow **Inferred / uncertain** label when the AI couldn't prove it. |
| ♻️ **Failure-friendly** | If the AI times out, the run shows as *FAILED* with a **Retry** button. Uploaded versions are never lost. Comparing the same pair twice reuses the result at no extra AI cost. |
| 🔔 **Live alert badge** | An unread-count badge in the nav, refreshed every 30 s and right after any approval or "mark read". |
| 🔐 **No tokens in JavaScript** | The session is an `httpOnly` cookie. A `401` anywhere signs the user out cleanly. |
| 📱 **Responsive & calm motion** | Works down to phone width. Content fades in gently, and all motion is turned off for users who set *reduce motion*. |
| 🪶 **Tiny dependency list** | Only `react`, `react-dom` and `react-router-dom` at runtime. |

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🧰 Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,js,css,html,vercel,git,github&perline=8" alt="Tech icons" />
</p>

| Concern | Choice | Why |
|---|---|---|
| UI | React 18 (function components + hooks) | Small, well known, no build-time magic |
| Build / dev server | Vite 5 | Instant reloads, and a built-in proxy so the cookie is same-origin in dev |
| Routing | React Router 6 (nested layout + protected routes) | One `Layout` with the nav wraps every signed-in page |
| State | `AuthContext` + a tiny `useAsync` hook | No Redux needed: the server is the source of truth |
| Styling | One plain CSS file with design tokens | Branding is a single CSS variable, set at runtime |
| HTTP | `fetch` wrapper in `api/client.js` | Cookies, JSON errors and 401 sign-out handled in one place |

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🚀 Quick start

> [!NOTE]
> The Backend must be running on `http://localhost:4000` (see [Backend quick start](https://github.com/Aman-kumar-git12/FluteBackend#-quick-start)).
> For real AI comparisons, run the Agent too. Otherwise the Agent can use `AI_PROVIDER=rules`.

```bash
cd Frontend
npm install
cp .env.example .env     # the defaults work for local dev
npm run dev              # ➜ http://localhost:5173
```

In dev, leave `VITE_API_URL` **empty**. Vite forwards every `/api` call to the Backend, so the session cookie is same-origin.

### 📜 Scripts

| Command | What it does |
|---|---|
| `npm run dev` | 🔥 Dev server on `:5173` with hot reload and the `/api` proxy |
| `npm run build` | 📦 Production build into `dist/` (static files) |
| `npm run preview` | 👀 Serves `dist/` locally to check the build |

### 🧪 Try it in 2 minutes

1. 🔑 Sign in as `designer@beta.test` (demo password from the Backend seed).
2. 📂 Open **Maple Court** and upload [`beta_project_b_v1.pdf`](https://github.com/Aman-kumar-git12/FluteBackend/blob/main/sample-data/beta_project_b_v1.pdf), then [`beta_project_b_v2.pdf`](https://github.com/Aman-kumar-git12/FluteBackend/blob/main/sample-data/beta_project_b_v2.pdf).
3. 🤖 Under **AI comparison**, compare the two new versions. About 8 changes appear as *Pending*.
4. 🧑‍⚖️ Sign out, sign in as `reviewer@beta.test`, open **Pending review** and approve one with a comment.
5. 🔔 The approved value moves into the project's **current values**, the **Approved feed** and the department **Alerts**.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🔐 Environment variables

| Name | Purpose |
|---|---|
| `VITE_API_URL` | Backend address only, no path. Leave **empty** for the dev proxy or the Vercel `/api` proxy. The app adds `/api` itself (and strips a trailing `/api` if you write one). |
| `VITE_DEV_API_PROXY` | Dev only: where Vite forwards `/api` (default `http://localhost:4000`). |

> [!WARNING]
> Everything prefixed `VITE_` ends up **inside the browser bundle**, readable by anyone.
> Never put an API key or secret here. The Gemini key lives only in the Agent service.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🖥️ Screens

| | Route | Who | What you can do |
|:---:|---|---|---|
| 🔑 | `/login` | everyone | Sign in. A pending account is told it is *waiting for approval by a reviewer*. |
| 📝 | `/signup` | everyone | **Join a company** with its code (starts *pending*), or **register a company** as owner/manager (signed in straight away, lands on *Team*). |
| 📂 | `/projects` | all roles | The organisation's projects with version count, pending count and approved values. Create a project. |
| 🏗️ | `/projects/:id` | all roles | Current approved values · version history (view the text) · **upload** · **AI comparison** with retry · changes with a status filter |
| 🧐 | `/review` | reviewer decides, designer views | Every pending change as a card, with Approve / Reject and a comment |
| 🔎 | `/changes/:id` | all roles\* | One change plus its full decision history |
| 📰 | `/feed` | all roles | Approved changes, filtered by project and department |
| 🔔 | `/alerts` | all roles | Department alerts: unread filter, mark one or all as read |
| 👥 | `/team` | approvers: reviewer, manager, owner | Company join code (show / rotate), activate new members, change roles |
| ⚙️ | `/settings` | owner (🔸 see roles) | Company name, brand colour, tagline, logo, approving role, "comment required" |

\* Marketing and Sales only ever see **approved** changes. The Backend enforces this.

### 🧩 Anatomy of a change card

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Entrance facade                         [Inferred / uncertain] [PENDING]│
│                                                                      │
│  OLD VALUE                 →   NEW VALUE                              │
│  ┌──────────────┐             ┌──────────────────────────────────┐   │
│  │ brick        │             │ exposed brick with timber louvres│   │
│  └──────────────┘             └──────────────────────────────────┘   │
│                                                                      │
│  Evidence – previous version    │  Evidence – new version             │
│  "Entrance facade: brick"       │  "Entrance facade: exposed brick…" │
│                                                                      │
│  Affected: [Marketing]   Suggested action: Update renders…   Conf 95% │
│  ┌ Comment (optional) ───────────────────────────────┐               │
│  └───────────────────────────────────────────────────┘               │
│  [ Approve ]  [ Reject ]                                             │
└──────────────────────────────────────────────────────────────────────┘
```

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🔄 How it works (sequence diagrams)

### 1️⃣ Opening the app & staying signed in

```mermaid
sequenceDiagram
    autonumber
    actor U as 🧑‍💻 User
    participant APP as ⚛️ React app
    participant AC as 🔐 AuthContext
    participant API as 📡 api/client.js
    participant BE as ⚙️ Backend

    U->>APP: opens any URL
    APP->>AC: mount AuthProvider
    AC->>API: me()
    API->>BE: GET /api/auth/me (cookie sent automatically)
    alt valid session
        BE-->>API: 200 { user, organization, capabilities }
        API-->>AC: data
        AC->>AC: applyBranding() → set --brand colour + tab title
        AC-->>APP: user ready → ProtectedRoute renders Layout + page
    else no session / expired
        BE-->>API: 401
        AC-->>APP: user = null
        APP-->>U: redirect to /login (remembers the page you wanted)
    end
    Note over API,AC: Later, any 401 from a non-auth call fires onUnauthorized() → signed out everywhere
```

### 2️⃣ Designer: upload a version and run the AI comparison

```mermaid
sequenceDiagram
    autonumber
    actor D as 👷 Designer
    participant PP as 🏗️ ProjectPage
    participant BE as ⚙️ Backend
    participant AG as 🤖 Agent + Gemini

    D->>PP: choose beta_project_b_v2.pdf
    PP->>PP: validateUploadFile() → .txt/.pdf, not empty, ≤ 2 MB
    PP->>BE: POST /projects/:id/versions (multipart)
    BE-->>PP: { version: { versionNumber: 2 } }
    PP-->>D: ✅ "Saved as version 2." · version list reloads

    D->>PP: Compare v1 with v2
    PP->>BE: POST /projects/:id/comparisons { fromVersion: 1, toVersion: 2 }
    alt pair already compared
        BE-->>PP: { reused: true, run }
        PP-->>D: ℹ️ "Already compared, showing existing result (no extra AI cost)"
    else new comparison
        BE->>AG: POST /v1/compare (old text, new text)
        alt AI answers in time
            AG-->>BE: changes[]
            BE-->>PP: { run: { status: DONE, changeCount: 8 } }
            PP-->>D: ✅ "AI comparison finished: 8 change(s) sent for review"
        else timeout / bad output / Agent down
            AG--xBE: error
            BE-->>PP: 502 { error, run: { status: FAILED } }
            PP-->>D: ⚠️ "…Your versions are safe. You can retry." + [Retry]
            D->>PP: click Retry
            PP->>BE: POST /comparisons/:runId/retry
        end
    end
    PP->>PP: reload runs + changes list
```

### 3️⃣ Reviewer: approve a change → alerts reach Marketing & Sales

```mermaid
sequenceDiagram
    autonumber
    actor R as 🧑‍⚖️ Reviewer
    participant RF as ✍️ ReviewForm
    participant BE as ⚙️ Backend
    participant NAV as 🧭 Layout (nav badge)
    actor M as 📣 Marketing user

    R->>RF: writes comment, clicks Approve
    RF->>RF: org requires a comment? → block empty comment
    RF->>BE: POST /changes/:id/decision { APPROVE, comment }
    BE->>BE: transaction: Decision + change APPROVED +<br/>project current values + one Alert per department
    BE-->>RF: 200
    RF->>NAV: window event "alerts-changed"
    NAV->>BE: GET /alerts?unread=true
    RF-->>R: card leaves the pending list

    loop every 30 s
        M->>BE: (Layout) GET /alerts?unread=true
        BE-->>M: { unreadCount: 1 } → 🔔 badge shows 1
    end
    M->>BE: open /alerts → PATCH /alerts/:id/read
```

### 4️⃣ Getting in: join a company vs. register one

```mermaid
sequenceDiagram
    autonumber
    actor E as 👤 Employee
    actor O as 👑 Owner / Manager
    participant SP as 📝 SignupPage
    participant BE as ⚙️ Backend
    actor RV as 🧑‍⚖️ Reviewer / Manager

    rect rgba(28,126,214,0.08)
    E->>SP: "Join a company" + company code
    SP->>BE: POST /auth/signup
    BE-->>SP: account PENDING
    SP-->>E: → /login with email pre-filled + "wait for approval" notice
    RV->>BE: Team page → PATCH /users/:id { status: ACTIVE }
    E->>BE: POST /auth/login ✅
    end

    rect rgba(95,61,196,0.08)
    O->>SP: "Register a company" (no code)
    SP->>BE: POST /auth/register-company
    BE-->>SP: signed in (cookie set)
    SP-->>O: → /team to share the new join code
    end
```

### 🧠 Component tree

```mermaid
flowchart TD
    M["main.jsx<br/>BrowserRouter"] --> AP["AuthProvider<br/>session · branding · can.*"]
    AP --> APP["App.jsx routes"]
    APP --> L["/login · /signup<br/>(public)"]
    APP --> PR["ProtectedRoute<br/>redirects if signed out"]
    PR --> LY["Layout<br/>nav · alert badge · user menu"]
    LY --> P1["ProjectsPage"]
    LY --> P2["ProjectPage<br/>Versions · Upload · Comparisons · Changes"]
    LY --> P3["ReviewPage → ChangeCard + ReviewForm"]
    LY --> P4["ChangeDetailPage"]
    LY --> P5["FeedPage · AlertsPage"]
    LY --> P6["TeamPage · SettingsPage"]
    P2 & P3 & P5 -.-> UA["useAsync()<br/>loading · error · reload"]
    UA -.-> EP["api/endpoints.js<br/>one function per endpoint"]
    EP -.-> CL["api/client.js<br/>fetch · cookies · 401"]
```

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 👥 Roles & what each one sees

| Feature | 👷 Designer | 🧑‍⚖️ Reviewer | 📣 Marketing | 💼 Sales | 🧑‍💼 Manager | 👑 Owner |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| View projects & approved values | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Upload versions | ✅ | — | — | — | — | — |
| Run / retry AI comparison | ✅ | — | — | — | — | — |
| See pending changes | ✅ (read-only) | ✅ | — | — | ✅ | ✅ |
| Approve / reject | — | ✅ ⚙️ | — | — | ✅ | ✅ |
| Team (join code, activate, roles) | — | ✅ ⚙️ | — | — | ✅ | ✅ |
| Company settings & branding | — | — | — | — | 🔸 | ✅ |

⚙️ = when Reviewer is the organisation's **approving role** (the default; the owner can change it in Settings). Managers and owners can always approve.
🔸 = a manager gets owner rights only when the company has no active owner (for example, a company a manager registered).

> [!IMPORTANT]
> Hiding buttons is for convenience only ([`utils/roles.js`](src/utils/roles.js)). The Backend checks every rule
> again (403 / 404), so typing a URL or calling the API directly can't get around it.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🎨 Design system

All styles live in [`src/styles.css`](src/styles.css): one file, design tokens at the top.

| Token | Value | Used for |
|---|---|---|
| `--brand` | org colour (default ![#0b7285](https://img.shields.io/badge/-%230b7285-0b7285?style=flat-square)) | buttons, links, active nav, focus rings |
| `--brand-600 / -100 / -50` | `color-mix()` of `--brand` | hover, tinted backgrounds, so every org gets a matching palette |
| `--green` ![#15803d](https://img.shields.io/badge/-%2315803d-15803d?style=flat-square) | approved | status badges, Approve button |
| `--red` ![#b42318](https://img.shields.io/badge/-%23b42318-b42318?style=flat-square) | rejected / errors | Reject button, error banners |
| `--amber` ![#b54708](https://img.shields.io/badge/-%23b54708-b54708?style=flat-square) | inferred / uncertain | the warning label on unproven changes |
| `--blue` ![#175cd3](https://img.shields.io/badge/-%23175cd3-175cd3?style=flat-square) | departments | Marketing / Sales chips |

```mermaid
flowchart LR
    S["⚙️ Settings page<br/>owner picks a colour"] --> BE["PATCH /org"]
    BE --> R["refresh() → /auth/me"]
    R --> AB["applyBranding()"]
    AB --> CSS[":root --brand = new colour"]
    CSS --> T["color-mix() → hover, tints, rings<br/>whole UI re-themes instantly"]
```

**Motion & accessibility**

- 🌊 Page content fades and rises in (`@keyframes rise`, 0.35 s, custom easing).
- 🧘 `prefers-reduced-motion: reduce` turns **every** animation and transition off.
- ⌨️ Real `<button>`, `<label>` and `<table>` elements, so the keyboard and screen readers work by default.
- 📱 Layout breakpoints at 860 px and 700 px. Forms stack into one column on phones.
- 💬 Every async action shows a busy label (*Uploading…*, *Approving…*) and a clear error or success banner.

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## ▲ Deploy on Vercel

```mermaid
flowchart LR
    GH["🐙 GitHub push"] --> VB["▲ Vercel build<br/>root: Frontend · preset: Vite"]
    VB --> SITE["🌐 your-app.vercel.app"]
    SITE -- "/api/*" --> RW["vercel.json rewrite"]
    RW --> BE["⚙️ flutebackend.onrender.com/api/*"]
    SITE -- "any other path" --> IDX["index.html<br/>(SPA refresh works)"]
```

[`vercel.json`](vercel.json) forwards every `/api/*` request to the Backend, so the browser only ever talks to the
Vercel site. The login cookie is then **first-party**, which Safari and iOS do not block. Every other path goes
to `index.html`, so refreshing `/projects/123` works.

1. In `vercel.json`, the `/api` destination points at the Backend host (currently `flutebackend.onrender.com`). Change it if your Backend lives elsewhere.
2. In Vercel, set **Root Directory** to `Frontend` and keep the **Vite** preset.
3. Leave `VITE_API_URL` **empty** (or unset): the app calls `/api` on its own site.
4. On the Backend host, set:
   - `CLIENT_ORIGIN=https://<your-app>.vercel.app`
   - `COOKIE_SECURE=true`
   - `NODE_ENV=production`
   - `TRUST_PROXY=2` (Vercel plus the host's load balancer, so login rate limits see each visitor's real IP)

> **Live app:** _add the Vercel URL here_ · **API:** `https://flutebackend.onrender.com/api/health`

<details>
<summary>🔀 Without the proxy (direct calls)</summary>

Set `VITE_API_URL` to the Backend address only (writing `/api` on the end does no harm; the app removes it).
This works in Chrome, but Safari blocks the cross-site cookie by default, so the proxy is recommended.
</details>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 🩺 Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| 🔁 Signed in, then bounced back to `/login` | Cookie not stored (cross-site in Safari, or `COOKIE_SECURE` on plain http) | Use the Vercel `/api` proxy; set `COOKIE_SECURE=true` only behind HTTPS |
| 🚫 *Cannot reach the server* | Backend asleep (Render free tier) or wrong `vercel.json` host | Open `/api/health` once to wake it, then retry |
| ❌ CORS error in the console | `CLIENT_ORIGIN` on the Backend doesn't match the site URL | Set it to the exact `https://…vercel.app` origin |
| 🔗 `/api/api/...` in the network tab | Old build with `/api` in `VITE_API_URL` | Rebuild: the client now strips it |
| ⚠️ Comparison FAILED | AI timeout or quota (see the Agent logs) | Click **Retry**. Your versions are safe |
| 🔄 404 when refreshing a page | SPA rewrite missing | Keep the `/(.*) → /index.html` rewrite in `vercel.json` |

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## 📂 Project structure

```text
Frontend/
├── docs/workflow.svg        # animated banner used in this README
├── index.html
├── vercel.json              # /api proxy + SPA fallback
├── vite.config.js           # dev proxy /api → :4000
└── src/
    ├── main.jsx             # BrowserRouter + AuthProvider
    ├── App.jsx              # routes (public + protected)
    ├── styles.css           # design tokens, components, motion, breakpoints
    ├── api/
    │   ├── client.js        # fetch wrapper: cookies, JSON errors, 401 → sign-out
    │   └── endpoints.js     # one function per Backend endpoint
    ├── context/AuthContext.jsx  # session, branding, permissions (can.*)
    ├── hooks/useAsync.js    # loading / error / reload, ignores stale responses
    ├── components/          # Layout, ProtectedRoute, ChangeCard, ReviewForm, ui (badges, banners, shells)
    ├── pages/               # one file per screen
    └── utils/               # roles.js (permissions), format.js (dates, sizes, file checks)
```

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider" />

## ⚠️ Known limitations

- 🔔 Alerts use 30-second polling, not websockets: simple and reliable, but up to 30 s late.
- 🧪 No automated UI tests yet. The business rules are covered by the Backend and Agent test suites.
- 🌍 English only. Dates use the browser's locale.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:5f3dc4,50:1c7ed6,100:0b7285&height=110&section=footer" alt="footer" />
</p>
