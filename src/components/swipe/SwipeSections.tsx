"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BackLink from "@/components/ui/BackLink";
import Headline from "@/components/ui/Headline";
import NumberedRows from "@/components/ui/NumberedRows";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { ChromeBlob, Glass, KeyCap, Masthead, Section, StatusBadge } from "@/components/ui/primitives";
import SwipeMockup from "./SwipeMockup";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { STATUS_LABEL, getProduct, pad2, productLabel } from "@/config/products";

const product = getProduct("swipe");

const DownloadIcon = (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
    <path
      d="M8 2v8.5M4.5 7 8 10.5 11.5 7M3 13.5h10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Ctas() {
  const { lang } = useLanguage();
  return (
    <div className="flex flex-wrap gap-3">
      <PillButton
        href={product.primaryCta.href}
        download={product.primaryCta.download}
        icon={DownloadIcon}
        className="[&>span:last-child]:group-hover:translate-x-0 [&>span:last-child]:group-hover:translate-y-0.5"
      >
        {product.primaryCta.label[lang]}
      </PillButton>
      {product.secondaryCta && (
        <PillButton href={product.secondaryCta.href} variant="secondary">
          {product.secondaryCta.label[lang]}
        </PillButton>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------- Hero */

export function SwipeHero() {
  const { t, lang } = useLanguage();
  const { scrollY } = useScroll();
  const mockY = useTransform(scrollY, [0, 700], [0, 50]);

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 sm:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_75%_40%,rgba(111,130,153,0.16),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="fade-up" style={{ "--d": "0s" } as CSSProperties}>
          <BackLink current={product.name[lang]} />
        </div>

        <div className="mt-12 grid gap-16 lg:mt-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10">
          <div>
            <div className="fade-up flex flex-wrap items-center gap-4" style={{ "--d": "0.05s" } as CSSProperties}>
              <span className="glass flex h-12 w-12 items-center justify-center rounded-2xl">
                <Image src="/products/swipe/logo.svg" alt="" width={28} height={28} priority className="h-7 w-7" />
              </span>
              <div>
                <p className="text-lg text-silver">{product.name[lang]}</p>
                <p className="micro mt-1 text-muted">{productLabel(product, lang)}</p>
              </div>
              <StatusBadge
                status={product.status}
                label={`${STATUS_LABEL[product.status][lang]} · v${product.version}`}
              />
            </div>
            <Headline
              as="h1"
              immediate
              delay={0.1}
              text={t.swipe.hero.heading}
              className="mt-9 text-[clamp(2.5rem,6vw,5rem)] text-white"
            />
            <p
              className="fade-up mt-8 max-w-md text-[1.05rem] leading-relaxed text-steel-200/85"
              style={{ "--d": "0.5s" } as CSSProperties}
            >
              {t.swipe.hero.sub}
            </p>
            <div className="fade-up mt-9" style={{ "--d": "0.65s" } as CSSProperties}>
              <Ctas />
              <p className="micro mt-5 text-faint">
                {product.price[lang]} · Chrome · {t.swipe.faq.disclaimer}
              </p>
            </div>
          </div>

          {/* Product visual */}
          <motion.div style={{ y: mockY }} className="relative">
            <ChromeBlob className="pointer-events-none absolute -right-16 -top-16 w-64 opacity-60 sm:w-80" />
            <div className="fade-up relative" style={{ "--d": "0.3s" } as CSSProperties}>
              <SwipeMockup className="mx-auto max-w-[30rem]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Features */

export function SwipeFeatures() {
  const { t } = useLanguage();
  const f = t.swipe.features;
  const s = t.swipe.shortcuts;
  return (
    <Section id="features">
      <Masthead>{f.masthead}</Masthead>
      <Headline text={f.heading} className="mt-12 text-4xl text-white sm:text-6xl" />
      <NumberedRows rows={f.items} className="mt-14 sm:mt-20" />

      <Reveal className="mt-16 flex justify-center sm:mt-20">
        <Glass className="w-full max-w-3xl p-6 sm:p-8">
          <p className="micro text-steel-200">{s.title}</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-5">
            {s.items.map((k) => (
              <li key={k.key} className="flex flex-col items-start gap-2.5">
                <KeyCap wide={k.key.length > 1}>{k.key}</KeyCap>
                <span className="text-[0.85rem] text-muted">{k.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-t border-hairline pt-5 text-[0.85rem] text-faint">{s.note}</p>
        </Glass>
      </Reveal>
    </Section>
  );
}

/* --------------------------------------------------------------- Install */

export function SwipeInstall() {
  const { t, lang } = useLanguage();
  const i = t.swipe.install;
  return (
    <Section id="install">
      {/* TODO: once Pamela Swipe is on the Chrome Web Store, replace the
          manual steps below with an "Add to Chrome" button linking to the
          store listing (and set the registry's primaryCta to it). */}
      <Masthead>{i.masthead}</Masthead>
      <div className="mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
        <Headline text={i.heading} className="text-4xl text-white sm:text-6xl" />
        <Reveal>
          <p className="max-w-sm leading-relaxed text-muted">{i.sub}</p>
        </Reveal>
      </div>

      <ol className="mt-14 border-t border-hairline sm:mt-20">
        {i.steps.map((step, n) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.8, delay: n * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-hairline py-7 transition-transform duration-500 ease-out-expo hover:translate-x-1.5 sm:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-x-8"
          >
            <span className="micro pt-2 text-faint group-hover:text-steel-300">{pad2(n + 1)}.</span>
            <h3 className="display text-2xl text-silver/85 transition-colors group-hover:text-white">
              {step.title}
            </h3>
            <div className="col-start-2 sm:col-start-3 sm:pt-1.5">
              <p className="max-w-md text-[0.95rem] leading-relaxed text-muted group-hover:text-silver">
                {step.description}
              </p>
              {n === 0 && (
                <div className="mt-5">
                  <PillButton
                    href={product.primaryCta.href}
                    download
                    size="sm"
                    icon={DownloadIcon}
                  >
                    {product.primaryCta.label[lang]}
                  </PillButton>
                </div>
              )}
              {n === 1 && (
                <code className="mt-4 inline-block rounded-md border border-hairline bg-white/[0.04] px-2.5 py-1 font-mono text-[0.8rem] text-steel-200">
                  chrome://extensions
                </code>
              )}
            </div>
          </motion.li>
        ))}
      </ol>

      <Reveal className="mt-10">
        <Glass className="flex flex-col gap-3 p-6 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="micro shrink-0 text-steel-200">{i.updateTitle}</p>
          <p className="text-[0.95rem] leading-relaxed text-muted">{i.updateText}</p>
        </Glass>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------- FAQ */

export function SwipeFaq() {
  const { t, lang } = useLanguage();
  const f = t.swipe.faq;
  return (
    <Section id="faq" className="!pt-8">
      <Masthead>{f.masthead}</Masthead>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <Headline text={f.heading} className="text-4xl text-white sm:text-6xl" />
          <Reveal className="mt-8">
            <PillButton href={product.primaryCta.href} download icon={DownloadIcon}>
              {product.primaryCta.label[lang]}
            </PillButton>
          </Reveal>
        </div>
        <Reveal>
          <div className="border-t border-hairline">
            {f.items.map((item) => (
              <details key={item.q} className="group border-b border-hairline">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg text-silver transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-xl font-light text-muted transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-lg pb-6 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="micro mt-8 text-faint">{f.disclaimer}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function SwipeOutro() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
      <BackLink />
    </div>
  );
}
