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

// Wordmark: "REEL" in cream, "SHORTS" on a tilted danfo-yellow tag.
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-4xl" : "text-[1.65rem]";
  return (
    <Link href="/" className={`flex items-center font-display font-black uppercase leading-none tracking-tight ${text}`} aria-label={SITE_NAME}>
      <span>Reel</span>
      <span className="ml-0.5 inline-block -rotate-3 rounded-[3px] bg-accent px-1.5 pb-0.5 pt-1 text-[#141019] shadow-[2px_2px_0_var(--hot)]">
        Shorts
      </span>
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
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  active ? "bg-cream text-background" : "text-cream/70 hover:text-cream"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <form
          className="ml-auto hidden w-72 items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-2 text-sm md:flex"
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
