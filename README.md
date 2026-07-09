# LinkLayer

An AI-powered LinkedIn content agent — it finds post ideas from live news, drafts posts in your voice, generates hooks and branded flyers, and publishes or schedules them straight to LinkedIn.

Built as a full-stack clone of finallayer.com: a Next.js marketing site + product app on top of an Express backend.

## Demo

| Marketing site | Pricing |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Pricing](docs/screenshots/pricing.png) |

| Post Ideas feed | Generate |
|---|---|
| ![Post Ideas](docs/screenshots/post-ideas.png) | ![Generate](docs/screenshots/generate.png) |

| Drafts | Login |
|---|---|
| ![Drafts](docs/screenshots/drafts.png) | ![Login](docs/screenshots/login.png) |

## Features

- **Post Ideas** — live discovery feed aggregated from publisher RSS (TechCrunch, VentureBeat, Ars Technica, Wired); one click turns a headline into a draft
- **Generate** — AI-written posts, hooks (6 mechanisms), and topic ideas in four tones, via the Anthropic API or a local Claude Code CLI fallback (no API key needed in dev)
- **Live research** — pull latest news on any topic into your idea before drafting
- **Flyers & images** — generate a branded 1080×1080 quote card from your hook, or attach your own image; publishes as a real LinkedIn image post
- **Drafts & scheduling** — save drafts, schedule posts; a worker process publishes them on time
- **LinkedIn OAuth** — users connect once; tokens stay server-side

## Architecture

```
linklayer/
├── server/          Express backend (port 8787)
│   ├── routes/      generate (AI), linkedin (OAuth + publish), news, ideas
│   ├── lib/db.js    file-persisted store (data.json) — swap for a real DB in prod
│   └── scheduler/   worker that publishes scheduled posts
├── web/             Next.js 16 frontend (port 3000)
│   └── src/app/     marketing pages + /app product UI
├── brand/           logo & banner assets
└── deploy/          Caddyfile for HTTPS in production
```

The web app proxies `/api/*` and `/auth/*` to the backend (see `web/next.config.ts`), so everything is same-origin — no CORS headaches in dev or prod.

## Prerequisites (all operating systems)

| Requirement | Notes |
|---|---|
| **Node.js ≥ 18** | https://nodejs.org (LTS recommended) |
| **Git** | to clone the repo |
| **LinkedIn Developer app** | free — create at https://www.linkedin.com/developers/apps |
| **Anthropic API key** *(optional)* | https://console.anthropic.com — or skip it if you have [Claude Code](https://claude.com/claude-code) logged in locally (the server falls back to `claude -p`) |

## Setup

### 1. Clone

```bash
git clone https://github.com/drakeshnag-rjo/linklayer.git
cd linklayer
```

### 2. Configure the backend

Create `server/.env` from the template:

**macOS / Linux (bash/zsh):**
```bash
cp server/.env.example server/.env
```

**Windows (PowerShell):**
```powershell
Copy-Item server\.env.example server\.env
```

**Windows (cmd):**
```cmd
copy server\.env.example server\.env
```

Then edit `server/.env`:

```ini
ANTHROPIC_API_KEY=sk-ant-...        # optional — omit to use local Claude Code CLI
CLIENT_ORIGIN=http://localhost:3000
LINKEDIN_CLIENT_ID=...              # from your LinkedIn app's Auth tab
LINKEDIN_CLIENT_SECRET=...
LINKEDIN_REDIRECT_URI=http://localhost:3000/auth/linkedin/callback
LINKEDIN_SCOPES=openid profile w_member_social
```

In your **LinkedIn app** (developer portal):
- **Products tab**: add *Sign In with LinkedIn using OpenID Connect* and *Share on LinkedIn*
- **Auth tab → Authorized redirect URLs**: add exactly `http://localhost:3000/auth/linkedin/callback`

> ⚠️ Never commit `server/.env` or `server/data.json` — both are git-ignored. `.env` holds your keys; `data.json` holds users' LinkedIn access tokens.

### 3. Install & run

Open **two terminals** (three if you want scheduled publishing).

**Terminal 1 — backend** (same commands on Windows PowerShell/cmd, macOS, and Linux):
```bash
cd server
npm install
npm run dev          # → http://localhost:8787  (check /health)
```

**Terminal 2 — frontend:**
```bash
cd web
npm install
npm run dev          # → http://localhost:3000
```

**Terminal 3 — scheduler worker (optional):**
```bash
cd server
npm run worker       # publishes scheduled posts every 30s
```

### 4. Use it

1. Open http://localhost:3000 → **Get Started** → **Continue with LinkedIn**
2. Browse **Post Ideas**, hit ✨ on a headline, or write your own idea in **Generate**
3. **Publish Now**, save a **Draft**, or **Schedule** it

## OS-specific notes

**Windows**
- Use PowerShell or cmd; all `npm` commands are identical. The Claude CLI fallback shells out with `shell: true` on win32 — nothing to configure.
- If ports 3000/8787 are busy: `netstat -ano | findstr :3000` then `taskkill /PID <pid> /F`.

**macOS**
- If you hit a permissions error on global npm, don't `sudo` — use a Node version manager (`brew install nvm`).
- Ports busy: `lsof -i :3000` then `kill <pid>`.

**Linux**
- Everything works as-is on any distro with Node 18+. On minimal distros ensure `ca-certificates` is installed (the backend calls LinkedIn/Anthropic over HTTPS).
- Ports busy: `ss -ltnp | grep 3000` then `kill <pid>`.

## Production deployment

- Put a TLS proxy in front (a ready [Caddyfile](deploy/Caddyfile) is included) — LinkedIn requires **HTTPS** redirect URLs for non-localhost domains
- Set `CLIENT_ORIGIN` and `LINKEDIN_REDIRECT_URI` in `server/.env` to your domain, and register the new redirect URL in the LinkedIn portal
- Use a real `ANTHROPIC_API_KEY` (the Claude CLI fallback only works on a machine where Claude Code is logged in)
- Swap `server/lib/db.js` for a real database (the interface is designed for a drop-in replacement) and add token refresh — LinkedIn tokens expire in ~60 days

## License

See [LICENSE](LICENSE).
