"use client";

import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BackLink from "@/components/ui/BackLink";
import Headline from "@/components/ui/Headline";
import LazyVideo from "@/components/ui/LazyVideo";
import PillButton from "@/components/ui/PillButton";
import { StatusBadge } from "@/components/ui/primitives";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CALENDLY_URL, TOURS, WHATSAPP_URL } from "@/lib/site-config";
import { STATUS_LABEL, getProduct, productLabel } from "@/config/products";

const WhatsAppIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.76.46 3.48 1.34 5L2 22l5.17-1.35a9.96 9.96 0 0 0 4.87 1.24h.01c5.52 0 10-4.48 10-10s-4.48-10-10.01-10Zm0 18.17h-.01a8.3 8.3 0 0 1-4.24-1.16l-.3-.18-3.07.8.82-2.99-.2-.31a8.26 8.26 0 0 1-1.27-4.4c0-4.58 3.73-8.3 8.31-8.3 2.22 0 4.3.86 5.87 2.43a8.24 8.24 0 0 1 2.43 5.87c0 4.58-3.74 8.3-8.34 8.3Zm4.56-6.21c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.12-.17.25-.64.81-.78.98-.14.17-.29.19-.54.06-.25-.13-1.04-.38-1.98-1.21-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.6c.12.17 1.78 2.72 4.32 3.81.6.26 1.08.42 1.45.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

export default function ToursHero() {
  const { t, lang } = useLanguage();
  const product = getProduct("real-estate-tours");
  const tour = TOURS[0];
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, [0, 700], [0, 60]);

  return (
    <section id="top" className="relative px-5 pb-16 pt-24 sm:px-8 sm:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_80%_25%,rgba(111,130,153,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="fade-up" style={{ "--d": "0s" } as CSSProperties}>
          <BackLink current={product.name[lang]} />
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
          <div>
            <div
              className="fade-up flex flex-wrap items-center gap-3"
              style={{ "--d": "0.05s" } as CSSProperties}
            >
              <span className="micro text-steel-200">{productLabel(product, lang)}</span>
              <StatusBadge status={product.status} label={STATUS_LABEL[product.status][lang]} />
            </div>
            <Headline
              as="h1"
              immediate
              delay={0.1}
              text={t.tours.hero.heading}
              className="mt-7 text-[clamp(2.5rem,4.8vw,4.5rem)] text-white"
            />
            <p
              className="fade-up mt-8 max-w-md text-[1.05rem] leading-relaxed text-steel-200/85"
              style={{ "--d": "0.5s" } as CSSProperties}
            >
              {t.tours.hero.sub}
            </p>
            <div
              className="fade-up mt-9 flex flex-wrap gap-3"
              style={{ "--d": "0.65s" } as CSSProperties}
            >
              <PillButton href={CALENDLY_URL} external>
                {t.common.bookCall}
              </PillButton>
              <PillButton href={WHATSAPP_URL} external variant="secondary" icon={WhatsAppIcon}>
                {t.common.chatWithUs}
              </PillButton>
            </div>
          </div>

          <motion.div style={{ y: videoY }}>
            <div
              className="fade-up relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-hairline sm:aspect-[4/3] lg:aspect-[5/6]"
            >
              <LazyVideo
                src={tour.preview}
                poster={tour.poster}
                priority
                mediaClassName="graded"
              />
              <div className="vignette absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/20" />
              <div className="glass micro absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-2 text-silver">
                <span className="h-1.5 w-1.5 rounded-full bg-steel-200 shadow-[0_0_8px_2px_var(--glow)]" />
                {t.tours.hero.videoLabel}
              </div>
              <div className="glass absolute inset-x-4 bottom-4 rounded-2xl bg-ink-950/40 p-5 sm:left-auto sm:w-72">
                <p className="micro text-steel-200">{t.tours.howItWorks.masthead}</p>
                <ol className="mt-4 space-y-2.5">
                  {t.tours.howItWorks.steps.map((s, i) => (
                    <li key={s.title} className="flex items-baseline gap-3 text-[0.9rem] text-silver">
                      <span className="micro text-muted">0{i + 1}.</span>
                      {s.title}
                    </li>
                  ))}
                </ol>
                <a
                  href="#how"
                  className="micro mt-5 inline-flex items-center gap-2 text-steel-200 transition-colors hover:text-white"
                >
                  {t.tours.howItWorks.link} <span aria-hidden>↓</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
