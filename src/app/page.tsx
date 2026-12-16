import {
  byGenre,
  featured,
  getAllSeries,
  newReleases,
  rankOf,
  recommended,
  top10,
  trending,
} from "@/lib/catalog";
import { HeroStack } from "@/components/HeroStack";
import { GenreChips } from "@/components/GenreChips";
import { ContinueWatching } from "@/components/ContinueWatching";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";
import { HookRow } from "@/components/HookRow";
import { TheChart } from "@/components/TheChart";
import { Heading } from "@/components/Heading";

export default function Home() {
  const hero = featured();
  const ranks = Object.fromEntries(hero.map((s) => [s.slug, rankOf(s.slug)]));

  return (
    <main className="pb-6">
      <HeroStack items={hero} ranks={ranks} />

      <div className="mt-6">
        <GenreChips />
      </div>

      <ContinueWatching all={getAllSeries()} />

      <ScrollRow title="Everybody's watching" kicker="The series everyone's talking about" moreHref="/browse">
        {trending().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <HookRow items={[...trending(), ...recommended()].filter((s, i, a) => a.indexOf(s) === i).slice(0, 6)} />

      <section className="mx-auto mt-14 max-w-7xl px-4 md:px-8">
        <Heading title="The Chart" kicker="Today's most watched, and who's climbing" href="/chart" linkLabel="Full chart" />
        <div className="mt-3">
          <TheChart items={top10().slice(0, 6)} compact />
        </div>
      </section>

      <ScrollRow title="Fresh drops" kicker="New this week" moreHref="/browse">
        {newReleases().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="They had it coming" kicker="Revenge, served in 90 seconds" moreHref="/browse/revenge">
        {byGenre("Revenge").map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="After dark" kicker="Wolves, vampires, dragons and hunters" moreHref="/browse/fantasy">
        {[...byGenre("Werewolf & Vampire"), ...byGenre("Fantasy")]
          .filter((s, i, a) => a.indexOf(s) === i)
          .map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>
    </main>
  );
}
