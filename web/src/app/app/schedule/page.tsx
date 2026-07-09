"use client";

import { useState } from "react";
import { CalendarClock } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/components/app/Toast";

interface LocalScheduled {
  text: string;
  runAt: number;
}

export default function SchedulePage() {
  const toast = useToast();
  const [text, setText] = useState("");
  const [when, setWhen] = useState("");
  const [busy, setBusy] = useState(false);
  // The backend has no endpoint to list the queue, so we keep a session-local
  // record of what was scheduled from this page.
  const [scheduled, setScheduled] = useState<LocalScheduled[]>([]);

  async function submit() {
    const runAt = Date.parse(when);
    if (!text.trim()) return toast("Write the post first", "error");
    if (!runAt || runAt < Date.now())
      return toast("Pick a time in the future", "error");
    setBusy(true);
    try {
      await api.schedule(text, runAt);
      setScheduled((s) =>
        [...s, { text, runAt }].sort((a, b) => a.runAt - b.runAt)
      );
      setText("");
      setWhen("");
      toast("Post scheduled");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed to schedule", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Schedule</h1>
      <p className="mt-1 text-sm text-muted">
        Queue posts for the future — the worker publishes them automatically.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or write the post to schedule…"
          rows={5}
          className="w-full rounded-lg border border-border bg-background p-3 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <div className="mt-3 flex items-center gap-3">
          <input
            type="datetime-local"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm [color-scheme:dark]"
          />
          <button
            onClick={submit}
            disabled={busy}
            className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
          >
            {busy ? "Scheduling…" : "Schedule"}
          </button>
        </div>
      </div>

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-muted">
        Scheduled this session
      </h2>
      {scheduled.length === 0 ? (
        <div className="mt-6 flex flex-col items-center text-center text-muted">
          <CalendarClock className="mb-3 h-8 w-8" />
          <p className="text-sm">
            Nothing scheduled yet this session. Posts you queue appear here.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {scheduled.map((s, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-4">
              <p className="line-clamp-2 text-sm">{s.text}</p>
              <p className="mt-2 text-xs text-accent">
                {new Date(s.runAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
