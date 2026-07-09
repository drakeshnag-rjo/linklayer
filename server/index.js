import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { db } from "./lib/db.js";
import generate from "./routes/generate.js";
import linkedin from "./routes/linkedin.js";
import news from "./routes/news.js";
import ideas from "./routes/ideas.js";

const app = express();

app.use(express.json({ limit: "8mb" })); // room for base64 post images
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.get("/health", (_req, res) => res.json({ ok: true }));

// AI generation (model key stays here)
app.use("/api", generate);

// Live research: latest news headlines (no auth or API key needed)
app.use("/api", news);

// Post Ideas discovery feed (aggregated publisher RSS)
app.use("/api", ideas);

// LinkedIn OAuth + publish
app.use("/", linkedin);

// --- drafts ---
app.get("/api/drafts", (req, res) => {
  const uid = req.cookies?.gl_uid;
  if (!uid) return res.status(401).json({ error: "Not signed in." });
  res.json({ drafts: db.listDrafts(uid) });
});

app.post("/api/drafts", (req, res) => {
  const uid = req.cookies?.gl_uid;
  if (!uid) return res.status(401).json({ error: "Not signed in." });
  const { text, hook } = req.body || {};
  if (!text) return res.status(400).json({ error: "text is required" });
  res.json({ draft: db.addDraft(uid, { text, hook }) });
});

// --- schedule ---  { text, runAt: <ms epoch> }
app.post("/api/schedule", (req, res) => {
  const uid = req.cookies?.gl_uid;
  if (!uid) return res.status(401).json({ error: "Not signed in." });
  const { text, runAt } = req.body || {};
  if (!text || !runAt) return res.status(400).json({ error: "text and runAt are required" });
  res.json({ post: db.schedule(uid, { text, runAt: Number(runAt) }) });
});

const port = process.env.PORT || 8787;
app.listen(port, () => console.log(`Ghostline server on http://localhost:${port}`));
