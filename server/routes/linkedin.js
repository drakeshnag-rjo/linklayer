import { Router } from "express";
import crypto from "node:crypto";
import { db } from "../lib/db.js";

const router = Router();

const AUTH_URL = "https://www.linkedin.com/oauth/v2/authorization";
const TOKEN_URL = "https://www.linkedin.com/oauth/v2/accessToken";
const USERINFO_URL = "https://api.linkedin.com/v2/userinfo";
const POSTS_URL = "https://api.linkedin.com/v2/ugcPosts";

// In-memory state store for CSRF protection (swap for a session store in prod).
const pendingStates = new Set();

// Step 1: send the user to LinkedIn to authorize.
// GET /auth/linkedin
router.get("/auth/linkedin", (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  pendingStates.add(state);
  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.LINKEDIN_CLIENT_ID,
    redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
    state,
    scope: process.env.LINKEDIN_SCOPES,
  });
  res.redirect(`${AUTH_URL}?${params}`);
});

// Step 2: LinkedIn redirects back with a code. Exchange it for a token.
// GET /auth/linkedin/callback?code=...&state=...
router.get("/auth/linkedin/callback", async (req, res) => {
  const { code, state } = req.query;
  if (!code || !pendingStates.has(state)) {
    return res.status(400).send("Invalid or expired auth request. Start again.");
  }
  pendingStates.delete(state);

  try {
    const tokenRes = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
        client_id: process.env.LINKEDIN_CLIENT_ID,
        client_secret: process.env.LINKEDIN_CLIENT_SECRET,
      }),
    });
    if (!tokenRes.ok) throw new Error(await tokenRes.text());
    const token = await tokenRes.json(); // { access_token, expires_in, ... }

    // Identify the member so we know whose feed to post to.
    const meRes = await fetch(USERINFO_URL, {
      headers: { authorization: `Bearer ${token.access_token}` },
    });
    const me = await meRes.json(); // { sub, name, ... }

    const user = db.saveUser({
      linkedinSub: me.sub,
      name: me.name,
      accessToken: token.access_token,
      expiresAt: Date.now() + token.expires_in * 1000,
    });

    // Hand a lightweight session cookie back to the browser.
    res.cookie("gl_uid", user.id, { httpOnly: true, sameSite: "lax" });
    res.redirect(`${process.env.CLIENT_ORIGIN}/?connected=1`);
  } catch (err) {
    console.error("linkedin oauth failed:", err);
    res.status(502).send("Could not connect LinkedIn. Check your app credentials.");
  }
});

// Post now on the member's behalf.
// POST /api/publish  { text, image? }  — image is a data URL (data:image/png;base64,...)
router.post("/api/publish", async (req, res) => {
  const userId = req.cookies?.gl_uid;
  const user = db.getUser(userId);
  if (!user) return res.status(401).json({ error: "Connect LinkedIn first." });

  try {
    await publishToLinkedIn(user, req.body?.text || "", req.body?.image);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Publish failed." });
  }
});

// Upload an image to LinkedIn's asset store; returns the asset URN.
async function uploadImage(user, dataUrl) {
  const m = /^data:(image\/[\w+]+);base64,(.+)$/.exec(dataUrl);
  if (!m) throw new Error("image must be a base64 data URL");
  const [, mime, b64] = m;
  const buf = Buffer.from(b64, "base64");

  const reg = await fetch("https://api.linkedin.com/v2/assets?action=registerUpload", {
    method: "POST",
    headers: {
      authorization: `Bearer ${user.accessToken}`,
      "content-type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify({
      registerUploadRequest: {
        recipes: ["urn:li:digitalmediaRecipe:feedshare-image"],
        owner: `urn:li:person:${user.linkedinSub}`,
        serviceRelationships: [
          { relationshipType: "OWNER", identifier: "urn:li:userGeneratedContent" },
        ],
      },
    }),
  });
  if (!reg.ok) throw new Error(`linkedin_register_upload: ${reg.status} ${await reg.text()}`);
  const data = await reg.json();
  const uploadUrl =
    data.value.uploadMechanism["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]
      .uploadUrl;

  const up = await fetch(uploadUrl, {
    method: "PUT",
    headers: { authorization: `Bearer ${user.accessToken}`, "content-type": mime },
    body: buf,
  });
  if (!up.ok) throw new Error(`linkedin_upload: ${up.status} ${await up.text()}`);
  return data.value.asset;
}

// Shared publish helper (also used by the scheduler worker).
export async function publishToLinkedIn(user, text, imageDataUrl) {
  const media = imageDataUrl ? await uploadImage(user, imageDataUrl) : null;
  const body = {
    author: `urn:li:person:${user.linkedinSub}`,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text },
        shareMediaCategory: media ? "IMAGE" : "NONE",
        ...(media && {
          media: [{ status: "READY", media }],
        }),
      },
    },
    visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
  };
  const r = await fetch(POSTS_URL, {
    method: "POST",
    headers: {
      authorization: `Bearer ${user.accessToken}`,
      "content-type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`linkedin_publish: ${r.status} ${await r.text()}`);
  return r.json();
}

export default router;
