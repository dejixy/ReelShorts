"use client";

import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { useMyList } from "@/lib/store";
import { SeriesCard } from "./SeriesCard";

export function MyListGrid({ all }: { all: Series[] }) {
  const list = useMyList();
  const items = list.map((slug) => all.find((s) => s.slug === slug)).filter((s): s is Series => !!s);

  if (items.length === 0) {
    return (
      <div className="mt-10 rounded-box border border-white/10 bg-surface/50 px-6 py-14 text-center">
        <p className="t-display text-3xl">Nothing saved yet.</p>
        <p className="mt-2 text-sm text-cream/50">Tap Save on any series to keep it here.</p>
        <Link href="/browse" className="btn btn-primary mt-6">
          Find something to watch
        </Link>
      </div>
    );
  }
  return (
    <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
      {items.map((s) => (
        <SeriesCard key={s.slug} series={s} width="w-full" />
      ))}
    </div>
  );
}
