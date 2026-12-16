import Link from "next/link";
import { GENRES, genreSlug } from "@/lib/catalog";

// Stamped tags rather than soft pills
export function GenreChips({ active }: { active?: string }) {
  const chip = (on: boolean) =>
    `shrink-0 rounded-sm border-2 px-3 py-1 font-display text-[15px] font-extrabold uppercase tracking-wide transition ${
      on ? "border-accent bg-accent text-[#141019]" : "border-cream/20 text-cream/75 hover:border-cream/50 hover:text-cream"
    }`;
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
