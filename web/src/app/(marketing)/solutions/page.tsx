import type { Metadata } from "next";
import Link from "next/link";
import { solutions, solutionSlugs } from "@/data/solutions";
import CTASection from "@/components/marketing/CTASection";

export const metadata: Metadata = { title: "Solutions — LinkLayer" };

export default function SolutionsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-20 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Solutions</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          However you use LinkedIn, there&apos;s a workflow built for you.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutionSlugs.map((slug) => {
            const s = solutions[slug];
            return (
              <Link
                key={slug}
                href={`/solutions/${slug}`}
                className="rounded-xl border border-border bg-surface p-6 transition hover:border-accent/50"
              >
                <h2 className="font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-muted">{s.headline}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <CTASection />
    </>
  );
}
