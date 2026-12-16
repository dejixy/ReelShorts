import Link from "next/link";
import { formatViews, isNew, rankOf, type Series } from "@/lib/catalog";
import { NewBadge, Poster, Top10Badge } from "./Poster";
import { EyeIcon, PlayIcon } from "./icons";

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
      <div className="relative">
        <Poster
          series={series}
          badge={badge}
          className="transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-12px_rgba(200,33,61,0.55)] group-hover:ring-1 group-hover:ring-white/15"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 hidden translate-y-2 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white opacity-0 transition duration-300 group-hover:-translate-y-1 group-hover:opacity-100 md:flex">
          <PlayIcon className="h-3 w-3" /> Ep 1
        </span>
      </div>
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
