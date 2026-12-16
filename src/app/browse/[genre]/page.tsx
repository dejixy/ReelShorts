import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GENRES, byGenre, genreFromSlug, genreSlug } from "@/lib/catalog";
import { GenreChips } from "@/components/GenreChips";
import { RankedList, SearchBox } from "@/components/RankedList";

export const dynamicParams = false;

export function generateStaticParams() {
  return GENRES.map((g) => ({ genre: genreSlug(g) }));
}

export async function generateMetadata({ params }: PageProps<"/browse/[genre]">): Promise<Metadata> {
  const g = genreFromSlug((await params).genre);
  return g ? { title: `${g} series` } : {};
}

export default async function GenrePage({ params }: PageProps<"/browse/[genre]">) {
  const { genre } = await params;
  const g = genreFromSlug(genre);
  if (!g) notFound();
  return (
    <main className="pb-28 pt-2 md:pb-16">
      <Suspense>
        <SearchBox />
      </Suspense>
      <div className="mt-4">
        <GenreChips active={genre} />
      </div>
      <Suspense>
        <RankedList items={byGenre(g)} heading={`${g} series`} />
      </Suspense>
    </main>
  );
}
