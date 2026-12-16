"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSeries } from "@/lib/catalog";
import { useProgress } from "@/lib/store";
import { ChartIcon, HomeIcon, ListIcon, PlayIcon, SearchIcon } from "./icons";

const LEFT = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/browse", label: "Discover", Icon: SearchIcon },
];
const RIGHT = [
  { href: "/chart", label: "Chart", Icon: ChartIcon },
  { href: "/my-list", label: "Saved", Icon: ListIcon },
];

// The one-tap binge button: continues whatever you watched last.
function useNextUp() {
  const progress = useProgress();
  const last = Object.entries(progress).sort((a, b) => b[1].at - a[1].at)[0];
  if (!last) return { href: "/watch/bride-price/1", label: "Start" };
  const [slug, p] = last;
  const total = getSeries(slug)?.episodes.length ?? 1;
  const done = p.watched?.includes(p.episode);
  const ep = done ? Math.min(p.episode + 1, total) : p.episode;
  return { href: `/watch/${slug}/${ep}`, label: `Ep ${ep}` };
}

export function BottomNav() {
  const pathname = usePathname();
  const next = useNextUp();
  if (pathname.startsWith("/watch")) return null;

  const item = ({ href, label, Icon }: (typeof LEFT)[number]) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        className={`flex flex-1 flex-col items-center gap-1 pt-2 text-[10px] font-semibold ${active ? "text-accent" : "text-cream/55"}`}
      >
        <Icon className="h-[22px] w-[22px]" />
        {label}
      </Link>
    );
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="relative flex items-start">
        {LEFT.map(item)}
        <div className="flex flex-1 justify-center">
          <Link
            href={next.href}
            className="-mt-5 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-accent text-[#141019] shadow-[0_6px_0_var(--hot)] ring-4 ring-background transition active:translate-y-1 active:shadow-[0_2px_0_var(--hot)]"
            aria-label={`Play ${next.label}`}
          >
            <PlayIcon className="ml-0.5 h-6 w-6" />
            <span className="font-display text-xs font-black uppercase leading-none">{next.label}</span>
          </Link>
        </div>
        {RIGHT.map(item)}
      </div>
    </nav>
  );
}
