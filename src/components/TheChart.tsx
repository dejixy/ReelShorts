import Link from "next/link";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";

// Daily movement as quiet text at the end of the row: "+2", "−1", "New".
function Move({ m }: { m?: number }) {
  if (m === undefined) return <span className="t-label text-[10px] text-accent">New</span>;
  if (m === 0) return <span className="text-xs tabular-nums text-cream/30">=</span>;
  return (
    <span className={`text-xs tabular-nums ${m > 0 ? "text-cream/55" : "text-cream/30"}`}>
      {m > 0 ? `+${m}` : `\u2212${-m}`}
    </span>
  );
}

// Ranked like a music chart (with daily movement) rather than a row of big numbers.
export function TheChart({ items, compact = false }: { items: Series[]; compact?: boolean }) {
  return (
    <ol className={`grid grid-cols-1 gap-x-10 ${compact ? "md:grid-cols-2" : "lg:grid-cols-2"}`}>
      {items.map((s, i) => (
        <li key={s.slug} className="min-w-0 border-b border-white/[0.07]">
          <Link href={`/series/${s.slug}`} className="group flex items-center gap-4 py-3.5">
            <span className="w-9 shrink-0 text-[1.35rem] font-light tabular-nums text-cream/35 transition group-hover:text-cream/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Poster series={s} size="sm" bare className="w-12 shrink-0 md:w-14" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-semibold transition group-hover:text-white">{s.title}</h3>
              <p className="mt-1 text-xs text-cream/40">
                {s.genres.slice(0, 2).join(" / ")} · {formatViews(s.views)} views
              </p>
            </div>
            <span className="w-10 shrink-0 text-right">
              <Move m={s.chartMove} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
