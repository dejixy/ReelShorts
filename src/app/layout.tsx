import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Cinzel, Playfair_Display_SC, Familjen_Grotesk, Great_Vibes, Playfair_Display } from "next/font/google";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { Ticker } from "@/components/Ticker";
import { newReleases, top10 } from "@/lib/catalog";
import { BottomNav } from "@/components/BottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// UI text and headlines
const body = Familjen_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const display = Playfair_Display_SC({ variable: "--font-display", subsets: ["latin"], weight: ["700", "900"] });
// Poster title fonts
const serif = Playfair_Display({ variable: "--font-serif", subsets: ["latin"], weight: ["700", "900"], style: ["normal", "italic"] });
const script = Great_Vibes({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const condensed = Bebas_Neue({ variable: "--font-condensed", subsets: ["latin"], weight: "400" });
const royal = Cinzel({ variable: "--font-royal", subsets: ["latin"], weight: ["700", "900"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: ${SITE_TAGLINE}`, template: `%s · ${SITE_NAME}` },
  description: "Short vertical drama series. Bingeable episodes, each under 90 seconds.",
};

export const viewport: Viewport = {
  themeColor: "#07090c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

function tickerItems() {
  const fresh = newReleases().slice(0, 3).map((s) => ({
    label: "New",
    text: `${s.title}: episode ${Math.min(2, s.episodes.length)} just dropped`,
    href: `/series/${s.slug}`,
  }));
  const chart = top10().slice(0, 3).map((s, i) => ({
    label: `#${i + 1}`,
    text: `${s.title} on The Chart`,
    href: `/series/${s.slug}`,
  }));
  return fresh.flatMap((f, i) => [f, chart[i]]).filter(Boolean);
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${serif.variable} ${script.variable} ${condensed.variable} ${royal.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <Ticker items={tickerItems()} />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <BottomNav />
      </body>
    </html>
  );
}
