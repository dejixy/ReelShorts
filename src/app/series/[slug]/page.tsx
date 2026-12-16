import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatViews, getAllSeries, getSeries, rankOf, similar } from "@/lib/catalog";
import { Poster } from "@/components/Poster";
import { PlayButton } from "@/components/PlayButton";
import { MyListButton } from "@/components/MyListButton";
import { EpisodeGrid } from "@/components/EpisodeGrid";
import { ScrollRow } from "@/components/ScrollRow";
import { SeriesCard } from "@/components/SeriesCard";
import { EyeIcon } from "@/components/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeries().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/series/[slug]">): Promise<Metadata> {
  const s = getSeries((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.tagline, openGraph: { title: s.title, description: s.tagline } };
}

export default async function SeriesPage({ params }: PageProps<"/series/[slug]">) {
  const { slug } = await params;
  const s = getSeries(slug);
  if (!s) notFound();
  const rank = rankOf(s.slug);
  const freeCount = s.episodes.filter((e) => e.free).length;

  return (
    <main className="pb-28 md:pb-16">
      <section className="relative -mt-14 overflow-hidden pt-16 md:-mt-16 md:pt-24">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse at 25% 20%, ${s.palette[0]} 0%, transparent 60%), radial-gradient(ellipse at 90% 60%, ${s.palette[1]}30, transparent 55%)` }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

        <div className="relative mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-[260px_1fr] md:gap-10 md:px-8">
          <Poster series={s} size="lg" className="mx-auto w-44 ring-1 ring-white/10 md:w-full" />
          <div className="text-center md:pt-6 md:text-left">
            {s.original && <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">ReelShorts Original</p>}
            <h1 className="mt-1 text-3xl font-black tracking-tight md:text-5xl">{s.title}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-white/60 md:justify-start">
              {rank && <span className="font-bold text-accent">#{rank} today</span>}
              <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)} views</span>
              <span>{s.episodes.length} episodes</span>
              <span>{freeCount} free</span>
            </div>
            <div className="mx-auto mt-5 grid max-w-sm grid-cols-2 gap-3 md:mx-0">
              <PlayButton slug={s.slug} total={s.episodes.length} />
              <MyListButton slug={s.slug} />
            </div>
            <p className="mt-4 text-lg font-medium text-white/90">{s.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.synopsis}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:justify-start">
              {s.genres.map((g) => (
                <span key={g} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{g}</span>
              ))}
              {s.tags.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50">#{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4 md:px-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-lg font-bold md:text-xl">Episodes</h2>
          <span className="text-xs text-white/50">1 to {s.episodes.length}</span>
        </div>
        <EpisodeGrid slug={s.slug} episodes={s.episodes.map(({ number, title, free }) => ({ number, title, free }))} />
      </section>

      <ScrollRow title="More like this">
        {similar(s).map((o) => <SeriesCard key={o.slug} series={o} />)}
      </ScrollRow>
    </main>
  );
}
