"use client";

import Link from "next/link";
import { formatDuration, type Episode } from "@/lib/catalog";
import { useProgress } from "@/lib/store";
import { CheckIcon, LockIcon, PlayIcon } from "./icons";

type Ep = Pick<Episode, "number" | "title" | "synopsis" | "durationSec" | "free">;

// Full episode list for the series page: number, title, what happens, state.
export function EpisodeList({ slug, episodes }: { slug: string; episodes: Ep[] }) {
  const p = useProgress()[slug];
  const watched = new Set(p?.watched ?? []);
  const nextUp = p ? (watched.has(p.episode) ? p.episode + 1 : p.episode) : 1;

  return (
    <ol className="divide-y divide-white/[0.06] overflow-hidden rounded-2xl bg-surface/60 ring-1 ring-white/5">
      {episodes.map((e) => {
        const isNext = e.number === nextUp;
        const seen = watched.has(e.number);
        return (
          <li key={e.number}>
            <Link
              href={`/watch/${slug}/${e.number}`}
              className={`group flex items-center gap-4 px-4 py-4 transition md:px-6 ${isNext ? "bg-accent/[0.08]" : "hover:bg-white/[0.04]"}`}
            >
              <span
                className={`w-9 shrink-0 text-center font-display text-3xl font-black leading-none ${
                  isNext ? "text-accent" : seen ? "text-cream/25" : "text-cream/60"
                }`}
              >
                {String(e.number).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className={`truncate font-bold ${seen ? "text-cream/50" : ""}`}>{e.title}</h3>
                  {isNext && (
                    <span className="shrink-0 rounded-sm bg-accent px-1.5 font-display text-[11px] font-black uppercase leading-5 text-[#141019]">
                      {p ? "Up next" : "Start here"}
                    </span>
                  )}
                  {!e.free && (
                    <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-gold">
                      <LockIcon className="h-3 w-3" /> Premium
                    </span>
                  )}
                </div>
                <p className="mt-0.5 line-clamp-2 text-sm text-cream/55">{e.synopsis}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 transition group-hover:border-accent group-hover:bg-accent group-hover:text-[#141019]">
                  {seen ? <CheckIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
                </span>
                <span className="font-mono text-[10px] text-cream/40">{formatDuration(e.durationSec)}</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
