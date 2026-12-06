import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";

/** Per-page metadata with matching canonical, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Skip the "· Pamela" title template (homepage). */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${SITE_URL}${path}` },
    twitter: { title, description },
  };
}
