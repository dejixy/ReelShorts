"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { Heading } from "./Heading";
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
      <span className="flex flex-1 items-center gap-3 h-12 rounded-box border border-white/15 bg-surface px-4 focus-within:border-white/50">
        <SearchIcon className="h-5 w-5 text-white/40" />
        <input
          defaultValue={q}
          autoFocus={!!q}
          onChange={(e) => {
            const v = e.target.value;
            router.replace(v ? `${pathname}?q=${encodeURIComponent(v)}` : pathname, { scroll: false });
          }}
          placeholder="Search a title or a trope"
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
      <Heading
        title={q ? `${list.length} results for “${q}”` : `${list.length} ${heading}`}
        kicker={q ? "Search" : "Ranked by views"}
      />
      {list.length === 0 && <p className="mt-6 text-cream/50">Nothing matches that yet. Try a genre like revenge or billionaire.</p>}
      <ol className="mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-2">
        {list.map((s, i) => (
          <li key={s.slug}>
            <Link href={`/series/${s.slug}`} className="group flex gap-4">
              <Poster series={s} size="sm" className="w-24 shrink-0 md:w-28" />
              <div className="min-w-0 py-1">
                <h3 className="flex items-baseline gap-3 text-base font-semibold md:text-lg">
                  <span className="text-lg font-light tabular-nums text-cream/35">{String(i + 1).padStart(2, "0")}</span>
                  <span className="line-clamp-2 group-hover:underline">{s.title}</span>
                </h3>
                <p className="t-hook mt-1.5 line-clamp-1 text-sm text-cream/55">{s.hook}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-cream/50">
                  <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)}</span>
                  <span className="flex items-center gap-1"><ListIcon className="h-3.5 w-3.5" /> {s.episodes.length} eps</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.genres.slice(0, 2).map((g) => (
                    <span key={g} className="tag">{g}</span>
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
