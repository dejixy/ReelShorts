import type { Series } from "@/lib/catalog";

// 9:16 poster. Uses real artwork when `poster` is set, otherwise a generated
// gradient with the title so the site looks finished before art exists.
export function Poster({
  series,
  className = "",
  large = false,
}: {
  series: Series;
  className?: string;
  large?: boolean;
}) {
  const [a, b] = series.palette;
  return (
    <div
      className={`relative aspect-[9/16] overflow-hidden rounded-2xl ${className}`}
      style={{ background: `linear-gradient(160deg, ${a} 0%, #0a0a0b 55%, ${b} 140%)` }}
    >
      {series.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={series.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div
          className="absolute -inset-1/4 opacity-50 blur-3xl animate-drift"
          style={{ background: `radial-gradient(circle at 30% 30%, ${b}, transparent 55%)` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3">
        {series.status === "coming-soon" && (
          <span className="mb-2 inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
            Coming soon
          </span>
        )}
        <h3 className={`font-extrabold leading-tight tracking-tight ${large ? "text-3xl" : "text-base"}`}>
          {series.title}
        </h3>
        {!large && (
          <p className="mt-1 text-[11px] text-white/60">{series.genres.join(" · ")}</p>
        )}
      </div>
    </div>
  );
}
