"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { parseProgress, PROGRESS_KEY } from "@/lib/track";

type Item = { slug: string; title: string; total: number };

const subscribe = () => () => {};
const getSnapshot = () => (typeof window === "undefined" ? "{}" : localStorage.getItem(PROGRESS_KEY) ?? "{}");
const getServerSnapshot = () => "{}";

export function ContinueWatching({ series }: { series: Item[] }) {
  // Server and hydration render use "{}", then the client re-renders with saved progress
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const progress = parseProgress(raw);
  const items = series
    .filter((s) => progress[s.slug])
    .map((s) => ({ ...s, episode: progress[s.slug].episode, at: progress[s.slug].at }))
    .sort((a, b) => b.at - a.at);

  if (items.length === 0) return null;

  return (
    <section className="px-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">Continue watching</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar">
        {items.map((s) => {
          const nextEp = Math.min(s.episode + 1, s.total);
          return (
            <Link
              key={s.slug}
              href={`/watch/${s.slug}/${nextEp}`}
              className="shrink-0 rounded-xl bg-white/10 px-4 py-3 text-sm hover:bg-white/15"
            >
              <div className="font-bold">{s.title}</div>
              <div className="text-white/60">Up next: Episode {nextEp}</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
