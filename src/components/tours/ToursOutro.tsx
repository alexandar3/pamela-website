"use client";

import LetsTalk from "@/components/home/LetsTalk";
import BackLink from "@/components/ui/BackLink";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function ToursOutro() {
  const { t } = useLanguage();
  return (
    <>
      <LetsTalk line={t.tours.final.line} masthead={t.home.contact.masthead.replace(/^N°\d+ · /, "")} sub={t.tours.hero.sub} />
      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
        <BackLink />
      </div>
    </>
  );
}
