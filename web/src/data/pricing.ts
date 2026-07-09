export interface Tier {
  id: string;
  name: string;
  priceMonthly: number | null; // null = custom
  priceYearly: number | null; // per month, billed yearly
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const tiers: Tier[] = [
  {
    id: "free",
    name: "Free Forever",
    priceMonthly: 0,
    priceYearly: 0,
    tagline: "Get a feel for AI-assisted LinkedIn writing.",
    features: [
      "Basic post generation",
      "Limited topic recommendations",
      "5 drafts",
      "1,000 tokens / month",
    ],
    cta: "Start Free",
  },
  {
    id: "plus",
    name: "Plus",
    priceMonthly: 31,
    priceYearly: 25,
    tagline: "For professionals building a LinkedIn presence.",
    features: [
      "Everything in Free",
      "Personalized content pillars",
      "Audience planning",
      "Style & tone customization",
      "Post scheduling",
      "Unlimited drafts",
      "10,000 tokens / month",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    id: "business",
    name: "Business",
    priceMonthly: 125,
    priceYearly: 100,
    tagline: "For founders, marketers, and creators going all-in.",
    features: [
      "Everything in Plus",
      "Unlimited generation",
      "Company page management",
      "Slack support",
      "Zoom onboarding",
      "Team seats (add-on)",
      "50,000 tokens / month",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "managed",
    name: "Managed Service",
    priceMonthly: null,
    priceYearly: null,
    tagline: "Hands-off LinkedIn growth with expert support.",
    features: [
      "Dedicated content strategist",
      "Done-for-you posts",
      "Profile optimization",
      "Monthly performance reviews",
      "Priority support",
    ],
    cta: "Contact Us",
  },
];

export interface ComparisonRow {
  label: string;
  free: string;
  plus: string;
  business: string;
  managed: string;
}

export const comparisonRows: ComparisonRow[] = [
  { label: "Post generation", free: "Basic", plus: "Personalized", business: "Unlimited", managed: "Done for you" },
  { label: "Topic recommendations", free: "Limited", plus: "Full", business: "Full", managed: "Strategist-led" },
  { label: "Hook generator", free: "—", plus: "✓", business: "✓", managed: "✓" },
  { label: "Post scheduling", free: "—", plus: "✓", business: "✓", managed: "✓" },
  { label: "Content pillars", free: "—", plus: "✓", business: "✓", managed: "✓" },
  { label: "Company page", free: "—", plus: "—", business: "✓", managed: "✓" },
  { label: "Tokens / month", free: "1,000", plus: "10,000", business: "50,000", managed: "Custom" },
  { label: "Support", free: "Community", plus: "Email", business: "Slack + Zoom", managed: "Dedicated" },
];
