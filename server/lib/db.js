/**
 * Reference data layer — Maps persisted to a JSON file so sessions, drafts,
 * and the schedule queue survive server restarts.
 * Swap these functions for real queries (Postgres, Supabase, etc.) in production.
 * The rest of the server only depends on this interface.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DATA_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data.json");

const users = new Map();     // userId -> { id, linkedinSub, name, accessToken, expiresAt }
const drafts = new Map();    // draftId -> { id, userId, text, hook, createdAt }
const queue = new Map();     // postId  -> { id, userId, text, runAt, status }

let seq = 1;

function load() {
  try {
    const raw = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    users.clear();
    drafts.clear();
    queue.clear();
    for (const u of raw.users || []) users.set(u.id, u);
    for (const d of raw.drafts || []) drafts.set(d.id, d);
    for (const p of raw.queue || []) queue.set(p.id, p);
    seq = raw.seq || 1;
  } catch {
    // first run — no data file yet
  }
}
load();

let saveTimer = null;
function persist() {
  // Debounce writes; losing <1s of changes on a crash is acceptable here.
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const raw = {
      seq,
      users: [...users.values()],
      drafts: [...drafts.values()],
      queue: [...queue.values()],
    };
    fs.writeFile(DATA_FILE, JSON.stringify(raw, null, 2), (err) => {
      if (err) console.error("db persist failed:", err);
    });
  }, 250);
}

const id = () => {
  const v = String(seq++);
  persist();
  return v;
};

export const db = {
  // Re-read state from disk (used by the worker process to pick up posts
  // scheduled by the API process).
  reload: load,

  // --- users / tokens ---
  saveUser(u) {
    const existing = [...users.values()].find((x) => x.linkedinSub === u.linkedinSub);
    const record = { id: existing?.id ?? id(), ...existing, ...u };
    users.set(record.id, record);
    persist();
    return record;
  },
  getUser(userId) {
    return users.get(userId) || null;
  },

  // --- drafts ---
  addDraft(userId, { text, hook }) {
    const d = { id: id(), userId, text, hook, createdAt: Date.now() };
    drafts.set(d.id, d);
    persist();
    return d;
  },
  listDrafts(userId) {
    return [...drafts.values()].filter((d) => d.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
  },

  // --- scheduled queue ---
  schedule(userId, { text, runAt }) {
    const p = { id: id(), userId, text, runAt, status: "queued" };
    queue.set(p.id, p);
    persist();
    return p;
  },
  dueposts(now = Date.now()) {
    return [...queue.values()].filter((p) => p.status === "queued" && p.runAt <= now);
  },
  markPosted(postId, ok) {
    const p = queue.get(postId);
    if (p) p.status = ok ? "posted" : "failed";
    persist();
    return p;
  },
};
