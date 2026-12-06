"use client";

import { useEffect } from "react";
import Headline from "@/components/ui/Headline";
import NumberedRows from "@/components/ui/NumberedRows";
import Reveal from "@/components/ui/Reveal";
import { Masthead, Section } from "@/components/ui/primitives";
import ProductTile, { ComingSoonTile } from "./ProductTile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { SORTED_PRODUCTS } from "@/config/products";

export function ProductsSection() {
  const { t } = useLanguage();
  const next = (SORTED_PRODUCTS.at(-1)?.order ?? 0) + 1;

  return (
    <Section id="products" className="!pt-12 sm:!pt-16">
      <Masthead>{t.home.products.masthead}</Masthead>
      <div className="mt-10 flex flex-col justify-between gap-4 sm:mt-14 md:flex-row md:items-end">
        <Headline text={t.home.products.heading} className="text-5xl text-white sm:text-6xl" />
        <Reveal>
          <p className="max-w-xs text-muted md:text-right">{t.home.products.sub}</p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 md:gap-6">
        {SORTED_PRODUCTS.map((p, i) => (
          <ProductTile key={p.id} product={p} index={i} />
        ))}
        <ComingSoonTile number={next} index={SORTED_PRODUCTS.length} />
      </div>
    </Section>
  );
}

export function StudioSection() {
  const { t } = useLanguage();
  return (
    <Section id="about">
      <Masthead>{t.home.about.masthead}</Masthead>
      <div className="mt-14 grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <Headline text={t.home.about.heading} className="text-5xl text-white sm:text-6xl" />
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-steel-200/85 md:pt-3">{t.home.about.text}</p>
        </Reveal>
      </div>
      <NumberedRows rows={t.home.about.principles} className="mt-16 sm:mt-24" size="lg" />
    </Section>
  );
}

/**
 * Old one-page anchors (/#tour) now live on the tours page. GitHub Pages
 * can't send 301s, so forward them client-side.
 */
export function LegacyHashRedirect() {
  useEffect(() => {
    const map: Record<string, string> = { "#tour": "/real-estate-tours#case" };
    const target = map[window.location.hash];
    if (target) window.location.replace(target);
  }, []);
  return null;
}
