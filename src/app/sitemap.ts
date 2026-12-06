import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { SORTED_PRODUCTS, productHref } from "@/config/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...SORTED_PRODUCTS.map((p) => ({
      url: `${SITE_URL}${productHref(p)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
