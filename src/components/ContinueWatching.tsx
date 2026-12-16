"use client";

import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { useProgress } from "@/lib/store";
import { Poster } from "./Poster";
import { PlayIcon } from "./icons";
import { ScrollRow } from "./ScrollRow";

export function ContinueWatching({ all }: { all: Series[] }) {
  const progress = useProgress();
  const items = all
    .filter((s) => progress[s.slug])
    .map((s) => {
      const p = progress[s.slug];
      const done = p.watched?.includes(p.episode);
      const ep = done ? Math.min(p.episode + 1, s.episodes.length) : p.episode;
      const pct = ((p.watched?.length ?? 0) / s.episodes.length) * 100;
      return { s, ep, pct, at: p.at };
    })
    .sort((a, b) => b.at - a.at);

  if (items.length === 0) return null;

  return (
    <ScrollRow title="Finish what you started" kicker="Continue">
      {items.map(({ s, ep, pct }) => (
        <Link key={s.slug} href={`/watch/${s.slug}/${ep}`} className="group block w-[30vw] max-w-[150px] shrink-0 snap-start md:w-[160px] md:max-w-none">
          <div className="relative overflow-hidden rounded-box">
            <Poster series={s} size="sm" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white backdrop-blur transition group-hover:scale-110">
                <PlayIcon className="ml-0.5 h-5 w-5" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/60">
              <div className="h-full bg-accent" style={{ width: `${Math.max(pct, 4)}%` }} />
            </div>
          </div>
          <p className="t-display mt-2 text-base">{s.title}</p>
          <p className="text-[11px] text-cream/50">Episode {ep} of {s.episodes.length}</p>
        </Link>
      ))}
    </ScrollRow>
  );
}
