export type GenerateMode = "post" | "hooks" | "ideas";

export type Tone = "professional" | "casual" | "bold" | "witty";

export interface GeneratePostResult {
  mode: "post";
  text: string;
  hook: string;
}

export interface GenerateListResult {
  mode: "hooks" | "ideas";
  items: string[];
}

export type GenerateResult = GeneratePostResult | GenerateListResult;

export interface Draft {
  id: string;
  userId: string;
  text: string;
  hook?: string;
  createdAt: number;
}

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  publishedAt: string;
}

export interface ScheduledPost {
  id: string;
  text: string;
  runAt: number;
  status: "queued" | "posted" | "failed";
}
