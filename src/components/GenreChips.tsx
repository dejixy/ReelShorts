import Link from "next/link";
import { GENRES, genreSlug } from "@/lib/catalog";

export function GenreChips({ active }: { active?: string }) {
  const chip = (on: boolean) => (on ? "chip chip-on" : "chip");
  return (
    <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 md:px-8">
      <Link href="/browse" className={chip(!active)}>
        Everything
      </Link>
      {GENRES.map((g) => (
        <Link key={g} href={`/browse/${genreSlug(g)}`} className={chip(active === genreSlug(g))}>
          {g}
        </Link>
      ))}
    </div>
  );
}
