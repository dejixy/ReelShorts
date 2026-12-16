import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GENRES, byGenre, genreFromSlug, genreSlug } from "@/lib/catalog";
import { GenreChips } from "@/components/GenreChips";
import { RankedList, SearchBox } from "@/components/RankedList";
import { Heading } from "@/components/Heading";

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
    <main className="pb-6 pt-6">
      <div className="mx-auto mb-6 max-w-7xl px-4 md:px-8">
        <Heading as="h1" size="page" title={g} kicker="Discover" />
      </div>
      <Suspense>
        <SearchBox />
      </Suspense>
      <div className="mt-4">
        <GenreChips active={genre} />
      </div>
      <Suspense>
        <RankedList items={byGenre(g)} heading="series" />
      </Suspense>
    </main>
  );
}
