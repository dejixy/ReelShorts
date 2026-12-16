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
const scale: Record<TitleFont, number> = { serif: 1, script: 1.35, condensed: 1.25, royal: 0.85 };

// 9:16 poster. Uses real artwork when `poster` is set, otherwise a generated
// cinematic poster (gradient, light, grain, symbol and styled title).
export function Poster({
  series,
  size = "md",
  badge,
  className = "",
}: {
  series: Series;
  size?: "sm" | "md" | "lg";
  badge?: React.ReactNode;
  className?: string;
}) {
  const [a, b] = series.palette;
  const base = size === "lg" ? 2.1 : size === "md" ? 1.15 : 0.95; // rem
  const titleSize = `${base * scale[series.font]}rem`;

  return (
    <div
      className={`relative aspect-[9/16] overflow-hidden rounded-xl bg-zinc-900 shadow-lg shadow-black/40 ${className}`}
      style={{ background: `linear-gradient(165deg, ${a} 0%, #0a0a0a 62%, ${b}55 120%)` }}
    >
      {series.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={series.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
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
          {/* light streak */}
          <div className="absolute inset-y-0 left-[-30%] w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="grain absolute inset-0 opacity-40" />
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {badge && <div className="absolute left-0 top-0">{badge}</div>}
      {series.original && (
        <div className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-gold backdrop-blur">
          Original
        </div>
      )}

      {!series.poster && (
        <div className="absolute inset-x-0 bottom-0 p-3 text-center">
          <div
            className={`${fontClass[series.font]} leading-[0.95] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]`}
            style={{ fontSize: titleSize, color: series.font === "royal" ? "var(--gold)" : undefined }}
          >
            {series.title}
          </div>
          {size !== "sm" && (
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
    <div className="flex flex-col items-center rounded-br-lg bg-accent px-1.5 py-1 text-white shadow">
      <span className="text-[7px] font-black leading-none tracking-wider">TOP</span>
      <span className="text-sm font-black leading-none">{rank}</span>
    </div>
  );
}

export function NewBadge() {
  return (
    <div className="rounded-br-lg bg-white px-2 py-1 text-[9px] font-black uppercase tracking-wider text-black shadow">
      New
    </div>
  );
}
