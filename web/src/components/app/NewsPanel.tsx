"use client";

import { useState } from "react";
import { Newspaper, Loader2, Plus, ExternalLink } from "lucide-react";
import { api } from "@/lib/api";
import type { NewsItem } from "@/lib/types";
import { useToast } from "./Toast";

export default function NewsPanel({
  onUse,
}: {
  onUse: (headline: string, link: string) => void;
}) {
  const toast = useToast();
  const [topic, setTopic] = useState("");
  const [items, setItems] = useState<NewsItem[] | null>(null);
  const [busy, setBusy] = useState(false);

  async function search() {
    if (!topic.trim()) return;
    setBusy(true);
    try {
      const r = await api.news(topic);
      setItems(r.items);
      if (r.items.length === 0) toast("No recent news for that topic", "error");
    } catch (e) {
      toast(e instanceof Error ? e.message : "News fetch failed", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Newspaper className="h-4 w-4 text-accent" />
        Live research
        <span className="font-normal text-muted">— latest news on your topic</span>
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="e.g. AI agents, layoffs, fintech…"
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <button
          onClick={search}
          disabled={busy || !topic.trim()}
          className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-foreground disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Fetch"}
        </button>
      </div>

      {items && items.length > 0 && (
        <ul className="mt-3 space-y-2">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-start justify-between gap-3 rounded-lg border border-border p-3"
            >
              <div className="min-w-0">
                <p className="text-sm leading-snug">{item.title}</p>
                <p className="mt-1 text-xs text-muted">
                  {item.source}
                  {item.publishedAt &&
                    ` · ${new Date(item.publishedAt).toLocaleDateString()}`}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-foreground"
                  title="Open article"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => onUse(item.title, item.link)}
                  className="flex items-center gap-1 text-xs text-accent hover:text-accent-hover"
                  title="Add to idea"
                >
                  <Plus className="h-3.5 w-3.5" /> Use
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
