import {
  byGenre,
  featured,
  getAllSeries,
  newReleases,
  originals,
  rankOf,
  recommended,
  top10,
  trending,
} from "@/lib/catalog";
import { HeroCarousel } from "@/components/HeroCarousel";
import { GenreChips } from "@/components/GenreChips";
import { ContinueWatching } from "@/components/ContinueWatching";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";
import { Top10Row } from "@/components/Top10Row";

export default function Home() {
  const hero = featured();
  const ranks = Object.fromEntries(hero.map((s) => [s.slug, rankOf(s.slug)]));

  return (
    <main className="pb-28 md:pb-16">
      <HeroCarousel items={hero} ranks={ranks} />

      <div className="mt-6">
        <GenreChips />
      </div>

      <ContinueWatching all={getAllSeries()} />

      <ScrollRow title="Trending now" moreHref="/browse">
        {trending().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <Top10Row items={top10()} />

      <ScrollRow title="New releases" moreHref="/browse">
        {newReleases().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="ReelShorts Originals" kicker="Only here">
        {originals().map((s) => <SeriesCard key={s.slug} series={s} showTags />)}
      </ScrollRow>

      <ScrollRow title="Top recommended" moreHref="/browse">
        {recommended().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="Sweet revenge" kicker="They had it coming" moreHref="/browse/revenge">
        {byGenre("Revenge").map((s) => <SeriesCard key={s.slug} series={s} showTags />)}
      </ScrollRow>

      <ScrollRow title="Billionaire romance" kicker="Money can't buy this" moreHref="/browse/billionaire">
        {byGenre("Billionaire").map((s) => <SeriesCard key={s.slug} series={s} showTags />)}
      </ScrollRow>
    </main>
  );
}
