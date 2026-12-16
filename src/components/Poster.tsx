import type { Series, TitleFont } from "@/lib/catalog";
import { SITE_NAME } from "@/lib/site";
import { Motif } from "./Motif";

const fontClass: Record<TitleFont, string> = {
  serif: "font-serif font-black italic tracking-tight",
  script: "font-script font-normal",
  condensed: "font-condensed uppercase tracking-wide",
  royal: "font-royal font-black uppercase tracking-wider",
};

// Size tuning per title font (script runs small, condensed runs narrow)
const scale: Record<TitleFont, number> = { serif: 1, script: 1.15, condensed: 1.25, royal: 0.85 };

// 9:16 poster. Uses real artwork when `poster` is set, otherwise a generated
// cinematic poster (gradient, light, grain, symbol and styled title).
export function Poster({
  series,
  size = "md",
  badge,
  bare = false,
  className = "",
}: {
  series: Series;
  size?: "sm" | "md" | "lg";
  badge?: React.ReactNode;
  // Hide title and labels, for tiny thumbnails
  bare?: boolean;
  className?: string;
}) {
  const [a, b] = series.palette;
  // Title scales with the poster's own width (container query units)
  const titleSize = `${11 * scale[series.font]}cqw`;

  return (
    <div
      className={`@container relative aspect-[9/16] overflow-hidden rounded-md bg-surface shadow-lg shadow-black/50 ${className}`}
      style={{ background: `linear-gradient(165deg, ${a} 0%, #0a0a0a 62%, ${b}55 120%), #0a0a0a` }}
    >
      {series.poster ? (
        <>
          {/* Photo key art, graded toward the series colour so the row stays coherent */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={series.poster}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
            style={{ objectPosition: series.posterFocus ?? "center", filter: "saturate(0.72) contrast(1.08) brightness(0.88)" }}
          />
          {/* cold grade: blue shadows plus a whisper of the series colour */}
          <div className="absolute inset-0 bg-[#0a1a33] mix-blend-multiply opacity-40" />
          <div className="absolute inset-0 mix-blend-color opacity-15" style={{ background: a }} />
          <div className="grain absolute inset-0 opacity-30" />
          <div className="absolute inset-[6px] rounded-[3px] border border-white/10" />
        </>
      ) : (
        <>
          {/* key light */}
          <div
            className="absolute -top-1/4 left-1/2 h-3/4 w-[140%] -translate-x-1/2 opacity-70"
            style={{ background: `radial-gradient(ellipse at 50% 30%, ${b}aa, transparent 60%)` }}
          />
          {/* symbol */}
          <Motif
            name={series.motif}
            className="absolute left-1/2 top-[14%] w-[68%] -translate-x-1/2 opacity-80 drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]"
          />
          {/* adire cloth texture */}
          <div className="adire absolute inset-0 opacity-[0.045]" />
          <div className="grain absolute inset-0 opacity-40" />
          {/* printed-poster inner frame */}
          <div className="absolute inset-[6px] rounded-[3px] border border-cream/15" />
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {badge && <div className="absolute left-0 top-0">{badge}</div>}
      {series.original && !bare && (
        <div className="absolute right-2.5 top-2.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-gold">
          Original
        </div>
      )}

      {!bare && (
        <div className="absolute inset-x-0 bottom-0 p-3 text-center">
          <div
            className={`${fontClass[series.font]} break-words leading-[0.95] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]`}
            style={{ fontSize: titleSize, color: series.font === "royal" ? "var(--gold)" : undefined }}
          >
            {series.title}
          </div>
          {size === "lg" && (
            <div className="mt-2 text-[8px] font-semibold uppercase tracking-[0.35em] text-white/50">
              {SITE_NAME}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Top10Badge({ rank }: { rank: number }) {
  return (
    <div className="m-1.5 rounded-sm bg-accent px-1.5 py-0.5 text-xs font-bold leading-none text-white">
      #{rank}
    </div>
  );
}

export function NewBadge() {
  return (
    <div className="m-1.5 flex items-center gap-1 rounded-sm bg-white/90 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider text-black">
      New
    </div>
  );
}
