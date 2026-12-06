"use client";

import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Headline from "@/components/ui/Headline";
import PillButton from "@/components/ui/PillButton";
import { ChromeBlob, Masthead } from "@/components/ui/primitives";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Link from "next/link";
import { SORTED_PRODUCTS, productHref, productLabel } from "@/config/products";

export default function HomeHero() {
  const { t, lang } = useLanguage();
  const { scrollY } = useScroll();
  const blobY = useTransform(scrollY, [0, 800], [0, 160]);
  const blobRotate = useTransform(scrollY, [0, 800], [0, 25]);

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
      {/* Background: cool steel wash + chrome accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_30%,rgba(111,130,153,0.16),transparent_70%),radial-gradient(50%_40%_at_10%_90%,rgba(169,182,198,0.06),transparent_70%)]"
      />
      <motion.div
        aria-hidden
        style={{ y: blobY, rotate: blobRotate }}
        className="pointer-events-none absolute -right-[30vw] top-[18%] w-[80vw] max-w-[44rem] opacity-80 sm:-right-[12vw] sm:top-[10%] sm:w-[58vw] lg:right-[-6rem]"
      >
        <ChromeBlob className="w-full" />
      </motion.div>

      <div className="relative mx-auto flex min-h-[calc(100svh-12rem)] max-w-6xl flex-col">
        <div className="fade-up" style={{ "--d": "0.1s" } as CSSProperties}>
          <Masthead>{t.home.masthead}</Masthead>
        </div>

        <div className="mt-auto pt-24 sm:pt-32">
          <Headline
            as="h1"
            immediate
            delay={0.15}
            text={t.home.hero.heading}
            className="max-w-[15ch] text-[clamp(2.75rem,8.4vw,7rem)] text-white"
          />
          <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end">
            <p
              className="fade-up text-[1.05rem] leading-relaxed text-steel-200/85 sm:text-lg"
              style={{ "--d": "0.55s" } as CSSProperties}
            >
              {t.home.hero.sub}
            </p>
            <div
              className="fade-up flex flex-wrap gap-3 md:justify-end"
              style={{ "--d": "0.7s" } as CSSProperties}
            >
              <PillButton href="#products">{t.home.hero.ctaProducts}</PillButton>
              <PillButton href="#contact" variant="secondary">
                {t.home.hero.ctaTalk}
              </PillButton>
            </div>
          </div>

          <div
            className="fade-up mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-hairline pt-5 text-muted"
            style={{ "--d": "0.85s" } as CSSProperties}
          >
            {SORTED_PRODUCTS.map((p) => (
              <Link key={p.id} href={productHref(p)} className="micro transition-colors hover:text-silver">
                {productLabel(p, lang)} — {p.name[lang]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
