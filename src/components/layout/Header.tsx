"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import Logo, { LogoMark } from "@/components/Logo";
import { StatusBadge } from "@/components/ui/primitives";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LANGUAGES } from "@/lib/i18n/translations";
import { WHATSAPP_URL } from "@/lib/site-config";
import {
  SORTED_PRODUCTS,
  STATUS_LABEL,
  productHref,
  productLabel,
  type Product,
} from "@/config/products";

function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.common.nav.language}
      className={clsx("micro flex items-center gap-2 text-faint", className)}
    >
      {LANGUAGES.map((code, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>|</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={code === lang}
            className={clsx(
              "py-1 transition-colors",
              code === lang ? "text-silver" : "text-muted hover:text-silver",
            )}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

function ProductIcon({ product, className }: { product: Product; className?: string }) {
  return (
    <span
      className={clsx(
        "flex shrink-0 items-center justify-center rounded-xl border border-hairline bg-white/[0.03]",
        className,
      )}
    >
      {product.icon ? (
        <Image src={product.icon} alt="" width={22} height={22} className="h-[22px] w-[22px]" />
      ) : (
        <LogoMark className="h-5 w-5" />
      )}
    </span>
  );
}

function ProductLink({ product, onNavigate }: { product: Product; onNavigate?: () => void }) {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const active = pathname?.replace(/\/$/, "") === productHref(product);
  return (
    <Link
      href={productHref(product)}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={clsx(
        "group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.05]",
        active && "bg-white/[0.04]",
      )}
    >
      <ProductIcon product={product} className="h-11 w-11" />
      <span className="min-w-0 flex-1">
        <span className="micro block text-faint">{productLabel(product, lang)}</span>
        <span className="mt-1 block text-[0.95rem] text-silver">{product.name[lang]}</span>
      </span>
      <StatusBadge status={product.status} label={STATUS_LABEL[product.status][lang]} />
    </Link>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // desktop products dropdown
  const [sheetOpen, setSheetOpen] = useState(false); // mobile menu
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const sheetId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state derived during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSheetOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSheetOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
  }, [sheetOpen]);

  const navLink =
    "rounded-full px-4 py-2 text-[0.85rem] text-muted transition-colors hover:text-silver";

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || sheetOpen
          ? "border-b border-hairline bg-ink-950/70 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8">
        <Link href="/" aria-label={t.common.homeLabel} className="rounded-md">
          <Logo priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((v) => !v)}
              className={clsx(navLink, "inline-flex items-center gap-1.5", menuOpen && "text-silver")}
            >
              {t.common.nav.products}
              <svg
                viewBox="0 0 12 12"
                width="10"
                height="10"
                aria-hidden
                className={clsx("transition-transform duration-300", menuOpen && "rotate-180")}
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            <div
              id={menuId}
              className={clsx(
                "absolute left-1/2 top-full w-[24rem] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-out-expo",
                menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="glass rounded-2xl !bg-ink-900/95 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
                {SORTED_PRODUCTS.map((p) => (
                  <ProductLink key={p.id} product={p} />
                ))}
                <Link
                  href="/#products"
                  className="micro mt-1 flex items-center justify-between rounded-xl border-t border-hairline px-3 pb-2 pt-4 text-muted hover:text-silver"
                >
                  {t.common.allProducts} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
          <Link href="/#about" className={navLink}>
            {t.common.nav.about}
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={navLink}>
            {t.common.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher className="hidden md:flex" />
          <button
            type="button"
            className="glass flex h-10 w-10 items-center justify-center rounded-full md:hidden"
            aria-expanded={sheetOpen}
            aria-controls={sheetId}
            aria-label={sheetOpen ? t.common.nav.close : t.common.nav.menu}
            onClick={() => setSheetOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span
                className={clsx(
                  "absolute left-0 h-px w-4 bg-silver transition-transform duration-300",
                  sheetOpen ? "top-1.5 rotate-45" : "top-0.5",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-px w-4 bg-silver transition-transform duration-300",
                  sheetOpen ? "top-1.5 -rotate-45" : "top-2.5",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id={sheetId}
        hidden={!sheetOpen}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-ink-950/95 px-5 pb-10 pt-6 md:hidden"
      >
        <p className="micro px-3 text-faint">{t.common.nav.products}</p>
        <div className="mt-3 space-y-1">
          {SORTED_PRODUCTS.map((p) => (
            <ProductLink key={p.id} product={p} onNavigate={() => setSheetOpen(false)} />
          ))}
        </div>
        <div className="mt-8 border-t border-hairline">
          <Link
            href="/#about"
            onClick={() => setSheetOpen(false)}
            className="display flex items-center justify-between border-b border-hairline px-3 py-5 text-2xl text-silver"
          >
            {t.common.nav.about} <span aria-hidden className="text-muted">→</span>
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="display flex items-center justify-between border-b border-hairline px-3 py-5 text-2xl text-silver"
          >
            {t.common.nav.contact} <span aria-hidden className="text-muted">↗</span>
          </a>
        </div>
        <LanguageSwitcher className="mt-8 px-3" />
      </div>
    </header>
  );
}
