import { Router } from "express";

const router = Router();

// Post Ideas feed: aggregates several publisher RSS feeds (which include
// thumbnails, unlike Google News) into one sorted stream. No API key needed.
const FEEDS = [
  { source: "TechCrunch", url: "https://techcrunch.com/feed/" },
  { source: "VentureBeat", url: "https://venturebeat.com/feed/" },
  { source: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index" },
  { source: "Wired", url: "https://www.wired.com/feed/rss" },
];

let cache = { at: 0, items: [] };
const CACHE_MS = 10 * 60 * 1000;

function pick(item, tag) {
  const m = item.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`));
  return m ? m[1].trim() : "";
}

function pickImage(item) {
  // media:content / media:thumbnail / enclosure url attribute
  const attr = item.match(
    /<(?:media:content|media:thumbnail|enclosure)[^>]*url="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/i
  );
  if (attr) return attr[1];
  // first <img> inside description / content:encoded
  const img = item.match(/<img[^>]*src="([^"]+)"/i);
  if (img) return img[1].replace(/&amp;/g, "&");
  return null;
}

async function fetchFeed({ source, url }) {
  try {
    const r = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (LinkLayer RSS reader)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const xml = await r.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 12).map(([, item]) => ({
      source,
      title: pick(item, "title").replace(/&amp;/g, "&").replace(/&#(\d+);/g, (_, c) => String.fromCharCode(c)),
      link: pick(item, "link"),
      publishedAt: Date.parse(pick(item, "pubDate")) || Date.now(),
      image: pickImage(item),
    })).filter((i) => i.title && i.link);
  } catch (err) {
    console.warn(`[ideas] feed failed: ${source}`, err.message);
    return [];
  }
}

// GET /api/ideas
router.get("/ideas", async (_req, res) => {
  if (Date.now() - cache.at < CACHE_MS && cache.items.length) {
    return res.json({ items: cache.items, cached: true });
  }
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const items = results
    .flat()
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, 30);
  if (items.length) cache = { at: Date.now(), items };
  res.json({ items });
});

export default router;
