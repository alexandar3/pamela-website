"use client";

import Headline from "@/components/ui/Headline";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { ChromeBlob, Masthead } from "@/components/ui/primitives";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/site-config";

/** Big thin "Let's talk" line with pill CTAs. Reused at the end of every page. */
export default function LetsTalk({
  line,
  masthead,
  sub,
}: {
  line?: string;
  masthead?: string;
  sub?: string;
}) {
  const { t } = useLanguage();
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <ChromeBlob className="pointer-events-none absolute -bottom-[40%] left-1/2 w-[34rem] -translate-x-1/2 opacity-25 blur-[2px]" />
      <div className="relative mx-auto max-w-6xl text-center">
        <Masthead>{masthead ?? t.home.contact.masthead}</Masthead>
        <Headline
          text={line ?? t.home.contact.line}
          className="mx-auto mt-12 text-[clamp(3.25rem,11vw,9rem)] text-white"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-md text-muted">{sub ?? t.home.contact.sub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <PillButton href={CALENDLY_URL} external>
              {t.common.bookCall}
            </PillButton>
            <PillButton href={WHATSAPP_URL} external variant="secondary">
              {t.common.whatsapp}
            </PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
