import Link from "next/link";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { ArrowDown, ArrowUp } from "./icons";

function Move({ m }: { m?: number }) {
  if (m === undefined)
    return <span className="badge">New</span>;
  if (m === 0) return <span className="text-xs font-bold text-cream/40">—</span>;
  return m > 0 ? (
    <span className="flex items-center text-xs font-bold text-emerald-400"><ArrowUp />{m}</span>
  ) : (
    <span className="flex items-center text-xs font-bold text-hot"><ArrowDown />{-m}</span>
  );
}

// Ranked like a music chart (with daily movement) rather than a row of big numbers.
export function TheChart({ items, compact = false }: { items: Series[]; compact?: boolean }) {
  return (
    <ol className={`grid gap-x-10 ${compact ? "md:grid-cols-2" : "lg:grid-cols-2"}`}>
      {items.map((s, i) => (
        <li key={s.slug} className="border-b border-white/[0.07]">
          <Link href={`/series/${s.slug}`} className="group flex items-center gap-4 py-3.5">
            <div className="flex w-10 shrink-0 flex-col items-center">
              <span className={`t-display text-4xl tabular-nums ${i < 3 ? "text-accent" : "text-cream"}`}>{i + 1}</span>
              <Move m={s.chartMove} />
            </div>
            <Poster series={s} size="sm" bare className="w-12 shrink-0 md:w-14" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-semibold group-hover:underline">{s.title}</h3>
              <p className="mt-1 text-xs text-cream/40">
                {s.genres.slice(0, 2).join(" / ")} · {formatViews(s.views)} views
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
