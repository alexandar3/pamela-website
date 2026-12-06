"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/site-config";
import { SORTED_PRODUCTS, STATUS_LABEL, productHref } from "@/config/products";

export default function Footer() {
  const { t, lang } = useLanguage();
  const link = "text-[0.95rem] text-muted transition-colors hover:text-silver";

  return (
    <footer className="border-t border-hairline px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={t.common.homeLabel} className="inline-block rounded-md">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-muted">
              {t.common.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.common.footer.products}>
            <p className="micro text-faint">{t.common.footer.products}</p>
            <ul className="mt-5 space-y-3">
              {SORTED_PRODUCTS.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <Link href={productHref(p)} className={link}>
                    {p.name[lang]}
                  </Link>
                  {p.status !== "live" && (
                    <span className="micro text-faint">{STATUS_LABEL[p.status][lang]}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="micro text-faint">{t.common.footer.contact}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`} className={link}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-6 text-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="micro !tracking-[0.16em]">
            © 2026 Pamela. {t.common.footer.rights}
          </p>
          <p className="micro !tracking-[0.16em]">Belgrade · RS</p>
        </div>
      </div>
    </footer>
  );
}
