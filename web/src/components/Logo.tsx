export default function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="ll-grad" x1="4" y1="4" x2="28" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      {/* Bottom layer */}
      <path
        d="M16 17.5 L27 23 L16 28.5 L5 23 Z"
        stroke="#3f3f46"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Middle layer */}
      <path
        d="M16 11 L27 16.5 L16 22 L5 16.5 Z"
        stroke="#71717a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Top layer — the "link", accent gradient */}
      <path
        d="M16 4.5 L27 10 L16 15.5 L5 10 Z"
        fill="url(#ll-grad)"
        stroke="url(#ll-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LogoWordmark({ className = "h-6" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 font-semibold ${className}`}>
      <Logo className="h-[1.35em] w-[1.35em]" />
      <span>
        Link<span className="text-accent">Layer</span>
      </span>
    </span>
  );
}
