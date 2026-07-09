import type { Metadata } from "next";
import { BookOpen, FileText, Newspaper } from "lucide-react";

export const metadata: Metadata = { title: "Resources — LinkLayer" };

const resources = [
  {
    icon: Newspaper,
    title: "Blog",
    description: "LinkedIn growth tactics, writing frameworks, and product updates.",
  },
  {
    icon: BookOpen,
    title: "Docs",
    description: "Everything you need to get the most out of the agent.",
  },
  {
    icon: FileText,
    title: "Guides",
    description: "Step-by-step playbooks for building your presence.",
  },
];

export default function ResourcesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h1 className="text-center text-4xl font-bold sm:text-5xl">Resources</h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-muted">
        Learn the craft behind consistent LinkedIn growth.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {resources.map((r) => (
          <div
            key={r.title}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <r.icon className="mb-4 h-6 w-6 text-accent" />
            <h2 className="font-semibold">{r.title}</h2>
            <p className="mt-2 text-sm text-muted">{r.description}</p>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted">
              Coming soon
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
