import Link from "next/link";
import type { Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { ScrollRow } from "./ScrollRow";

// Netflix-style ranked row: big outlined number tucked behind each poster.
export function Top10Row({ items }: { items: Series[] }) {
  return (
    <ScrollRow title="Top 10 today" moreHref="/browse">
      {items.map((s, i) => (
        <Link key={s.slug} href={`/series/${s.slug}`} className="group flex shrink-0 snap-start items-end">
          <span className="rank-number -mr-4 select-none font-condensed text-[7.5rem] leading-[0.8] md:-mr-5 md:text-[10rem]">
            {i + 1}
          </span>
          <Poster series={s} size="sm" className="relative w-[26vw] max-w-[130px] transition group-hover:-translate-y-1 md:w-[150px] md:max-w-none" />
        </Link>
      ))}
    </ScrollRow>
  );
}
