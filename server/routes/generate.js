import { Router } from "express";
import { execFile } from "node:child_process";

const router = Router();

// True when no real API key is configured — fall back to the local Claude
// Code CLI (`claude -p`), which uses the machine's existing Claude login.
// Dev-only convenience: works only where someone is logged into Claude Code.
const hasApiKey = () =>
  !!process.env.ANTHROPIC_API_KEY &&
  !process.env.ANTHROPIC_API_KEY.includes("your-key");

const SYSTEM = {
  post: (tone) =>
    `You are an elite LinkedIn ghostwriter whose clients include Fortune 500 executives and top founders. Write ONE finished LinkedIn post in a ${tone} voice based on the user's idea.

Structure:
- Line 1: a hook that creates a curiosity gap or challenges an assumption — under 12 words, its own paragraph. Never a question cliché ("Ever wondered...?") or announcement ("I'm excited to...").
- Body: 5-9 short paragraphs, most 1-2 lines. Build one clear argument or story arc: tension → insight → payoff. Use a concrete example, number, or moment — not abstractions.
- Optional: one tight 3-4 item list if it genuinely earns its place (each item a sharp phrase, not a sentence).
- Ending: one line that lands the point or invites a real opinion. Not "Thoughts?".

Voice rules:
- Sound like a sharp practitioner talking to peers — confident, specific, zero corporate filler.
- Banned: "game-changer", "unlock", "leverage", "in today's fast-paced world", "delve", "furthermore", "It's not about X, it's about Y" more than once, rocket/fire emoji, motivational-poster platitudes.
- No emojis unless the tone is casual or witty, and then at most one.
- No hashtags.
- 120-220 words. Every sentence must earn its spot.

Return only the post text, nothing else.`,
  hooks: (tone) =>
    `You are an elite LinkedIn ghostwriter known for first lines that stop the scroll. Given the idea, write 6 distinct opening lines in a ${tone} voice.

Rules for each hook: under 14 words; creates a curiosity gap, states a contrarian claim, opens a story mid-action, or drops a surprising number. No questions starting with "Ever", no "I'm excited", no emojis, no hashtags. Each of the 6 must use a different mechanism — don't write six variations of one hook.

Return ONLY a JSON array of 6 strings. No prose, no markdown.`,
  ideas: () =>
    `You are a LinkedIn content strategist for top creators. Given the person's niche/topic, return 6 post ideas worth writing this week.

Each idea must be: specific enough to start writing immediately (an angle + a claim, not a topic); grounded in a real tension, mistake, contrarian take, or lesson in that niche; one sentence. Mix formats across the 6: personal story, contrarian opinion, tactical how-to, myth-busting, observation about a current shift, hard-won lesson.

Return ONLY a JSON array of 6 strings. No prose, no markdown.`,
};

function callClaudeCli(system, user) {
  return new Promise((resolve, reject) => {
    // Prompt goes via stdin to avoid Windows argv quoting issues.
    const child = execFile(
      "claude",
      ["-p"],
      { timeout: 120_000, shell: process.platform === "win32", maxBuffer: 1024 * 1024 },
      (err, stdout, stderr) => {
        if (err) return reject(new Error(`claude_cli: ${err.message} ${stderr || ""}`.slice(0, 300)));
        resolve(stdout.trim());
      }
    );
    child.stdin.end(`<instructions>\n${system}\n</instructions>\n\n${user}`);
  });
}

async function callModel(system, user) {
  if (!hasApiKey()) return callClaudeCli(system, user);
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.MODEL || "claude-sonnet-4-6",
      max_tokens: 1000,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`model_error: ${res.status} ${detail.slice(0, 200)}`);
  }
  const data = await res.json();
  return (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
}

// POST /api/generate  { mode: "post"|"hooks"|"ideas", idea, tone }
router.post("/generate", async (req, res) => {
  const { mode = "post", idea = "", tone = "bold" } = req.body || {};
  if (!idea.trim()) return res.status(400).json({ error: "idea is required" });
  const build = SYSTEM[mode];
  if (!build) return res.status(400).json({ error: "unknown mode" });

  try {
    const text = await callModel(build(tone.toLowerCase()), idea.trim());
    if (mode === "post") {
      const hook = (text.split("\n").find((l) => l.trim()) || "").trim();
      return res.json({ mode, text, hook });
    }
    // hooks / ideas → parse the JSON array, fall back to line split
    let items;
    try {
      items = JSON.parse(text.replace(/```json|```/g, "").trim());
    } catch {
      items = text.split("\n").map((l) => l.replace(/^\d+[.)]\s*/, "").trim()).filter(Boolean);
    }
    return res.json({ mode, items: Array.isArray(items) ? items.slice(0, 8) : [] });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: "The agent couldn't reach the model." });
  }
});

export default router;
