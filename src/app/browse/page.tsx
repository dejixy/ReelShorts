import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllSeries, originals } from "@/lib/catalog";
import { GenreChips } from "@/components/GenreChips";
import { RankedList, SearchBox } from "@/components/RankedList";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";

export const metadata: Metadata = { title: "Browse" };

export default function BrowsePage() {
  const ranked = [...getAllSeries()].sort((a, b) => b.views - a.views);
  return (
    <main className="pb-28 pt-2 md:pb-16">
      <Suspense>
        <SearchBox />
      </Suspense>
      <div className="mt-4">
        <GenreChips />
      </div>
      <ScrollRow title="Hottest Originals">
        {originals().map((s) => (
          <SeriesCard key={s.slug} series={s} width="w-[26vw] max-w-[130px] md:w-[150px] md:max-w-none" />
        ))}
      </ScrollRow>
      <Suspense>
        <RankedList items={ranked} heading="series" />
      </Suspense>
    </main>
  );
}
