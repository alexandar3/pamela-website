"use client";

import Image from "next/image";
import clsx from "clsx";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

/** Thin line-art car, standing in for a listing photo. */
function CarArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 58 L15 46 Q19 39 32 37 L64 33 L86 19 Q92 15 102 15 L136 15 Q147 15 153 21 L168 34 Q185 37 189 46 L190 58" />
        <path d="M60 58 L144 58 M168 58 L190 58 M12 58 L36 58" />
        <path d="M72 33 L90 21 L118 21 L118 33 Z M124 21 L145 21 L158 33 L124 33 Z" opacity=".7" />
        <circle cx="48" cy="58" r="11" />
        <circle cx="48" cy="58" r="4.5" opacity=".6" />
        <circle cx="156" cy="58" r="11" />
        <circle cx="156" cy="58" r="4.5" opacity=".6" />
        <path d="M4 70 H196" opacity=".25" />
      </g>
    </svg>
  );
}

function RoundButton({
  children,
  label,
  size = "sm",
}: {
  children: React.ReactNode;
  label: string;
  size?: "sm" | "lg";
}) {
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={clsx(
        "glass flex items-center justify-center rounded-full text-steel-200",
        size === "lg" ? "h-12 w-12 text-lg sm:h-14 sm:w-14" : "h-9 w-9 text-sm sm:h-10 sm:w-10",
      )}
    >
      {children}
    </span>
  );
}

/**
 * Browser-window mockup of the Pamela Swipe app, restyled in the site's dark
 * aesthetic. The top card loops: swipe right (save) → swipe left (skip).
 * `playing` pauses the loop (e.g. the homepage tile plays it on hover).
 */
export default function SwipeMockup({
  variant = "full",
  playing = true,
  className,
}: {
  variant?: "full" | "mini";
  playing?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  const m = t.swipe.mockup;
  const full = variant === "full";
  const play = { animationPlayState: playing ? "running" : "paused" } as const;

  return (
    <div
      className={clsx(
        "overflow-hidden rounded-2xl border border-hairline-strong bg-ink-900/90 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]",
        className,
      )}
      role="img"
      aria-label={`${m.url}: ${m.car}, ${m.price}, ${m.year}, ${m.km}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.07]" />
        </div>
        <div className="flex h-7 flex-1 items-center gap-2 rounded-full bg-white/[0.05] px-3 text-[0.72rem] text-muted">
          <Image src="/products/swipe/logo.svg" alt="" width={14} height={14} className="h-3.5 w-3.5" />
          <span className="truncate">{m.url}</span>
        </div>
      </div>

      <div aria-hidden className={clsx("relative", full ? "px-5 pb-6 pt-5 sm:px-10" : "px-4 pb-4 pt-4")}>
        {full && (
          <div className="mb-5 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-silver">
              <Image src="/products/swipe/logo.svg" alt="" width={20} height={20} className="h-5 w-5" />
              Pamela <span className="serif-italic text-steel-300">swipe</span>
            </span>
            <span className="micro hidden gap-4 text-faint sm:flex">
              {m.tabs.map((tab, i) => (
                <span key={tab} className={i === 1 ? "text-silver" : undefined}>
                  {tab}
                </span>
              ))}
            </span>
          </div>
        )}

        {/* Deck */}
        <div className={clsx("relative mx-auto", full ? "max-w-[20rem]" : "max-w-[11.5rem] sm:max-w-[13rem]")}>
          <div className="absolute inset-x-4 -bottom-2 top-3 rounded-2xl border border-hairline bg-ink-800/60" />
          <div className="absolute inset-x-2 -bottom-1 top-1.5 rounded-2xl border border-hairline bg-ink-800/80" />
          <div className="swipe-anim relative overflow-hidden rounded-2xl border border-hairline-strong bg-ink-850" style={play}>
            <div className={clsx("relative bg-gradient-to-br from-steel-500/35 via-ink-800 to-ink-950", full ? "aspect-[4/3.4]" : "aspect-[4/3]")}>
              <div className="absolute inset-x-3 top-2.5 flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={clsx("h-0.5 flex-1 rounded-full", i === 0 ? "bg-silver/80" : "bg-white/20")} />
                ))}
              </div>
              <CarArt className="absolute inset-x-[10%] top-[24%] w-[80%] text-steel-200/80" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/95 to-transparent" />
              <span
                className="swipe-like micro absolute left-4 top-6 -rotate-12 rounded-md border border-silver px-2 py-1 text-silver"
                style={play}
              >
                {m.save}
              </span>
              <span
                className="swipe-nope micro absolute right-4 top-6 rotate-12 rounded-md border border-steel-300 px-2 py-1 text-steel-300"
                style={play}
              >
                {m.skip}
              </span>
              <div className={clsx("absolute inset-x-0 bottom-0", full ? "p-4" : "p-3")}>
                <p className={clsx("text-silver", full ? "text-[0.95rem]" : "text-[0.78rem]")}>{m.car}</p>
                <p className={clsx("display text-white", full ? "mt-1 text-2xl" : "mt-0.5 text-lg")}>{m.price}</p>
                <p className="micro mt-2 !tracking-[0.14em] text-muted">
                  {m.year} · {m.km}
                  {full && ` · ${m.fuel}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls (full mockup, or the tile version from sm up) */}
        <div className={clsx("items-center justify-center", full ? "mt-7 flex gap-4" : "mt-4 hidden gap-2.5 sm:flex")}>
          <RoundButton label={m.undo}>↺</RoundButton>
          <RoundButton label={m.skip} size="lg">
            ✕
          </RoundButton>
          <RoundButton label={m.save} size="lg">
            <Image src="/products/swipe/logo.svg" alt="" width={24} height={24} className="h-6 w-6" />
          </RoundButton>
          <RoundButton label={m.open}>↗</RoundButton>
        </div>
      </div>
    </div>
  );
}
