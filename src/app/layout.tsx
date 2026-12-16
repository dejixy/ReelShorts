import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Cinzel, Geist, Great_Vibes, Playfair_Display } from "next/font/google";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { BottomNav } from "@/components/BottomNav";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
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
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${script.variable} ${condensed.variable} ${royal.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <BottomNav />
      </body>
    </html>
  );
}
