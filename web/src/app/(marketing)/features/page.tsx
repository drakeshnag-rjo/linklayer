import type { Metadata } from "next";
import { featureGroups } from "@/data/features";
import FeatureCard from "@/components/marketing/FeatureCard";
import CTASection from "@/components/marketing/CTASection";

export const metadata: Metadata = { title: "Features — LinkLayer" };

export default function FeaturesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-20 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Features</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          From first idea to published post — one agent handles the whole
          LinkedIn workflow.
        </p>
      </section>
      {featureGroups.map((group) => (
        <section key={group.heading} className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold">{group.heading}</h2>
          <p className="mt-2 text-muted">{group.sub}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.features.map((f) => (
              <FeatureCard key={f.title} feature={f} />
            ))}
          </div>
        </section>
      ))}
      <CTASection />
    </>
  );
}
