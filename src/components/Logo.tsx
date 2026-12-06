import clsx from "clsx";

// A single open ring with a lead dot — the Pamela mark. Monochrome steel now,
// to sit inside the cool, dark palette.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <defs>
        <linearGradient id="pamela-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f7fa" />
          <stop offset=".5" stopColor="#6f8299" />
          <stop offset="1" stopColor="#c9d2dc" />
        </linearGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="11"
        fill="none"
        stroke="url(#pamela-ring)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="53.8 15.3"
        transform="rotate(-110 16 16)"
      />
      <circle cx="12.2" cy="5.7" r="1.6" fill="#e9edf2" />
    </svg>
  );
}

/** Ring mark + "Pamela" wordmark with a slow liquid-chrome shimmer. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-6 w-6 shrink-0" />
      <span className="chrome-text text-[1.35rem] font-normal tracking-[-0.03em]">Pamela</span>
    </span>
  );
}
