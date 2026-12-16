import Link from "next/link";
import { GENRES, genreSlug } from "@/lib/catalog";

export function GenreChips({ active }: { active?: string }) {
  return (
    <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 md:px-8">
      <Link
        href="/browse"
        className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
          !active ? "border-white bg-white text-black" : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
        }`}
      >
        All
      </Link>
      {GENRES.map((g) => {
        const on = active === genreSlug(g);
        return (
          <Link
            key={g}
            href={`/browse/${genreSlug(g)}`}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              on ? "border-white bg-white text-black" : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
            }`}
          >
            {g}
          </Link>
        );
      })}
    </div>
  );
}
