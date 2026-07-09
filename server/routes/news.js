import { Router } from "express";

const router = Router();

// Live research: latest headlines for a topic via Google News RSS.
// No API key required. GET /api/news?q=topic
router.get("/news", async (req, res) => {
  const q = (req.query.q || "").toString().trim();
  if (!q) return res.status(400).json({ error: "Missing ?q=topic" });

  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
    const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error(`rss: ${r.status}`);
    const xml = await r.text();

    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .slice(0, 8)
      .map(([, item]) => {
        const pick = (tag) => {
          const m = item.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`));
          return m ? m[1].trim() : "";
        };
        return {
          title: pick("title"),
          link: pick("link"),
          source: pick("source"),
          publishedAt: pick("pubDate"),
        };
      })
      .filter((i) => i.title);

    res.json({ q, items });
  } catch (err) {
    console.error("news fetch failed:", err);
    res.status(502).json({ error: "Could not fetch news." });
  }
});

export default router;
