import Link from "next/link";
import type { ReactNode } from "react";
import clsx from "clsx";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  external?: boolean;
  download?: boolean;
  /** Replaces the default → arrow. */
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden className={className}>
      <path
        d="M2 8h11M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Small pill button with an arrow that nudges on hover.
 * primary = light fill / dark text; secondary = dark glass / light border.
 */
export default function PillButton({
  href,
  children,
  variant = "primary",
  size = "md",
  external,
  download,
  icon,
  className,
  ariaLabel,
}: Props) {
  const cls = clsx(
    "group inline-flex items-center gap-2.5 rounded-full font-normal tracking-tight transition-[background-color,border-color,color,box-shadow] duration-300",
    size === "md" ? "h-11 pl-5 pr-4 text-[0.9rem]" : "h-9 pl-4 pr-3 text-[0.8rem]",
    variant === "primary"
      ? "bg-silver text-ink-950 hover:bg-white hover:shadow-[0_0_30px_-6px_var(--glow)]"
      : "glass text-silver hover:border-hairline-strong hover:bg-glass-strong",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
        {icon ?? <Arrow />}
      </span>
    </>
  );

  // Downloads, external URLs and in-page anchors are plain <a>; internal pages use <Link>.
  if (external || download || href.startsWith("#") || /^[a-z]+:/i.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
