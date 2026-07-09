/**
 * Scheduler worker.
 *
 * Polls the queue for posts whose runAt has passed and publishes them.
 * Run as a separate process:  npm run worker
 *
 * In production, prefer a durable queue + cron (e.g. a job runner or a
 * serverless scheduled function) over this in-process poller, and use the
 * same db layer backed by a real database so this process and the API share state.
 */
import "dotenv/config";
import { db } from "../lib/db.js";
import { publishToLinkedIn } from "../routes/linkedin.js";

const TICK_MS = 30_000; // check every 30s

async function tick() {
  db.reload(); // pick up posts scheduled by the API process
  const due = db.dueposts();
  if (due.length === 0) return;
  console.log(`[worker] ${due.length} post(s) due`);

  for (const post of due) {
    const user = db.getUser(post.userId);
    if (!user) {
      db.markPosted(post.id, false);
      console.warn(`[worker] no user for post ${post.id}, skipping`);
      continue;
    }
    try {
      await publishToLinkedIn(user, post.text);
      db.markPosted(post.id, true);
      console.log(`[worker] published post ${post.id}`);
    } catch (err) {
      db.markPosted(post.id, false);
      console.error(`[worker] failed post ${post.id}:`, err.message);
    }
  }
}

console.log("[worker] scheduler running, polling every", TICK_MS / 1000, "s");
setInterval(tick, TICK_MS);
tick();
