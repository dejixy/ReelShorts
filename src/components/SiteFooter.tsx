"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GENRES, genreSlug } from "@/lib/catalog";
import { Logo, NAV } from "./SiteHeader";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/watch")) return null;
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/5 bg-[#0a0916] pb-28 md:pb-10">
      <div className="adire-lines absolute inset-x-0 top-0 h-3 opacity-[0.12]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-xs font-serif text-lg italic leading-snug text-cream/70">
            Drama that fits between stops. Every episode under 90 seconds, every ending a reason to stay.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-black uppercase tracking-[0.2em] text-accent">Watch</h3>
          <ul className="mt-3 space-y-2 text-sm text-cream/60">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-cream">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-black uppercase tracking-[0.2em] text-accent">Moods</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-cream/60">
            {GENRES.map((g) => (
              <li key={g}><Link href={`/browse/${genreSlug(g)}`} className="hover:text-cream">{g}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-cream/35 md:px-8">
        <span>© {new Date().getFullYear()} ReelShorts. Made in Lagos. Watched everywhere.</span>
        <span>Test build. Series, views and charts are sample data. <a href="/credits" className="underline hover:text-cream">Photo credits</a></span>
      </div>
    </footer>
  );
}
