import type { Feature } from "@/data/features";

export default function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div className="rounded-xl border border-border bg-surface p-6 transition hover:border-accent/50">
      <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-2.5">
        <Icon className="h-5 w-5 text-accent" />
      </div>
      <h3 className="flex items-center gap-2 font-semibold">
        {feature.title}
        {feature.comingSoon && (
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted">
            Coming soon
          </span>
        )}
      </h3>
      <p className="mt-2 text-sm text-muted">{feature.description}</p>
    </div>
  );
}
