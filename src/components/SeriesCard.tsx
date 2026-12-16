import Link from "next/link";
import { formatViews, isNew, rankOf, type Series } from "@/lib/catalog";
import { NewBadge, Poster, Top10Badge } from "./Poster";
import { EyeIcon } from "./icons";

// Poster + title + genre line + views. Used in every row and grid.
export function SeriesCard({
  series,
  width = "w-[34vw] max-w-[170px] md:w-[190px] md:max-w-none",
  showTags = false,
}: {
  series: Series;
  width?: string;
  showTags?: boolean;
}) {
  const rank = rankOf(series.slug);
  const badge = rank ? <Top10Badge rank={rank} /> : isNew(series) ? <NewBadge /> : undefined;
  return (
    <Link href={`/series/${series.slug}`} className={`group block shrink-0 snap-start ${width}`}>
      <Poster series={series} badge={badge} className="transition duration-300 group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-white/30" />
      <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">{series.title}</h3>
      {showTags ? (
        <div className="mt-1.5 flex flex-wrap gap-1">
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">{series.tags[0]}</span>
          <span className="flex items-center gap-1 text-[10px] text-white/50">
            <EyeIcon className="h-3 w-3" /> {formatViews(series.views)}
          </span>
        </div>
      ) : (
        <p className="mt-0.5 line-clamp-1 text-[11px] text-white/50">{series.genres.slice(0, 2).join(" • ")}</p>
      )}
    </Link>
  );
}
