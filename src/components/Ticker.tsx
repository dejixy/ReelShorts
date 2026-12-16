"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type TickerItem = { label: string; text: string; href: string };

// Quiet news strip: new drops and chart moves.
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
          className="flex shrink-0 items-center gap-2.5 px-6 text-[13px] font-medium tracking-wide text-cream/70 hover:text-cream"
        >
          <span className="rounded-sm bg-accent px-1.5 py-px text-[10px] font-bold uppercase tracking-wider text-white">{it.label}</span>
          <span>{it.text}</span>
          <span className="pl-6 text-cream/20">/</span>
        </Link>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-white/5 bg-surface/70 py-2">
      <div className="animate-ticker flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
