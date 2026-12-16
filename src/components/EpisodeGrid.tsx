"use client";

import Link from "next/link";
import type { Episode } from "@/lib/catalog";
import { useProgress } from "@/lib/store";
import { LockIcon } from "./icons";

type Ep = Pick<Episode, "number" | "title" | "free">;

// Numbered episode tiles: current one highlighted, watched ones dimmed, premium locked.
export function EpisodeGrid({
  slug,
  episodes,
  current,
  onPick,
  compact = false,
}: {
  slug: string;
  episodes: Ep[];
  current?: number;
  onPick?: () => void;
  compact?: boolean;
}) {
  const p = useProgress()[slug];
  const watched = new Set(p?.watched ?? []);
  const here = current ?? p?.episode;

  return (
    <div className={`grid gap-2 ${compact ? "grid-cols-5" : "grid-cols-5 sm:grid-cols-8 md:grid-cols-10"}`}>
      {episodes.map((e) => {
        const isHere = e.number === here;
        return (
          <Link
            key={e.number}
            href={`/watch/${slug}/${e.number}`}
            onClick={onPick}
            title={e.title}
            className={`relative grid aspect-square place-items-center rounded-lg text-base font-bold transition ${
              isHere
                ? "bg-accent text-[#141019]"
                : watched.has(e.number)
                  ? "bg-surface/50 text-cream/30 line-through decoration-2"
                  : "bg-surface text-cream hover:bg-white/10"
            }`}
          >
            {e.number}
            {!e.free && (
              <span className="absolute right-1 top-1 text-gold">
                <LockIcon className="h-3 w-3" />
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
