import Link from "next/link";
import { LogoWordmark } from "@/components/Logo";
import { footerColumns } from "@/data/footer";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <LogoWordmark />
            </Link>
            <p className="mt-3 text-sm text-muted">
              The AI agent for LinkedIn content.
            </p>
            <div className="mt-4 flex gap-3 text-muted">
              {/* LinkedIn */}
              <svg className="h-5 w-5 hover:text-foreground" viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              {/* X */}
              <svg className="h-5 w-5 hover:text-foreground" viewBox="0 0 24 24" fill="currentColor" aria-label="X">
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23z" />
              </svg>
              {/* YouTube */}
              <svg className="h-5 w-5 hover:text-foreground" viewBox="0 0 24 24" fill="currentColor" aria-label="YouTube">
                <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
              </svg>
            </div>
          </div>
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h3 className="mb-3 text-sm font-semibold">{col.heading}</h3>
              <ul className="space-y-2 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted">
          © {new Date().getFullYear()} LinkLayer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
