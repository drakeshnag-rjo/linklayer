"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "./Toast";

export default function ScheduleModal({
  text,
  onClose,
  onScheduled,
}: {
  text: string;
  onClose: () => void;
  onScheduled?: (runAt: number) => void;
}) {
  const toast = useToast();
  const [when, setWhen] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    const runAt = Date.parse(when);
    if (!runAt || runAt < Date.now()) {
      toast("Pick a time in the future", "error");
      return;
    }
    setBusy(true);
    try {
      await api.schedule(text, runAt);
      toast("Post scheduled");
      onScheduled?.(runAt);
      onClose();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed to schedule", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Schedule post</h2>
          <button onClick={onClose} aria-label="Close">
            <X className="h-5 w-5 text-muted hover:text-foreground" />
          </button>
        </div>
        <p className="mb-4 line-clamp-3 rounded-lg bg-background p-3 text-xs text-muted">
          {text}
        </p>
        <input
          type="datetime-local"
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm [color-scheme:dark]"
        />
        <button
          onClick={submit}
          disabled={busy || !when}
          className="mt-4 w-full rounded-lg bg-accent py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
        >
          {busy ? "Scheduling…" : "Schedule"}
        </button>
      </div>
    </div>
  );
}
