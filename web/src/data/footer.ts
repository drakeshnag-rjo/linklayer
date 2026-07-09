export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const footerColumns: FooterColumn[] = [
  {
    heading: "AI Agents",
    links: [
      { label: "LinkedIn Post Agent", href: "/features" },
      { label: "Hook Agent", href: "/features" },
      { label: "Topic Agent", href: "/features" },
      { label: "Research Agent", href: "/features" },
      { label: "Scheduling Agent", href: "/features" },
    ],
  },
  {
    heading: "Features",
    links: [
      { label: "Post Generator", href: "/features" },
      { label: "Hook Generator", href: "/features" },
      { label: "Post Topics", href: "/features" },
      { label: "Live Research", href: "/features" },
      { label: "Draft Posts", href: "/features" },
      { label: "Post Scheduler", href: "/features" },
      { label: "AI Post Editor", href: "/features" },
      { label: "Video Search", href: "/features" },
      { label: "Video Trimmer", href: "/features" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Founders", href: "/solutions/founders" },
      { label: "Thought Leadership", href: "/solutions/thought-leadership" },
      { label: "Personal Branding", href: "/solutions/personal-branding" },
      { label: "Job Aspirants", href: "/solutions/job-aspirants" },
      { label: "Ghostwriting", href: "/solutions/ghostwriting" },
      { label: "Influencers", href: "/solutions/influencers" },
      { label: "B2B Marketing", href: "/solutions/b2b-marketing" },
      { label: "Agencies", href: "/solutions/agencies" },
      { label: "Freelancers", href: "/solutions/freelancers" },
      { label: "Consultants", href: "/solutions/consultants" },
      { label: "Company Page", href: "/solutions/company-page" },
      { label: "Managed Services", href: "/solutions/managed-services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "/resources" },
      { label: "Docs", href: "/resources" },
      { label: "Support", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];
