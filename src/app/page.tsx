import HomeHero from "@/components/home/HomeHero";
import { LegacyHashRedirect, ProductsSection, StudioSection } from "@/components/home/HomeSections";
import LetsTalk from "@/components/home/LetsTalk";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pamela — AI products studio",
  absoluteTitle: true,
  description:
    "Pamela is an AI products studio from Belgrade. We build practical AI apps and tools: AI Real Estate Tours, Pamela Swipe, and more on the way.",
  path: "/",
  keywords: ["Pamela", "AI studio", "AI apps", "AI tools", "Belgrade", "AI virtual tours", "Pamela Swipe"],
});

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />
      <HomeHero />
      <ProductsSection />
      <StudioSection />
      <LetsTalk />
    </>
  );
}
