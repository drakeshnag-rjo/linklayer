import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { LogoWordmark } from "@/components/Logo";

export const metadata: Metadata = { title: "Sign in — LinkLayer" };

// Proxied to the backend via next.config.ts rewrites, so it works on any
// domain (localhost in dev, linklayer.yyuyy.com in prod) without CORS.
const LINKEDIN_AUTH_URL = "/auth/linkedin";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 text-xl">
        <LogoWordmark />
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8">
        <h1 className="text-center text-xl font-semibold">
          Sign in to connect your LinkedIn &amp; post directly
        </h1>

        <div className="mt-8 space-y-3">
          <a
            href={LINKEDIN_AUTH_URL}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0a66c2] py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
            </svg>
            Continue with LinkedIn
          </a>
          <button
            disabled
            title="Coming soon"
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm text-muted opacity-60"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="currentColor"
                d="M21.35 11.1H12v2.9h5.35c-.5 2.5-2.6 3.9-5.35 3.9a6 6 0 1 1 0-12c1.5 0 2.9.55 3.95 1.45l2.15-2.15A9 9 0 1 0 12 21c5.2 0 8.85-3.65 8.85-8.8 0-.4-.2-.75-.5-1.1Z"
              />
            </svg>
            Continue with Google · Coming soon
          </button>
          <button
            disabled
            title="Coming soon"
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm text-muted opacity-60"
          >
            <Mail className="h-4 w-4" />
            Continue with Email · Coming soon
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          By signing in you agree to our privacy policy and terms of service.
        </p>
      </div>

      <p className="mt-8 text-sm text-muted">Trusted by 80K+ professionals</p>
    </main>
  );
}
