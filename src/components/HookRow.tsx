import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { ScrollRow } from "./ScrollRow";
import { ChevronRight } from "./icons";

// Signature row: the last line of a story, big, with one tap to find out what happens.
export function HookRow({ items }: { items: Series[] }) {
  return (
    <ScrollRow title="Left on a cliffhanger" kicker="The last line. You know you want the next one.">
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/watch/${s.slug}/1`}
          className="group relative flex w-[82vw] max-w-[440px] shrink-0 snap-start overflow-hidden rounded-xl bg-surface md:w-[440px]"
        >
          <div className="adire absolute inset-0 opacity-[0.05]" />
          <div className="absolute inset-y-0 left-0 w-1.5" style={{ background: s.palette[1] }} />
          <div className="relative flex min-w-0 flex-1 flex-col justify-between gap-4 p-5 pl-6">
            <p className="font-serif text-xl italic leading-snug md:text-2xl">{s.hook}</p>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-cream/50">{s.title}</p>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-accent">
                What happens next <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </p>
            </div>
          </div>
          <Poster series={s} size="sm" className="relative m-3 w-24 shrink-0 self-center md:w-28" />
        </Link>
      ))}
    </ScrollRow>
  );
}
