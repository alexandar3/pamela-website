import { OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Pamela — AI products studio";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    label: "AI Products Studio",
    title: "We build AI tools that actually get used.",
    footer: "AI Real Estate Tours · Pamela Swipe",
  });
}
