import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { solutions, solutionSlugs } from "@/data/solutions";
import CTASection from "@/components/marketing/CTASection";

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions[slug];
  return { title: solution ? `${solution.title} — LinkLayer` : "LinkLayer" };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutions[slug];
  if (!solution) notFound();

  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pb-12 pt-20 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-wide text-accent">
          For {solution.title}
        </p>
        <h1 className="text-4xl font-bold sm:text-5xl">{solution.headline}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{solution.sub}</p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-medium text-white hover:bg-accent-hover"
        >
          {solution.cta}
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-12 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">Sound familiar?</h2>
          <ul className="space-y-3">
            {solution.painPoints.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-muted">
                <XCircle className="h-5 w-5 shrink-0 text-red-400/70" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="mb-4 font-semibold">How LinkLayer helps</h2>
          <ul className="space-y-3">
            {solution.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-muted">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
