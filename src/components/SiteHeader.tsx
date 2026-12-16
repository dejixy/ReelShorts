"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_NAME } from "@/lib/site";
import { SearchIcon } from "./icons";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Discover" },
  { href: "/chart", label: "The Chart" },
  { href: "/my-list", label: "Saved" },
];

// Wordmark: "Reel" in heavy Bodoni, "Shorts" in light Bodoni, closed by a crimson full stop.
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-4xl" : "text-[1.65rem]";
  return (
    <Link href="/" className={`t-display flex items-baseline leading-none ${text}`} aria-label={SITE_NAME}>
      <span className="font-bold">Reel</span>
      <span className="font-normal">Shorts</span>
      <span className="ml-[0.08em] inline-block h-[0.18em] w-[0.18em] bg-accent" aria-hidden />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/watch")) return null;

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors ${
        scrolled ? "border-white/5 bg-background/92 backdrop-blur-md" : "border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-8 px-4 pt-[env(safe-area-inset-top)] md:h-16 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-box px-3 py-1.5 text-sm font-medium transition ${
                  active ? "bg-cream text-background" : "text-cream/70 hover:text-cream"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <form
          className="ml-auto hidden h-10 w-72 items-center gap-2 rounded-box border border-white/12 bg-surface px-3.5 text-sm focus-within:border-white/40 md:flex"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/browse${q ? `?q=${encodeURIComponent(q)}` : ""}`);
          }}
        >
          <SearchIcon className="h-4 w-4 text-cream/50" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a title, a trope, a city"
            className="w-full bg-transparent outline-none placeholder:text-cream/40"
          />
        </form>
        <Link href="/browse" className="ml-auto md:hidden" aria-label="Search">
          <SearchIcon className="h-6 w-6" />
        </Link>
      </div>
    </header>
  );
}
