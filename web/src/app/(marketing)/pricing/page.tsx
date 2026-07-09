"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { tiers, comparisonRows } from "@/data/pricing";
import CTASection from "@/components/marketing/CTASection";

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-20 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Pricing</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Start free. Upgrade when LinkedIn starts working for you.
        </p>

        <div className="mt-8 inline-flex items-center rounded-full border border-border p-1 text-sm">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-full px-4 py-1.5 ${
              !yearly ? "bg-accent text-white" : "text-muted"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`rounded-full px-4 py-1.5 ${
              yearly ? "bg-accent text-white" : "text-muted"
            }`}
          >
            Yearly <span className="opacity-75">−20%</span>
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => {
            const price = yearly ? tier.priceYearly : tier.priceMonthly;
            return (
              <div
                key={tier.id}
                className={`flex flex-col rounded-xl border p-6 ${
                  tier.highlighted
                    ? "border-accent bg-accent/5"
                    : "border-border bg-surface"
                }`}
              >
                {tier.highlighted && (
                  <span className="mb-3 self-start rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}
                <h2 className="font-semibold">{tier.name}</h2>
                <div className="mt-3">
                  {price === null ? (
                    <span className="text-3xl font-bold">Custom</span>
                  ) : (
                    <>
                      <span className="text-3xl font-bold">${price}</span>
                      <span className="text-sm text-muted">/mo</span>
                      {yearly && price > 0 && (
                        <span className="ml-1 text-xs text-muted">
                          billed yearly
                        </span>
                      )}
                    </>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted">{tier.tagline}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-muted">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={`mt-6 rounded-lg py-2.5 text-center text-sm font-medium ${
                    tier.highlighted
                      ? "bg-accent text-white hover:bg-accent-hover"
                      : "border border-border hover:border-accent/50"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-center text-2xl font-bold">Compare plans</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="sticky top-16 bg-surface">
              <tr className="border-b border-border text-left">
                <th className="p-4 font-semibold">Feature</th>
                <th className="p-4 font-semibold">Free</th>
                <th className="p-4 font-semibold text-accent">Plus</th>
                <th className="p-4 font-semibold">Business</th>
                <th className="p-4 font-semibold">Managed</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-0">
                  <td className="p-4">{row.label}</td>
                  <td className="p-4 text-muted">{row.free}</td>
                  <td className="p-4 text-muted">{row.plus}</td>
                  <td className="p-4 text-muted">{row.business}</td>
                  <td className="p-4 text-muted">{row.managed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CTASection />
    </>
  );
}
