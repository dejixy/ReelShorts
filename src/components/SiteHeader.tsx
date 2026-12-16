"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_NAME } from "@/lib/site";
import { SearchIcon } from "./icons";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse" },
  { href: "/my-list", label: "My List" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1.5 text-xl font-black tracking-tight">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-accent to-orange-400 text-sm text-white">
        ▶
      </span>
      <span>
        Reel<span className="text-accent">Shorts</span>
      </span>
      <span className="sr-only">{SITE_NAME}</span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/watch")) return null;

  return (
    <header
      className={`sticky top-0 z-30 transition-colors ${
        scrolled ? "bg-background/90 backdrop-blur-md" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4 pt-[env(safe-area-inset-top)] md:h-16 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={active ? "text-accent" : "text-white/80 hover:text-white"}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <form
          className="ml-auto hidden w-72 items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm md:flex"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/browse${q ? `?q=${encodeURIComponent(q)}` : ""}`);
          }}
        >
          <SearchIcon className="h-4 w-4 text-white/50" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search series"
            className="w-full bg-transparent outline-none placeholder:text-white/40"
          />
        </form>
        <Link href="/browse" className="ml-auto md:hidden" aria-label="Search">
          <SearchIcon className="h-6 w-6" />
        </Link>
      </div>
    </header>
  );
}
