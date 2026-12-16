import Link from "next/link";
import { formatViews, isNew, rankOf, type Series } from "@/lib/catalog";
import { NewBadge, Poster, Top10Badge } from "./Poster";
import { EyeIcon } from "./icons";

// Poster, title, then the hook line. Every card sells the cliffhanger, not the genre.
export function SeriesCard({
  series,
  width = "w-[38vw] max-w-[180px] md:w-[200px] md:max-w-none",
  showHook = true,
}: {
  series: Series;
  width?: string;
  showHook?: boolean;
}) {
  const rank = rankOf(series.slug);
  const badge = rank && rank <= 3 ? <Top10Badge rank={rank} /> : isNew(series) ? <NewBadge /> : undefined;
  return (
    <Link href={`/series/${series.slug}`} className={`group block shrink-0 snap-start ${width}`}>
      <Poster
        series={series}
        badge={badge}
        className="transition duration-300 group-hover:-translate-y-1 group-hover:-rotate-1 group-hover:shadow-[6px_6px_0_var(--accent)]"
      />
      <h3 className="mt-2.5 line-clamp-1 text-[15px] font-bold leading-snug">{series.title}</h3>
      {showHook && (
        <p className="mt-0.5 line-clamp-2 font-serif text-[13px] italic leading-snug text-cream/60">{series.hook}</p>
      )}
      <p className="mt-1 flex items-center gap-1 text-[11px] text-cream/40">
        <EyeIcon className="h-3 w-3" /> {formatViews(series.views)} · {series.episodes.length} eps
      </p>
    </Link>
  );
}
