"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Sparkles, X, ExternalLink, RefreshCw, Lightbulb, Users } from "lucide-react";
import { useToast } from "@/components/app/Toast";

interface IdeaItem {
  source: string;
  title: string;
  link: string;
  publishedAt: number;
  image: string | null;
}

function timeAgo(ts: number): string {
  const mins = Math.max(1, Math.round((Date.now() - ts) / 60000));
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

export default function IdeasPage() {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState<IdeaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"ideas" | "community">("ideas");
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  async function load() {
    setLoading(true);
    try {
      const r = await fetch("/api/ideas", { credentials: "include" });
      const j = await r.json();
      setItems(j.items ?? []);
    } catch {
      toast("Couldn't load ideas", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draft(item: IdeaItem) {
    sessionStorage.setItem("ll_idea", `My take on: ${item.title}`);
    router.push("/app");
  }

  const visible = items.filter((i) => !dismissed.has(i.link));

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between">
        <div className="flex gap-1 rounded-lg border border-border p-1">
          <button
            onClick={() => setTab("ideas")}
            className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm ${
              tab === "ideas" ? "bg-accent text-white" : "text-muted hover:text-foreground"
            }`}
          >
            <Lightbulb className="h-4 w-4" /> Post Ideas
          </button>
          <button
            onClick={() => setTab("community")}
            className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm ${
              tab === "community" ? "bg-accent text-white" : "text-muted hover:text-foreground"
            }`}
          >
            <Users className="h-4 w-4" /> Community
          </button>
        </div>
        <button
          onClick={load}
          title="Refresh"
          className="rounded-lg border border-border p-2 text-muted hover:text-foreground"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {tab === "community" ? (
        <div className="mt-16 flex flex-col items-center text-center text-muted">
          <Users className="mb-3 h-8 w-8" />
          <p className="text-sm">Community feed is coming soon.</p>
        </div>
      ) : loading ? (
        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="mb-4 break-inside-avoid animate-pulse rounded-xl border border-border bg-surface p-5"
              style={{ height: 120 + (i % 3) * 60 }}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <div
              key={item.link}
              className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border bg-surface transition hover:border-accent/40"
            >
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt=""
                  className="h-40 w-full object-cover"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
                />
              )}
              <div className="p-4">
                <p className="text-xs text-muted">
                  {item.source} <span className="mx-1">•</span> {timeAgo(item.publishedAt)}
                </p>
                <h2 className="mt-2 font-serif text-[15px] leading-snug">{item.title}</h2>
                <div className="mt-3 flex items-center justify-end gap-1">
                  <button
                    onClick={() =>
                      setLiked((s) => {
                        const n = new Set(s);
                        if (n.has(item.link)) n.delete(item.link);
                        else n.add(item.link);
                        return n;
                      })
                    }
                    title="Like"
                    className={`rounded-full border border-border p-2 ${
                      liked.has(item.link) ? "text-red-400" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" fill={liked.has(item.link) ? "currentColor" : "none"} />
                  </button>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    title="Read article"
                    className="rounded-full border border-border p-2 text-muted hover:text-foreground"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => draft(item)}
                    title="Draft a post from this"
                    className="rounded-full border border-accent/40 bg-accent/10 p-2 text-accent hover:bg-accent/20"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setDismissed((s) => new Set(s).add(item.link))}
                    title="Dismiss"
                    className="rounded-full border border-border p-2 text-muted hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
