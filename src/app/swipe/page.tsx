import {
  SwipeFaq,
  SwipeFeatures,
  SwipeHero,
  SwipeInstall,
  SwipeOutro,
} from "@/components/swipe/SwipeSections";
import { getProduct, productHref } from "@/config/products";
import { pageMetadata } from "@/lib/seo";

const product = getProduct("swipe");

export const metadata = pageMetadata({
  ...product.seo,
  path: productHref(product),
  keywords: [
    "Pamela Swipe",
    "polovni automobili",
    "used cars Serbia",
    "Chrome extension",
    "car shopping",
    "swipe",
  ],
});

export default function SwipePage() {
  return (
    <>
      <SwipeHero />
      <SwipeFeatures />
      <SwipeInstall />
      <SwipeFaq />
      <SwipeOutro />
    </>
  );
}
