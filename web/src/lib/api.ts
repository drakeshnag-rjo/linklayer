import type { Draft, GenerateMode, GenerateResult, NewsItem, Tone } from "./types";

class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (res.status === 401) {
    if (typeof window !== "undefined") window.location.href = "/login";
    throw new ApiError(401, "Not authenticated");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, body.error || `Request failed (${res.status})`);
  }
  return body as T;
}

export const api = {
  generate: (mode: GenerateMode, idea: string, tone: Tone) =>
    request<GenerateResult>("/api/generate", {
      method: "POST",
      body: JSON.stringify({ mode, idea, tone }),
    }),

  news: (q: string) =>
    request<{ q: string; items: NewsItem[] }>(`/api/news?q=${encodeURIComponent(q)}`),

  listDrafts: () => request<{ drafts: Draft[] }>("/api/drafts"),

  saveDraft: (text: string, hook?: string) =>
    request<{ draft: Draft }>("/api/drafts", {
      method: "POST",
      body: JSON.stringify({ text, hook }),
    }),

  publish: (text: string, image?: string) =>
    request<{ ok: boolean }>("/api/publish", {
      method: "POST",
      body: JSON.stringify({ text, ...(image && { image }) }),
    }),

  schedule: (text: string, runAt: number) =>
    request<{ post: { id: string } }>("/api/schedule", {
      method: "POST",
      body: JSON.stringify({ text, runAt }),
    }),
};

export { ApiError };
