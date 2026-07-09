import {
  Sparkles,
  Anchor,
  Lightbulb,
  Search,
  FileText,
  CalendarClock,
  Wand2,
  Video,
  Scissors,
  Captions,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  comingSoon?: boolean;
}

export interface FeatureGroup {
  heading: string;
  sub: string;
  features: Feature[];
}

export const featureGroups: FeatureGroup[] = [
  {
    heading: "AI Assistance for LinkedIn",
    sub: "Everything you need to write, refine, and ship posts that perform.",
    features: [
      {
        title: "LinkedIn Post Generator",
        description: "Turn simple ideas into personalized LinkedIn posts, instantly.",
        icon: Sparkles,
      },
      {
        title: "LinkedIn Hook Generator",
        description: "Write scroll-stopping opening lines that grab attention fast.",
        icon: Anchor,
      },
      {
        title: "LinkedIn Post Topics",
        description: "Never run out of relevant, high-engagement content ideas.",
        icon: Lightbulb,
      },
      {
        title: "Live Research",
        description: "Add real-time insights and data to every post you write.",
        icon: Search,
      },
      {
        title: "Save Draft Posts",
        description: "Create now, refine later, without losing your ideas.",
        icon: FileText,
      },
      {
        title: "LinkedIn Post Scheduler",
        description: "Stay consistent on LinkedIn, even on your busiest days.",
        icon: CalendarClock,
      },
      {
        title: "AI Post Editor",
        description: "Polish every post with smart AI-powered edits.",
        icon: Wand2,
      },
    ],
  },
  {
    heading: "Video Search & Trimming",
    sub: "Enrich your posts with curated, edit-ready video content.",
    features: [
      {
        title: "AI Video Search",
        description: "Enrich posts with curated video content found for you.",
        icon: Video,
        comingSoon: true,
      },
      {
        title: "Video Trimmer",
        description: "Turn long videos into clean, high-impact LinkedIn clips in seconds.",
        icon: Scissors,
        comingSoon: true,
      },
      {
        title: "Video Transcript Editor",
        description: "Transform video transcripts into polished, LinkedIn-ready content.",
        icon: Captions,
        comingSoon: true,
      },
    ],
  },
];
