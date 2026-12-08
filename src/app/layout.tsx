import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/site-config";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// latin-ext is required for Serbian (č ć š ž đ).
const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: "italic",
});

const DESCRIPTION =
  "Pamela is an AI products studio from Belgrade, building practical AI apps and tools for real businesses and everyday people.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pamela — AI products studio",
    template: "%s · Pamela",
  },
  description: DESCRIPTION,
  openGraph: {
    siteName: "Pamela",
    type: "website",
    locale: "en_US",
    alternateLocale: ["sr_RS"],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pamela",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/pamela-ai-logo.png`,
  description: DESCRIPTION,
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Providers>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
