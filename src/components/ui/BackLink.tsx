"use client";

import Link from "next/link";
import clsx from "clsx";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

/** "← All products" breadcrumb back to the hub. */
export default function BackLink({ current, className }: { current?: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <nav aria-label="Breadcrumb" className={clsx("micro flex items-center gap-3 text-muted", className)}>
      <Link href="/#products" className="group inline-flex items-center gap-2 transition-colors hover:text-silver">
        <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
        {t.common.allProducts}
      </Link>
      {current && (
        <>
          <span aria-hidden className="text-faint">/</span>
          <span aria-current="page" className="text-steel-200">
            {current}
          </span>
        </>
      )}
    </nav>
  );
}
