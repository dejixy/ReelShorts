import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { ScrollRow } from "./ScrollRow";
import { ChevronRight } from "./icons";

// Signature row: the last line of a story, big, with one tap to find out what happens.
export function HookRow({ items }: { items: Series[] }) {
  return (
    <ScrollRow title="Left on a cliffhanger" kicker="Cliffhangers">
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/watch/${s.slug}/1`}
          className="group relative flex w-[82vw] max-w-[420px] shrink-0 snap-start overflow-hidden rounded-box bg-surface md:w-[420px]"
        >
          <div className="adire absolute inset-0 opacity-[0.05]" />
          <div className="absolute inset-y-0 left-0 w-1.5" style={{ background: s.palette[1] }} />
          <div className="relative flex min-w-0 flex-1 flex-col justify-between gap-6 p-6">
            <p className="t-hook text-lg font-medium leading-snug md:text-xl">{s.hook}</p>
            <div>
              <p className="truncate text-sm text-cream/50">{s.title}</p>
              <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-accent">
                Watch Ep 1 <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </p>
            </div>
          </div>
          <Poster series={s} size="sm" className="relative my-4 mr-4 w-20 shrink-0 self-center md:w-24" />
        </Link>
      ))}
    </ScrollRow>
  );
}
