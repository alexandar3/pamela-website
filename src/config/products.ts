// ---------------------------------------------------------------------------
// Product registry — the single source of truth for every Pamela product.
//
// The homepage tiles, the nav "Products" dropdown, the footer links and the
// sitemap are all generated from this list. To launch a new AI app:
//   1. add one entry below (pick the next `order`), and
//   2. create its page at src/app/<slug>/page.tsx.
// The "Coming soon" tile on the homepage renumbers itself automatically.
// ---------------------------------------------------------------------------
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/site-config";

export type Localized = { en: string; sr: string };

export type ProductStatus = "live" | "beta" | "soon";

export type ProductCta = {
  label: Localized;
  href: string;
  external?: boolean;
  /** Renders as a file download (`<a download>`). */
  download?: boolean;
};

export type ProductPreview =
  /** Muted looping clip that plays when the tile is hovered / focused. */
  | { kind: "video"; src: string; poster: string }
  /** The HTML/CSS swipe-card mockup. */
  | { kind: "swipe" }
  | { kind: "image"; src: string; alt: string };

export type Product = {
  id: string;
  /** URL path segment: the page lives at `/${slug}`. */
  slug: string;
  /** Display position (1-based). Also used for "AI APP · 01" style labels. */
  order: number;
  name: Localized;
  tagline: Localized;
  /** Category label, shown as "<CATEGORY> · 0<order>". */
  category: Localized;
  status: ProductStatus;
  version?: string;
  price: Localized;
  /** Square icon (used in nav / footer / tile corner). */
  icon?: string;
  preview: ProductPreview;
  primaryCta: ProductCta;
  secondaryCta?: ProductCta;
  seo: { title: string; description: string };
};

export const PRODUCTS: Product[] = [
  {
    id: "real-estate-tours",
    slug: "real-estate-tours",
    order: 1,
    name: { en: "AI Real Estate Tours", sr: "AI ture nekretnina" },
    tagline: {
      en: "Turn listing photos into a cinematic AI walkthrough video.",
      sr: "Pretvori fotografije nekretnine u filmski AI video obilazak.",
    },
    category: { en: "AI App", sr: "AI aplikacija" },
    status: "live",
    price: { en: "From €20/video", sr: "Od 20€/video" },
    preview: {
      kind: "video",
      src: "/videos/main-preview.mp4",
      poster: "/videos/main-poster.webp",
    },
    primaryCta: {
      label: { en: "Book a call", sr: "Zakažite poziv" },
      href: CALENDLY_URL,
      external: true,
    },
    secondaryCta: {
      label: { en: "Chat with us", sr: "Pišite nam" },
      href: WHATSAPP_URL,
      external: true,
    },
    seo: {
      title: "AI Real Estate Tours — listing photos to video",
      description:
        "Pamela turns real estate listing photos into cinematic AI-built virtual tour videos. No camera, no film crew, no shoot to schedule. From €20 per video.",
    },
  },
  {
    id: "swipe",
    slug: "swipe",
    order: 2,
    name: { en: "Pamela Swipe", sr: "Pamela Swipe" },
    tagline: {
      en: "Swipe through used cars like it's Tinder. Right to save, left to skip.",
      sr: "Polovni automobili kao na Tinderu. Udesno sačuvaj, ulevo preskoči.",
    },
    category: { en: "AI Extension", sr: "AI ekstenzija" },
    status: "beta",
    version: "0.9.2",
    price: { en: "Free", sr: "Besplatno" },
    icon: "/products/swipe/logo.svg",
    preview: { kind: "swipe" },
    primaryCta: {
      label: { en: "Download for Chrome", sr: "Preuzmi za Chrome" },
      href: "/downloads/pamela-swipe-extension.zip",
      download: true,
    },
    secondaryCta: {
      label: { en: "How to install", sr: "Kako se instalira" },
      href: "#install",
    },
    seo: {
      title: "Pamela Swipe — swipe through used cars in Serbia",
      description:
        "A free Chrome extension that turns polovniautomobili.com listings into swipeable cards. Right to save, left to skip.",
    },
  },
];

export const SORTED_PRODUCTS = [...PRODUCTS].sort((a, b) => a.order - b.order);

export function productHref(p: Product) {
  return `/${p.slug}`;
}

export function getProduct(id: string): Product {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** "AI APP · 01" */
export function productLabel(p: Product, lang: keyof Localized) {
  return `${p.category[lang]} · ${pad2(p.order)}`;
}

export const STATUS_LABEL: Record<ProductStatus, Localized> = {
  live: { en: "Live", sr: "Aktivno" },
  beta: { en: "Beta", sr: "Beta" },
  soon: { en: "Coming soon", sr: "Uskoro" },
};
