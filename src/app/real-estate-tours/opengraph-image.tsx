import { OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Pamela AI Real Estate Tours";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    label: "AI App · 01",
    title: "Turn listing photos into an AI virtual tour.",
    footer: "AI Real Estate Tours · From €20/video",
  });
}
