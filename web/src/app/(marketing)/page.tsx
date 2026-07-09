import Link from "next/link";
import { Suspense } from "react";
import { Sparkles, Anchor, CalendarClock, ArrowRight } from "lucide-react";
import ConnectedRedirect from "@/components/marketing/ConnectedRedirect";
import { featureGroups } from "@/data/features";
import FeatureCard from "@/components/marketing/FeatureCard";
import CTASection from "@/components/marketing/CTASection";

const highlights = [
  {
    icon: Sparkles,
    title: "Drafts in your voice",
    description:
      "Feed it a rough idea and get a post that sounds like you wrote it on your best day — not like a template.",
    mock: (
      <div className="space-y-3">
        <div className="h-3 w-3/4 rounded bg-accent/40" />
        <div className="h-3 w-full rounded bg-border" />
        <div className="h-3 w-5/6 rounded bg-border" />
        <div className="h-3 w-2/3 rounded bg-border" />
        <div className="mt-4 h-8 w-28 rounded-lg bg-accent/80" />
      </div>
    ),
  },
  {
    icon: Anchor,
    title: "Finds the right hook",
    description:
      "The first line decides whether anyone reads the rest. Get six scroll-stopping options for every post.",
    mock: (
      <div className="space-y-2">
        {[80, 65, 90, 70, 85, 60].map((w, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg border border-border p-2"
          >
            <div className="h-2 rounded bg-border" style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: CalendarClock,
    title: "Schedules them for you",
    description:
      "Queue a week of posts in one sitting. The agent publishes at the right time, even when you're heads-down.",
    mock: (
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className={`aspect-square rounded ${
              [3, 8, 12, 17, 22, 26].includes(i) ? "bg-accent/70" : "bg-border/60"
            }`}
          />
        ))}
      </div>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <Suspense fallback={null}>
        <ConnectedRedirect />
      </Suspense>
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 pb-20 pt-24 text-center">
        <p className="mb-4 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted">
          Trusted by 80K+ professionals
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
          The AI agent that drafts LinkedIn posts{" "}
          <span className="text-accent">in your voice</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          It finds the right hook, writes the post, and schedules it for you —
          so you show up on LinkedIn every day without writing every day.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-accent px-8 py-3 font-medium text-white hover:bg-accent-hover"
          >
            Launch agent
          </Link>
          <Link
            href="/features"
            className="flex items-center gap-1 rounded-lg border border-border px-6 py-3 text-muted hover:text-foreground"
          >
            See features <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Alternating highlights */}
      <section className="mx-auto max-w-6xl space-y-24 px-4 py-16">
        {highlights.map((h, i) => (
          <div
            key={h.title}
            className={`flex flex-col items-center gap-10 md:flex-row ${
              i % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="flex-1">
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-2.5">
                <h.icon className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold sm:text-3xl">{h.title}</h2>
              <p className="mt-4 text-muted">{h.description}</p>
            </div>
            <div className="w-full flex-1 rounded-xl border border-border bg-surface p-6">
              {h.mock}
            </div>
          </div>
        ))}
      </section>

      {/* Feature grid teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">
          Everything you need to win on LinkedIn
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureGroups[0].features.slice(0, 6).map((f) => (
            <FeatureCard key={f.title} feature={f} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/features" className="text-accent hover:text-accent-hover">
            View all features →
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
