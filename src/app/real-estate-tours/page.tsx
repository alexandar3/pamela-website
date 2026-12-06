import ToursHero from "@/components/tours/ToursHero";
import { AboutProduct, CaseStudy, HowItWorks, Stats, WhyVirtual } from "@/components/tours/ToursSections";
import ToursOutro from "@/components/tours/ToursOutro";
import { getProduct, productHref } from "@/config/products";
import { pageMetadata } from "@/lib/seo";

const product = getProduct("real-estate-tours");

export const metadata = pageMetadata({
  ...product.seo,
  path: productHref(product),
  keywords: [
    "AI virtual tours",
    "AI real estate video",
    "virtual tour video",
    "listing video",
    "real estate marketing",
    "Pamela",
  ],
});

export default function RealEstateToursPage() {
  return (
    <>
      <ToursHero />
      <Stats />
      <HowItWorks />
      <CaseStudy />
      <AboutProduct />
      <WhyVirtual />
      <ToursOutro />
    </>
  );
}
