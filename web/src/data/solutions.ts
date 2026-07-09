export interface Solution {
  title: string;
  headline: string;
  sub: string;
  painPoints: string[];
  features: string[];
  cta: string;
}

export const solutions: Record<string, Solution> = {
  founders: {
    title: "Founders",
    headline: "Build founder credibility while you build the company",
    sub: "Turn your journey, lessons, and wins into a LinkedIn presence that attracts investors, talent, and customers.",
    painPoints: [
      "No time to write between product and fundraising",
      "Ideas stay stuck in your head or in Slack threads",
      "Inconsistent posting kills your reach",
    ],
    features: ["Post Generator", "Post Scheduler", "Post Topics"],
    cta: "Start building your founder brand",
  },
  "thought-leadership": {
    title: "Thought Leadership",
    headline: "Turn expertise into influence",
    sub: "Publish sharp, well-researched takes consistently and become the voice people follow in your niche.",
    painPoints: [
      "Deep expertise but posts fall flat",
      "Research takes longer than writing",
      "Hard to maintain a consistent point of view",
    ],
    features: ["Live Research", "Hook Generator", "AI Post Editor"],
    cta: "Become the voice of your niche",
  },
  "personal-branding": {
    title: "Personal Branding",
    headline: "A personal brand that compounds",
    sub: "Show up in your own voice, on your own schedule, and let every post reinforce the brand you're building.",
    painPoints: [
      "Generic AI content sounds nothing like you",
      "Posting feels like a chore, so it doesn't happen",
      "No system for turning life into content",
    ],
    features: ["Post Generator", "Post Topics", "Post Scheduler"],
    cta: "Start building your brand",
  },
  "job-aspirants": {
    title: "Job Aspirants",
    headline: "Get noticed by recruiters before you apply",
    sub: "Share what you're learning and building so hiring managers find you — instead of the other way around.",
    painPoints: [
      "Your profile is invisible in a sea of applicants",
      "Not sure what to post as a candidate",
      "Networking feels awkward without content",
    ],
    features: ["Post Topics", "Post Generator", "Hook Generator"],
    cta: "Stand out to recruiters",
  },
  ghostwriting: {
    title: "Ghostwriting",
    headline: "Write for more clients in less time",
    sub: "Capture each client's voice, generate on-brand drafts fast, and manage every account's pipeline in one place.",
    painPoints: [
      "Each client voice takes hours to emulate",
      "Draft-review cycles eat your margin",
      "Scheduling across accounts is chaos",
    ],
    features: ["Post Generator", "Save Drafts", "Post Scheduler"],
    cta: "Scale your ghostwriting business",
  },
  influencers: {
    title: "Influencers",
    headline: "Keep the content engine running",
    sub: "Stay top-of-feed with daily hooks, fresh angles, and a scheduling system that never misses a slot.",
    painPoints: [
      "Audience growth stalls when posting slips",
      "Fresh angles get harder every week",
      "Brand deals demand consistent output",
    ],
    features: ["Hook Generator", "Post Topics", "Post Scheduler"],
    cta: "Keep your audience growing",
  },
  "b2b-marketing": {
    title: "B2B Marketing",
    headline: "Turn employees into a distribution channel",
    sub: "Power your team's LinkedIn presence with on-message content that drives pipeline, not just impressions.",
    painPoints: [
      "Company page reach is a fraction of personal profiles",
      "Employees want to post but don't know what to say",
      "Brand voice gets diluted across authors",
    ],
    features: ["Post Generator", "AI Post Editor", "Post Scheduler"],
    cta: "Amplify your B2B reach",
  },
  "managed-services": {
    title: "Managed Services",
    headline: "Hands-off LinkedIn growth",
    sub: "Pair the AI agent with expert strategists who plan, write, and schedule for you end to end.",
    painPoints: [
      "No bandwidth for content, even with AI",
      "Need strategy, not just drafts",
      "Want guaranteed consistency without lifting a finger",
    ],
    features: ["Managed strategy", "Done-for-you posts", "Monthly reporting"],
    cta: "Talk to our team",
  },
  agencies: {
    title: "Agencies",
    headline: "Run every client's LinkedIn from one cockpit",
    sub: "Standardize your content workflow, keep voices distinct, and deliver consistent results across your roster.",
    painPoints: [
      "Juggling tools and docs across clients",
      "Quality varies by which writer is available",
      "Reporting consistency to clients is manual",
    ],
    features: ["Save Drafts", "Post Scheduler", "AI Post Editor"],
    cta: "Streamline your agency workflow",
  },
  freelancers: {
    title: "Freelancers",
    headline: "Let inbound leads find you",
    sub: "Post proof-of-work consistently so your next client is already sold before the first call.",
    painPoints: [
      "Feast-or-famine pipeline without visibility",
      "Selling yourself feels cringe",
      "No time to market while delivering",
    ],
    features: ["Post Topics", "Post Generator", "Post Scheduler"],
    cta: "Fill your pipeline with inbound",
  },
  consultants: {
    title: "Consultants",
    headline: "Authority that closes deals for you",
    sub: "Publish frameworks, results, and insights that make prospects trust your expertise before you ever pitch.",
    painPoints: [
      "Referrals alone cap your growth",
      "Insights stay locked in client decks",
      "Posting consistently between engagements is hard",
    ],
    features: ["Live Research", "Post Generator", "AI Post Editor"],
    cta: "Build consulting authority",
  },
  "company-page": {
    title: "Company Page",
    headline: "A company page people actually follow",
    sub: "Keep your brand feed active with relevant, on-voice posts — planned weeks ahead, published on time.",
    painPoints: [
      "Company updates read like press releases",
      "Page goes quiet when marketing gets busy",
      "No clear content calendar",
    ],
    features: ["Post Generator", "Post Scheduler", "Post Topics"],
    cta: "Energize your company page",
  },
};

export const solutionSlugs = Object.keys(solutions);
