# LinkLayer

A FinalLayer-style AI LinkedIn content agent: marketing site + app UI (Next.js) on top of the Ghostline Express backend.

## Structure

- `server/` — Express backend (port 8787): Claude-powered generation, LinkedIn OAuth + publish, drafts, scheduler worker. See `server/SETUP.md`.
- `web/` — Next.js 16 frontend (port 3000): marketing site (`/`, `/features`, `/solutions/*`, `/pricing`, `/resources`, `/login`) and logged-in app (`/app`, `/app/drafts`, `/app/schedule`).

## Run

```bash
# 1. Backend — configure server/.env first (ANTHROPIC_API_KEY, LINKEDIN_* creds)
cd server && npm install && npm run dev        # http://localhost:8787
npm run worker                                  # optional: publishes scheduled posts

# 2. Frontend
cd web && npm install && npm run dev            # http://localhost:3000
```

The web app proxies `/api/*` and `/auth/*` to the backend (see `web/next.config.ts`), so login and API calls all go through the site's own origin — no CORS, works on any domain.

## Production (linklayer.yyuyy.com)

1. Point DNS for `linklayer.yyuyy.com` at your host; serve the Next.js app there (with `BACKEND_URL` env pointing at the Express server).
2. In `server/.env` set `CLIENT_ORIGIN=https://linklayer.yyuyy.com` and `LINKEDIN_REDIRECT_URI=https://linklayer.yyuyy.com/auth/linkedin/callback`.
3. In the LinkedIn developer app (Auth tab), register that exact redirect URL and enable the "Sign In with LinkedIn using OpenID Connect" and "Share on LinkedIn" products.
4. Put the real `LINKEDIN_CLIENT_ID` / `LINKEDIN_CLIENT_SECRET` / `ANTHROPIC_API_KEY` in `server/.env`.

Note: the backend datastore is in-memory — users, drafts, and the schedule queue reset on server restart.
