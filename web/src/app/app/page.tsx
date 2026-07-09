"use client";

import { useEffect, useState } from "react";
import { Copy, Save, Send, CalendarClock, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import type { GenerateMode, GenerateResult, Tone } from "@/lib/types";
import { useToast } from "@/components/app/Toast";
import ScheduleModal from "@/components/app/ScheduleModal";
import NewsPanel from "@/components/app/NewsPanel";
import ImageAttach from "@/components/app/ImageAttach";

const modes: { id: GenerateMode; label: string }[] = [
  { id: "post", label: "Post" },
  { id: "hooks", label: "Hooks" },
  { id: "ideas", label: "Ideas" },
];

const tones: Tone[] = ["professional", "casual", "bold", "witty"];

export default function GeneratePage() {
  const toast = useToast();
  const [mode, setMode] = useState<GenerateMode>("post");
  const [idea, setIdea] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [scheduling, setScheduling] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  // Pick up an idea handed off from the Post Ideas feed.
  useEffect(() => {
    const handoff = sessionStorage.getItem("ll_idea");
    if (handoff) {
      setIdea(handoff);
      sessionStorage.removeItem("ll_idea");
    }
  }, []);

  async function generate() {
    if (!idea.trim()) {
      toast("Describe your idea first", "error");
      return;
    }
    setBusy(true);
    setResult(null);
    setImage(null);
    try {
      setResult(await api.generate(mode, idea, tone));
    } catch (e) {
      toast(e instanceof Error ? e.message : "Generation failed", "error");
    } finally {
      setBusy(false);
    }
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    toast("Copied to clipboard");
  }

  async function saveDraft(text: string, hook?: string) {
    try {
      await api.saveDraft(text, hook);
      toast("Draft saved");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed to save", "error");
    }
  }

  async function publish(text: string) {
    setPublishing(true);
    try {
      await api.publish(text, image ?? undefined);
      toast(image ? "Published with image to LinkedIn 🎉" : "Published to LinkedIn 🎉");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Publish failed", "error");
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold">Generate</h1>
      <p className="mt-1 text-sm text-muted">
        Turn an idea into a post, hooks, or fresh topics.
      </p>

      <div className="mt-6 flex gap-1 rounded-lg border border-border p-1">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`flex-1 rounded-md py-2 text-sm ${
              mode === m.id ? "bg-accent text-white" : "text-muted hover:text-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <NewsPanel
          onUse={(headline) => {
            setIdea((prev) => (prev ? `${prev}\n\nNews: ${headline}` : `My take on: ${headline}`));
          }}
        />
      </div>

      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder={
          mode === "ideas"
            ? "Your niche or topic, e.g. B2B SaaS growth"
            : "What's the post about? A lesson, a story, an opinion…"
        }
        rows={4}
        className="mt-4 w-full rounded-lg border border-border bg-surface p-3 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
      />

      <div className="mt-3 flex items-center gap-3">
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value as Tone)}
          className="rounded-lg border border-border bg-surface px-3 py-2 text-sm capitalize"
        >
          {tones.map((t) => (
            <option key={t} value={t} className="capitalize">
              {t}
            </option>
          ))}
        </select>
        <button
          onClick={generate}
          disabled={busy}
          className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {busy ? "Generating…" : "Generate"}
        </button>
      </div>

      {result?.mode === "post" && (
        <div className="mt-8 rounded-xl border border-border bg-surface p-5">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{result.text}</p>
          <ImageAttach headline={result.hook} image={image} onChange={setImage} />
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
            <ActionBtn icon={Copy} label="Copy" onClick={() => copy(result.text)} />
            <ActionBtn
              icon={Save}
              label="Save Draft"
              onClick={() => saveDraft(result.text, result.hook)}
            />
            <ActionBtn
              icon={Send}
              label={publishing ? "Publishing…" : "Publish Now"}
              onClick={() => publish(result.text)}
              disabled={publishing}
              primary
            />
            <ActionBtn
              icon={CalendarClock}
              label="Schedule"
              onClick={() => setScheduling(true)}
            />
          </div>
        </div>
      )}

      {(result?.mode === "hooks" || result?.mode === "ideas") && (
        <div className="mt-8 space-y-2">
          {result.items.map((item, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-3 rounded-lg border border-border bg-surface p-4"
            >
              <p className="text-sm">{item}</p>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => copy(item)}
                  className="text-xs text-muted hover:text-foreground"
                >
                  Copy
                </button>
                <button
                  onClick={() => {
                    setIdea(item);
                    setMode("post");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-xs text-accent hover:text-accent-hover"
                >
                  Use as idea
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {scheduling && result?.mode === "post" && (
        <ScheduleModal text={result.text} onClose={() => setScheduling(false)} />
      )}
    </div>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  onClick,
  disabled,
  primary,
}: {
  icon: typeof Copy;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium disabled:opacity-50 ${
        primary
          ? "bg-accent text-white hover:bg-accent-hover"
          : "border border-border text-muted hover:text-foreground"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}
