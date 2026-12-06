"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";

// reducedMotion="user": Framer skips transform animations for visitors with
// prefers-reduced-motion (opacity fades still run, gently).
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageProvider>
  );
}
