import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { ScrollRow } from "./ScrollRow";
import { PlayIcon } from "./icons";

// Signature row: each card is a still from the series, with its last line
// set low like a subtitle and one tap to watch.
export function HookRow({ items }: { items: Series[] }) {
  return (
    <ScrollRow title="Left on a cliffhanger" kicker="Cliffhangers">
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/watch/${s.slug}/1`}
          className="group relative flex aspect-[16/10] w-[82vw] max-w-[420px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-box bg-surface ring-1 ring-white/[0.06] md:w-[420px]"
        >
          {s.poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={s.poster}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              style={{ objectPosition: s.posterFocus ?? "center 30%", filter: "saturate(0.65) contrast(1.1) brightness(0.9)" }}
            />
          )}
          <div className="absolute inset-0 bg-[#0a1a33] opacity-35 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

          <div className="relative p-5 md:p-6">
            <p className="t-hook max-w-[34ch] text-lg font-medium leading-snug text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
              {s.hook}
            </p>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-3">
              <p className="truncate text-sm text-cream/60">{s.title}</p>
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white transition group-hover:text-accent">
                <PlayIcon className="h-3 w-3" /> Watch
              </span>
            </div>
          </div>
        </Link>
      ))}
    </ScrollRow>
  );
}
