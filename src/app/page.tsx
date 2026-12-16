import Link from "next/link";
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
import { HeroStack } from "@/components/HeroStack";
import { GenreChips } from "@/components/GenreChips";
import { ContinueWatching } from "@/components/ContinueWatching";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";
import { HookRow } from "@/components/HookRow";
import { TheChart } from "@/components/TheChart";
import { ChevronRight } from "@/components/icons";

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

      <section className="mx-auto mt-12 max-w-7xl px-4 md:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-[1.6rem] font-bold leading-none tracking-tight md:text-[2.1rem]">The Chart</h2>
            <p className="mt-1 text-xs text-cream/50 md:text-sm">Today&apos;s most watched, and who&apos;s climbing</p>
          </div>
          <Link href="/chart" className="flex items-center text-xs font-semibold text-accent hover:underline md:text-sm">
            Full chart <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-3">
          <TheChart items={top10().slice(0, 6)} compact />
        </div>
      </section>

      <ScrollRow title="Fresh drops" kicker="New this week" moreHref="/browse">
        {newReleases().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="ReelShorts Originals" kicker="Made by us, nowhere else">
        {originals().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="They had it coming" kicker="Revenge, served in 90 seconds" moreHref="/browse/revenge">
        {byGenre("Revenge").map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="After midnight" kicker="Wolves, vampires and the vows they break" moreHref="/browse/werewolf-and-vampire">
        {byGenre("Werewolf & Vampire").map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="Other worlds" kicker="Dragons, hunters and second lives" moreHref="/browse/fantasy">
        {byGenre("Fantasy").map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="Cold money" kicker="Billionaires, contracts and secrets" moreHref="/browse/billionaire">
        {byGenre("Billionaire").map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>

      <ScrollRow title="Your next obsession" moreHref="/browse">
        {recommended().map((s) => <SeriesCard key={s.slug} series={s} />)}
      </ScrollRow>
    </main>
  );
}
