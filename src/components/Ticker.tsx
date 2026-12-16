"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type TickerItem = { label: string; text: string; href: string };

// Danfo-yellow news strip: new drops and chart moves, like a bus-stop headline board.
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
          className="flex shrink-0 items-center gap-2 px-5 font-display text-[15px] font-extrabold uppercase tracking-wide"
        >
          <span className="rounded-sm bg-[#141019] px-1.5 py-0.5 text-[11px] text-accent">{it.label}</span>
          <span>{it.text}</span>
          <span className="pl-5 text-[#141019]/40">✦</span>
        </Link>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden bg-accent py-1.5 text-[#141019]">
      <div className="animate-ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
