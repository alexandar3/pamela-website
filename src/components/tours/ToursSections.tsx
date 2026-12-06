"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import Headline from "@/components/ui/Headline";
import NumberedRows from "@/components/ui/NumberedRows";
import Reveal from "@/components/ui/Reveal";
import LazyVideo from "@/components/ui/LazyVideo";
import PillButton from "@/components/ui/PillButton";
import { Glass, Masthead, Section } from "@/components/ui/primitives";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CALENDLY_URL, TOURS, smallSrc } from "@/lib/site-config";

/* ------------------------------------------------------------------ Stats */

export function Stats() {
  const { t } = useLanguage();
  const s = t.tours.stats;
  const max = Math.max(s.chart.a.days, s.chart.b.days);
  const bars = [
    { ...s.chart.a, highlight: false },
    { ...s.chart.b, highlight: true },
  ];

  return (
    <Section className="!py-16 sm:!py-20">
      <h2 className="sr-only">{s.masthead}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr]">
        {s.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08}>
            <Glass className="flex h-full flex-col justify-between gap-10 p-7">
              <p className="micro text-faint">0{i + 1}</p>
              <div>
                <p className="display text-6xl text-white sm:text-7xl">{item.value}</p>
                <p className="mt-3 max-w-[16rem] text-[0.95rem] leading-snug text-muted">{item.label}</p>
              </div>
            </Glass>
          </Reveal>
        ))}
        <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-1">
          <Glass className="h-full p-7">
            <p className="micro text-steel-200">{s.chart.title}</p>
            <div className="mt-8 space-y-6">
              {bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-baseline justify-between">
                    <span className={clsx("text-[0.95rem]", bar.highlight ? "text-silver" : "text-muted")}>
                      {bar.label}
                    </span>
                    <span className={clsx("display text-3xl", bar.highlight ? "text-white" : "text-muted")}>
                      {bar.days}
                      <span className="micro ml-1.5 text-faint">{s.chart.unit}</span>
                    </span>
                  </div>
                  <div className="mt-3 h-px w-full bg-hairline">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: bar.days / max }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                      className={clsx(
                        "h-[3px] origin-left -translate-y-px rounded-full",
                        bar.highlight
                          ? "bg-gradient-to-r from-steel-300 to-white shadow-[0_0_14px_var(--glow)]"
                          : "bg-steel-500/70",
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Glass>
        </Reveal>
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------- How it works */

export function HowItWorks() {
  const { t } = useLanguage();
  const h = t.tours.howItWorks;
  return (
    <Section id="how">
      <Masthead>{h.masthead}</Masthead>
      <Headline text={h.heading} className="mt-12 text-4xl text-white sm:text-6xl" />
      <NumberedRows rows={h.steps} className="mt-14 sm:mt-20" />
      <Reveal className="mt-10">
        <PillButton href="#case" variant="secondary" size="sm">
          {h.link}
        </PillButton>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------- Case study */

function UnmuteIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" strokeLinejoin="round" />
      {muted ? (
        <path d="m16.5 9.5 5 5m0-5-5 5" strokeLinecap="round" />
      ) : (
        <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function CaseStudy() {
  const { t } = useLanguage();
  const c = t.tours.case;
  const tour = TOURS[0];
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);

  return (
    <section id="case" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Masthead>{c.masthead}</Masthead>
        <div className="mt-12 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <Headline text={c.heading} className="text-4xl text-white sm:text-6xl" />
          <Reveal>
            <p className="micro text-steel-200">{c.eyebrow}</p>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">{c.sub}</p>
          </Reveal>
        </div>
        <div className="mt-16 flex items-center justify-between">
          <p className="micro text-muted">
            {c.photosLabel} · {tour.photos.length}
          </p>
          <p className="micro text-faint" aria-hidden>
            {c.scrollHint} →
          </p>
        </div>
      </div>

      {/* Source photos: horizontal strip, desaturated, colour on hover */}
      <Reveal>
        <ul
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:gap-4 sm:px-8 scroll-px-5 sm:scroll-px-8 xl:px-[calc((100vw_-_72rem)/2_+_2rem)] xl:scroll-px-[calc((100vw_-_72rem)/2_+_2rem)]"
          tabIndex={0}
          aria-label={c.photosLabel}
        >
          {tour.photos.map((photo, i) => (
            <li
              key={photo.src}
              className="graded-hover group relative w-[72vw] shrink-0 snap-start sm:w-[22rem]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-hairline">
                {/* Static export: images are pre-sized by `npm run media`. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  srcSet={`${smallSrc(photo.src)} 640w, ${photo.src} 1280w`}
                  sizes="(min-width: 640px) 22rem, 72vw"
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="graded h-full w-full object-cover group-hover:scale-[1.04]"
                />
              </div>
              <p className="micro mt-3 text-faint">{String(i + 1).padStart(2, "0")}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Transform marker */}
        <div className="relative my-16 flex items-center justify-center sm:my-20" aria-hidden>
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-hairline-strong to-transparent" />
          <span className="glass micro relative rounded-full bg-ink-950 px-4 py-2.5 text-silver">
            AI · {c.eyebrow} ↓
          </span>
        </div>

        <p className="micro text-center text-muted">{c.videoLabel}</p>

        {/* Delivered tour, in a large frame */}
        <Reveal className="relative mx-auto mt-6 max-w-5xl">
          <div className="rounded-[1.75rem] border border-hairline-strong bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-2 shadow-[0_60px_140px_-60px_rgba(111,130,153,0.45)] sm:p-3">
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink-900">
              <LazyVideo
                src={tour.video}
                poster={tour.poster}
                alt={c.name}
                muted={muted}
                playing={started ? true : undefined}
                respectReducedMotion={!started}
              />
              <div className="vignette absolute inset-0" />
              <div className="glass micro absolute left-5 top-5 hidden rounded-full px-3 py-2 text-silver sm:block">
                {c.name}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMuted((m) => !m);
                  setStarted(true);
                }}
                aria-pressed={!muted}
                className="glass absolute bottom-3 right-3 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[0.82rem] text-silver transition-colors hover:border-hairline-strong sm:bottom-5 sm:right-5"
              >
                <UnmuteIcon muted={muted} />
                {muted ? t.common.video.unmute : t.common.video.mute}
              </button>
            </div>
          </div>
          {/* Price tag */}
          <motion.div
            initial={{ opacity: 0, y: 10, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass absolute -bottom-6 left-4 rounded-xl bg-ink-950/60 px-4 py-3 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] sm:left-10"
          >
            <p className="display text-lg text-white">{c.price}</p>
          </motion.div>
        </Reveal>

        <div className="mt-20 grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed text-steel-200/85">
              <span className="display mr-3 text-5xl text-white">{c.statFigure}</span>
              {c.stat}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <PillButton href={CALENDLY_URL} external>
              {c.cta}
            </PillButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- About + Why */

export function AboutProduct() {
  const { t } = useLanguage();
  const a = t.tours.about;
  return (
    <Section id="about">
      <Masthead>{a.masthead}</Masthead>
      <div className="mt-14 grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <Headline text={a.heading} className="text-4xl text-white sm:text-6xl" />
        <Reveal delay={0.1} className="space-y-5 text-[1.05rem] leading-relaxed text-steel-200/85 md:pt-3">
          {a.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export function WhyVirtual() {
  const { t } = useLanguage();
  const w = t.tours.why;
  return (
    <Section className="!pt-0">
      <Headline text={w.heading} className="text-4xl text-white sm:text-6xl" />
      <NumberedRows rows={w.items} className="mt-14" />
    </Section>
  );
}
