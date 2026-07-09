"use client";

import { useEffect, useState } from "react";
import { Copy, Send, CalendarClock, FileText } from "lucide-react";
import { api } from "@/lib/api";
import type { Draft } from "@/lib/types";
import { useToast } from "@/components/app/Toast";
import ScheduleModal from "@/components/app/ScheduleModal";

export default function DraftsPage() {
  const toast = useToast();
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  const [scheduling, setScheduling] = useState<Draft | null>(null);

  useEffect(() => {
    api
      .listDrafts()
      .then((r) => setDrafts([...r.drafts].sort((a, b) => b.createdAt - a.createdAt)))
      .catch(() => toast("Failed to load drafts", "error"))
      .finally(() => setLoading(false));
  }, [toast]);

  async function publish(draft: Draft) {
    try {
      await api.publish(draft.text);
      toast("Published to LinkedIn 🎉");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Publish failed", "error");
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Drafts</h1>
      <p className="mt-1 text-sm text-muted">
        Saved posts, ready to refine or publish. Drafts are stored in memory and
        reset when the server restarts.
      </p>

      {loading ? (
        <p className="mt-8 text-sm text-muted">Loading…</p>
      ) : drafts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center text-muted">
          <FileText className="mb-3 h-8 w-8" />
          <p className="text-sm">No drafts yet — generate a post and save it.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {drafts.map((d) => (
            <div key={d.id} className="rounded-xl border border-border bg-surface p-5">
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{d.text}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <span className="text-xs text-muted">
                  {new Date(d.createdAt).toLocaleString()}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(d.text);
                      toast("Copied");
                    }}
                    className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted hover:text-foreground"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </button>
                  <button
                    onClick={() => setScheduling(d)}
                    className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted hover:text-foreground"
                  >
                    <CalendarClock className="h-3.5 w-3.5" /> Schedule
                  </button>
                  <button
                    onClick={() => publish(d)}
                    className="flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 text-xs font-medium text-white hover:bg-accent-hover"
                  >
                    <Send className="h-3.5 w-3.5" /> Publish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {scheduling && (
        <ScheduleModal text={scheduling.text} onClose={() => setScheduling(null)} />
      )}
    </div>
  );
}
