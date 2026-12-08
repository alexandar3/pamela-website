import Image from "next/image";
import clsx from "clsx";

// Brand assets are rendered by scripts/render-chrome-logo.py.
export const LOGO_SRC = "/brand/pamela-ai-logo.png"; // 743x112 chrome wordmark
export const MONOGRAM_SRC = "/brand/pamela-p-monogram.png"; // 512x512 chrome "P"

/** Chrome "P" monogram, for small square spots (icons, menu tiles). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={MONOGRAM_SRC}
      alt=""
      width={64}
      height={64}
      className={clsx("object-contain", className)}
    />
  );
}

/** "PAMELA AI" liquid-chrome wordmark. */
export default function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={LOGO_SRC}
      alt="Pamela AI"
      width={743}
      height={112}
      priority={priority}
      className={clsx("h-6 w-auto sm:h-7", className)}
    />
  );
}
