"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE_NAME } from "@/lib/site";
import { SearchIcon } from "./icons";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Discover" },
  { href: "/chart", label: "The Chart" },
  { href: "/my-list", label: "Saved" },
];

// Wordmark: "Reel" heavy, "Shorts" light, both in Archivo expanded, closed by a crimson full stop.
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
  const searchRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere to jump to search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
        scrolled ? "border-white/5 bg-background/95 md:bg-background/92 md:backdrop-blur-md" : "border-transparent bg-background"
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
          className="group/search relative ml-auto hidden h-10 w-80 items-center gap-2.5 overflow-hidden rounded-box border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-3 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition focus-within:border-white/30 focus-within:shadow-[0_0_0_3px_rgba(200,33,61,0.18)] hover:border-white/20 md:flex"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/browse${q ? `?q=${encodeURIComponent(q)}` : ""}`);
          }}
        >
          <SearchIcon className="h-4 w-4 shrink-0 text-cream/45 transition group-focus-within/search:text-accent" />
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a title or a trope"
            className="w-full bg-transparent outline-none placeholder:text-cream/35"
          />
          <kbd className="shrink-0 rounded-[4px] border border-white/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-cream/45 group-focus-within/search:hidden">
            /
          </kbd>
          <span className="pointer-events-none absolute inset-x-3 bottom-0 h-px scale-x-0 bg-accent transition duration-300 group-focus-within/search:scale-x-100" />
        </form>
        <Link
          href="/browse"
          className="ml-auto grid h-9 w-9 place-items-center rounded-box border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] md:hidden"
          aria-label="Search"
        >
          <SearchIcon className="h-[18px] w-[18px]" />
        </Link>
      </div>
    </header>
  );
}
