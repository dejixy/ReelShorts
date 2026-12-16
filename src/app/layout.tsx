import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Familjen_Grotesk } from "next/font/google";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { Ticker } from "@/components/Ticker";
import { newReleases, top10 } from "@/lib/catalog";
import { BottomNav } from "@/components/BottomNav";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// The two ReelShorts typefaces. See the type system notes in globals.css.
const body = Familjen_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const display = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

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
  const fresh = newReleases().slice(0, 4).map((s) => ({
    label: "New",
    title: s.title,
    note: `Episode ${Math.min(2, s.episodes.length)} just dropped`,
    href: `/series/${s.slug}`,
  }));
  const chart = top10().slice(0, 4).map((s, i) => ({
    label: `#${i + 1}`,
    title: s.title,
    note: i === 0 ? "Top of The Chart" : "On The Chart",
    href: `/series/${s.slug}`,
  }));
  return fresh.flatMap((f, i) => [f, chart[i]]).filter(Boolean);
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} h-full antialiased`}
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
