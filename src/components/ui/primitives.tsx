// Small presentational building blocks shared across all pages.
import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import type { ProductStatus } from "@/config/products";

/** Frosted glass panel with a 1px light border. */
export function Glass({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "aside" | "li";
}) {
  return <Tag className={clsx("glass rounded-2xl", className)}>{children}</Tag>;
}

/** Small centered editorial masthead label at the top of a section. */
export function Masthead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("flex items-center justify-center gap-4 text-muted", className)}>
      <span className="h-px w-8 bg-hairline sm:w-14" aria-hidden />
      <p className="micro">{children}</p>
      <span className="h-px w-8 bg-hairline sm:w-14" aria-hidden />
    </div>
  );
}

/** Tiny status pill: Live / Beta / Coming soon. */
export function StatusBadge({
  status,
  label,
  className,
}: {
  status: ProductStatus;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "micro inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 !tracking-[0.18em]",
        status === "live" && "border-hairline-strong text-silver",
        status === "beta" && "border-hairline text-steel-200",
        status === "soon" && "border-dashed border-hairline text-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "h-1.5 w-1.5 rounded-full",
          status === "live" && "bg-steel-200 shadow-[0_0_8px_2px_var(--glow)] motion-safe:animate-pulse",
          status === "beta" && "border border-steel-300",
          status === "soon" && "bg-faint",
        )}
      />
      {label}
    </span>
  );
}

/** Keyboard key cap. */
export function KeyCap({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <kbd
      className={clsx(
        "inline-flex h-9 items-center justify-center rounded-lg border border-hairline-strong bg-gradient-to-b from-white/[0.09] to-white/[0.02] font-sans text-[0.8rem] font-normal text-silver shadow-[inset_0_-2px_0_rgba(0,0,0,0.35),0_1px_0_rgba(255,255,255,0.06)]",
        wide ? "min-w-[5.5rem] px-3" : "min-w-9 px-2",
      )}
    >
      {children}
    </kbd>
  );
}

/** Liquid-metal 3D accent built from layered gradients (no WebGL). */
export function ChromeBlob({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={clsx("chrome-blob", className)} style={style} aria-hidden>
      <span className="cb-glow" />
      <span className="cb-base" />
      <span className="cb-sheen" />
    </div>
  );
}

/** Standard section wrapper: generous vertical rhythm, centered container. */
export function Section({
  id,
  children,
  className,
  containerClassName,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section id={id} className={clsx("scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32", className)}>
      <div className={clsx("mx-auto max-w-6xl", containerClassName)}>{children}</div>
    </section>
  );
}
