import { OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Pamela Swipe — Chrome extension";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    label: "AI Extension · 02 · Beta",
    title: "Find love on four wheels. Swipe the rest.",
    footer: "Pamela Swipe · Free for Chrome",
  });
}
