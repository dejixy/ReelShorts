"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { EyeIcon, ListIcon, SearchIcon } from "./icons";

function matches(s: Series, q: string) {
  const hay = [s.title, s.tagline, ...s.genres, ...s.tags].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

export function SearchBox() {
  const router = useRouter();
  const pathname = usePathname();
  const q = useSearchParams().get("q") ?? "";
  return (
    <label className="mx-auto flex max-w-7xl items-center gap-3 px-4 md:px-8">
      <span className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
        <SearchIcon className="h-5 w-5 text-white/40" />
        <input
          defaultValue={q}
          autoFocus={!!q}
          onChange={(e) => {
            const v = e.target.value;
            router.replace(v ? `${pathname}?q=${encodeURIComponent(v)}` : pathname, { scroll: false });
          }}
          placeholder="Search titles, genres or tags"
          className="w-full bg-transparent text-base outline-none placeholder:text-white/40"
        />
      </span>
    </label>
  );
}

// Wattpad-style ranked list: number, poster, title, views, episodes and tag chips.
export function RankedList({ items, heading }: { items: Series[]; heading: string }) {
  const q = useSearchParams().get("q") ?? "";
  const list = q ? items.filter((s) => matches(s, q)) : items;

  return (
    <section className="mx-auto mt-6 max-w-7xl px-4 md:px-8">
      <h2 className="text-lg font-bold md:text-2xl">
        {q ? `${list.length} results for "${q}"` : `${list.length} ${heading}`}
      </h2>
      {list.length === 0 && <p className="mt-6 text-white/50">Nothing matches that yet. Try a genre like revenge or billionaire.</p>}
      <ol className="mt-4 grid gap-x-8 gap-y-5 lg:grid-cols-2">
        {list.map((s, i) => (
          <li key={s.slug}>
            <Link href={`/series/${s.slug}`} className="group flex gap-4">
              <Poster series={s} size="sm" className="w-24 shrink-0 md:w-28" />
              <div className="min-w-0 py-1">
                <h3 className="flex items-baseline gap-2 text-base font-bold md:text-lg">
                  <span className="text-xl font-black text-white/90">{i + 1}</span>
                  <span className="line-clamp-2 group-hover:underline">{s.title}</span>
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/60">{s.tagline}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-white/50">
                  <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)}</span>
                  <span className="flex items-center gap-1"><ListIcon className="h-3.5 w-3.5" /> {s.episodes.length} eps</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.genres.slice(0, 2).map((g) => (
                    <span key={g} className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-white/80">{g}</span>
                  ))}
                  {s.tags.slice(0, 1).map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-white/50">#{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
