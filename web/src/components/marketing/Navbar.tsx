"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { LogoWordmark } from "@/components/Logo";
import { solutions, solutionSlugs } from "@/data/solutions";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg">
          <LogoWordmark />
        </Link>

        <div className="hidden items-center gap-6 text-sm text-muted md:flex">
          <Link href="/features" className="hover:text-foreground">
            Features
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <Link
              href="/solutions"
              className="flex items-center gap-1 hover:text-foreground"
            >
              Solutions <ChevronDown className="h-4 w-4" />
            </Link>
            {solutionsOpen && (
              <div className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 rounded-xl border border-border bg-surface p-3 shadow-xl">
                <div className="grid grid-cols-2 gap-1">
                  {solutionSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/solutions/${slug}`}
                      className="rounded-lg px-3 py-2 text-sm hover:bg-background hover:text-foreground"
                    >
                      {solutions[slug].title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/resources" className="hover:text-foreground">
            Resources
          </Link>
          <Link href="/pricing" className="hover:text-foreground">
            Pricing
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground"
          >
            Login
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Get Started
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/features" onClick={() => setMobileOpen(false)}>
              Features
            </Link>
            <Link href="/solutions" onClick={() => setMobileOpen(false)}>
              Solutions
            </Link>
            <Link href="/resources" onClick={() => setMobileOpen(false)}>
              Resources
            </Link>
            <Link href="/pricing" onClick={() => setMobileOpen(false)}>
              Pricing
            </Link>
            <Link
              href="/login"
              className="mt-2 rounded-lg bg-accent px-4 py-2 text-center font-medium text-white"
              onClick={() => setMobileOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
