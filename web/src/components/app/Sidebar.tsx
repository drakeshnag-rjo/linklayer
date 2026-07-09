"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, FileText, CalendarClock, LogOut, Lightbulb } from "lucide-react";
import { LogoWordmark } from "@/components/Logo";

const nav = [
  { href: "/app/ideas", label: "Post Ideas", icon: Lightbulb },
  { href: "/app", label: "Generate", icon: Sparkles },
  { href: "/app/drafts", label: "Drafts", icon: FileText },
  { href: "/app/schedule", label: "Schedule", icon: CalendarClock },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-surface">
      <Link href="/" className="px-5 py-5">
        <LogoWordmark />
      </Link>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/"
        className="flex items-center gap-3 px-6 py-4 text-sm text-muted hover:text-foreground"
      >
        <LogOut className="h-4 w-4" />
        Exit
      </Link>
    </aside>
  );
}
