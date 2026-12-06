"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import LazyVideo from "@/components/ui/LazyVideo";
import SwipeMockup from "@/components/swipe/SwipeMockup";
import { StatusBadge } from "@/components/ui/primitives";
import { Arrow } from "@/components/ui/PillButton";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  STATUS_LABEL,
  pad2,
  productHref,
  productLabel,
  type Product,
} from "@/config/products";

function useInViewState<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Preview({ product, active }: { product: Product; active: boolean }) {
  const p = product.preview;
  if (p.kind === "video") {
    return (
      <div className="absolute inset-0">
        <LazyVideo
          src={p.src}
          poster={p.poster}
          playing={active}
          mediaClassName="graded scale-[1.02] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
        />
        <div className="vignette absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
      </div>
    );
  }
  if (p.kind === "swipe") {
    return (
      <div className="absolute inset-0 flex items-start justify-center bg-[radial-gradient(80%_70%_at_50%_20%,rgba(111,130,153,0.22),transparent_70%)] px-6 pt-16 sm:px-10 sm:pt-24">
        <SwipeMockup
          variant="mini"
          playing={active}
          className="w-full max-w-[15.5rem] sm:max-w-[21rem] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent" />
      </div>
    );
  }
  return (
    <div className="absolute inset-0">
      <Image src={p.src} alt={p.alt} fill className="graded object-cover" />
    </div>
  );
}

/**
 * Large clickable product card: micro label, name, tagline, status, price,
 * a preview that plays on hover/focus, and an arrow button. The whole tile
 * is one link, so it's a single tab stop with a visible focus ring.
 */
export default function ProductTile({ product, index }: { product: Product; index: number }) {
  const { lang, t } = useLanguage();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Phones have no hover: previews play while the tile is in view instead.
  const noHover = useMediaQuery("(hover: none)");
  const [ref, inView] = useInViewState<HTMLAnchorElement>();
  const active = hovered || focused || (noHover && inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        ref={ref}
        href={productHref(product)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label={`${product.name[lang]}: ${product.tagline[lang]}`}
        className="group relative flex aspect-[3/4.4] flex-col overflow-hidden rounded-[1.75rem] border border-hairline bg-ink-900 transition-[transform,border-color,box-shadow] duration-700 ease-out-expo hover:-translate-y-1.5 hover:border-hairline-strong hover:shadow-[0_40px_100px_-40px_rgba(111,130,153,0.35)] focus-visible:-translate-y-1.5 focus-visible:border-hairline-strong sm:aspect-[5/6] lg:aspect-[4/5]"
      >
        <Preview product={product} active={active} />

        {/* Top row */}
        <div className="relative flex items-start justify-between gap-3 p-6 sm:p-8">
          <span className="micro text-steel-200">{productLabel(product, lang)}</span>
          <StatusBadge
            status={product.status}
            label={
              STATUS_LABEL[product.status][lang] + (product.version ? ` · v${product.version}` : "")
            }
            className="bg-ink-950/50 backdrop-blur-md"
          />
        </div>

        {/* Bottom content */}
        <div className="relative mt-auto p-6 sm:p-8">
          <div className="flex items-center gap-3">
            {product.icon && (
              <span className="glass flex h-10 w-10 items-center justify-center rounded-xl">
                <Image src={product.icon} alt="" width={22} height={22} className="h-[22px] w-[22px]" />
              </span>
            )}
            <h3 className="display text-[2rem] text-white sm:text-[2.5rem]">{product.name[lang]}</h3>
          </div>
          <p className="mt-3 max-w-sm text-[0.98rem] leading-relaxed text-steel-200/90">
            {product.tagline[lang]}
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-hairline pt-5">
            <span className="flex items-baseline gap-3">
              <span className="micro text-faint">{t.common.price}</span>
              <span className="text-silver">{product.price[lang]}</span>
            </span>
            <span
              aria-hidden
              className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline-strong text-silver transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:bg-silver group-hover:text-ink-950 group-focus-visible:bg-silver group-focus-visible:text-ink-950"
            >
              <Arrow className="-rotate-45 transition-transform duration-500 group-hover:rotate-0" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/** Dimmed "N°0X · Coming soon" placeholder after the last product. */
export function ComingSoonTile({ number, index }: { number: number; index: number }) {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between rounded-[1.75rem] border border-dashed border-hairline p-6 sm:p-8 md:col-span-2 md:flex-row md:items-end"
    >
      <div>
        <p className="micro text-faint">
          N°{pad2(number)} · {t.home.products.soonLabel}
        </p>
        <p className="display mt-6 text-2xl text-muted sm:text-3xl">{t.home.products.soonTitle}</p>
      </div>
      <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-faint md:mt-0 md:text-right">
        {t.home.products.soonText}
      </p>
    </motion.div>
  );
}
