"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type TickerItem = { label: string; title: string; note: string; href: string };

// "Now showing" strip, cut like a length of film: sprocket holes along both
// edges, a pinned crimson slate on the left, and the reel running underneath.
export function Ticker({ items }: { items: TickerItem[] }) {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((it, i) => (
        <Link
          key={i}
          href={it.href}
          tabIndex={hidden ? -1 : 0}
          className="group flex shrink-0 items-center gap-3 pl-7"
        >
          <span className={`badge ${it.label === "New" ? "bg-cream text-black" : ""}`}>{it.label}</span>
          <span className="t-display text-[15px] font-semibold text-cream/90 transition group-hover:text-white">
            {it.title}
          </span>
          <span className="text-xs text-cream/45">{it.note}</span>
          <span className="ml-4 h-1.5 w-1.5 rotate-45 bg-accent/80" aria-hidden />
        </Link>
      ))}
    </div>
  );
  return (
    <div className="filmstrip relative border-y border-white/[0.06] bg-[#05070a]">
      <div className="flex items-stretch">
        <div className="relative z-10 flex shrink-0 items-center gap-2 bg-accent pl-4 pr-5 text-white [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)] md:pl-8">
          <span className="animate-live h-1.5 w-1.5 rounded-full bg-white" />
          <span className="t-label text-[10px] text-white">Now<span className="hidden sm:inline"> showing</span></span>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_92%,transparent)]">
          <div className="animate-ticker flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
