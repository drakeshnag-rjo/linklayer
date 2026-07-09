# Ghostline — full setup (frontend + backend)

You now have a deployable shape: a React frontend, a backend that keeps your model key private, LinkedIn OAuth, and a scheduler worker.

```
ghostline/
├─ src/Ghostline.jsx        # the app (frontend)
├─ README.md · LICENSE
└─ server/
   ├─ index.js              # Express app, wires everything
   ├─ routes/generate.js    # POST /api/generate  (model key lives here)
   ├─ routes/linkedin.js    # OAuth + publish
   ├─ scheduler/worker.js   # fires queued posts
   ├─ lib/db.js             # swappable data layer (in-memory reference)
   ├─ package.json · .env.example
```

## 1. Run the backend

```bash
cd server
cp .env.example .env      # then fill in your keys
npm install
npm run dev               # http://localhost:8787
npm run worker            # (separate terminal) runs the scheduler
```

## 2. Point the frontend at the backend

In `Ghostline.jsx`, replace the demo `askClaude()` (which calls the model directly)
with a call to your own route — the key never touches the browser:

```js
async function askClaude(system, user, mode, tone) {
  const res = await fetch("http://localhost:8787/api/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ mode, idea: user, tone }),
  });
  if (!res.ok) throw new Error("The agent couldn't reach the model. Try again.");
  const data = await res.json();
  return data;   // { text, hook }  for posts  ·  { items }  for hooks/ideas
}
```

Then in `run()`, read `data.text` / `data.hook` for posts and `data.items` for
hooks/ideas instead of parsing JSON on the client. Save drafts and schedule
via `POST /api/drafts` and `POST /api/schedule`.

## 3. Connect LinkedIn

1. Create an app at the LinkedIn developer portal and request the
   `w_member_social` product (needed to post on a member's behalf).
2. Put the client ID/secret and redirect URI in `.env`.
3. Add a "Connect LinkedIn" button in the UI that links to `/auth/linkedin`.
   After the callback, the browser holds a session cookie and can publish.

## 4. Before you go to production

- **Swap `lib/db.js`** for a real database (Postgres, Supabase, etc.). The API
  and the worker must share the same store, so the worker sees scheduled posts.
- **Refresh tokens.** LinkedIn access tokens expire — store the refresh token and
  renew before publishing.
- **Sessions.** Replace the cookie/`Set`-based CSRF state with a real session store.
- **Rate limits + retries** on the publish path, and respect LinkedIn's API terms.

## Deploy

Frontend → any static host. Backend + worker → any Node host. Keep
`ANTHROPIC_API_KEY` and `LINKEDIN_CLIENT_SECRET` server-side only.
