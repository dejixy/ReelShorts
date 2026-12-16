import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllSeries, originals } from "@/lib/catalog";
import { GenreChips } from "@/components/GenreChips";
import { RankedList, SearchBox } from "@/components/RankedList";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = { title: "Discover" };

export default function BrowsePage() {
  const ranked = [...getAllSeries()].sort((a, b) => b.views - a.views);
  return (
    <main className="pb-6 pt-6">
      <div className="mx-auto mb-6 max-w-7xl px-4 md:px-8">
        <Heading as="h1" size="page" title="Discover" kicker="Every series, every trope" />
      </div>
      <Suspense>
        <SearchBox />
      </Suspense>
      <div className="mt-4">
        <GenreChips />
      </div>
      <ScrollRow title="Only on ReelShorts" kicker="ReelShorts Originals">
        {originals().map((s) => (
          <SeriesCard key={s.slug} series={s} showHook={false} width="w-[28vw] max-w-[140px] md:w-[160px] md:max-w-none" />
        ))}
      </ScrollRow>
      <Suspense>
        <RankedList items={ranked} heading="series" />
      </Suspense>
    </main>
  );
}
