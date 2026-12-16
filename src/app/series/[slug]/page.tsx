import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatViews, getAllSeries, getSeries, rankOf, similar } from "@/lib/catalog";
import { Poster } from "@/components/Poster";
import { PlayButton } from "@/components/PlayButton";
import { MyListButton } from "@/components/MyListButton";
import { EpisodeList } from "@/components/EpisodeList";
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
    <main className="pb-6">
      <section className="relative mx-auto max-w-6xl md:px-8 md:pt-6">
        <div className="relative overflow-hidden bg-[#0b0f16] md:rounded-[28px]">
          <div className="adire absolute inset-0 opacity-[0.04]" />
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 15% 30%, ${s.palette[0]}aa 0%, transparent 60%)` }} />

          <div className="relative grid gap-6 px-5 py-8 md:grid-cols-[240px_1fr] md:gap-12 md:p-12">
            <Poster series={s} size="lg" className="mx-auto w-40 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10 md:w-full" />
            <div className="text-center md:text-left">
              {s.original && <p className="font-display text-sm font-black uppercase tracking-[0.25em] text-accent">ReelShorts Original</p>}
              <h1 className="mt-2 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-6xl">{s.title}</h1>
              <blockquote className="mt-4 font-serif text-xl italic leading-snug text-cream md:text-2xl">{s.hook}</blockquote>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-cream/60 md:justify-start">
                {rank && <span className="font-bold text-accent">#{rank} on The Chart</span>}
                <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)} views</span>
                <span>{s.episodes.length} episodes</span>
                <span>{freeCount} free</span>
              </div>
              <div className="mx-auto mt-5 grid max-w-sm grid-cols-[1.4fr_1fr] gap-3 md:mx-0">
                <PlayButton slug={s.slug} total={s.episodes.length} />
                <MyListButton slug={s.slug} />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-cream/70">{s.synopsis}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:justify-start">
                {s.genres.map((g) => (
                  <span key={g} className="rounded-sm border-2 border-cream/20 px-2 py-0.5 font-display text-sm font-extrabold uppercase tracking-wide text-cream/80">{g}</span>
                ))}
                {s.tags.map((t) => (
                  <span key={t} className="px-1 py-0.5 text-xs text-cream/45">#{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-4xl px-4 md:px-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-[1.6rem] font-bold leading-none md:text-[2.1rem]">Episodes</h2>
          <span className="text-xs text-cream/50">{freeCount} free · locked ones unlock soon</span>
        </div>
        <EpisodeList slug={s.slug} episodes={s.episodes.map(({ number, title, synopsis, durationSec, free }) => ({ number, title, synopsis, durationSec, free }))} />
      </section>

      <ScrollRow title="If you liked this" kicker="Same energy, different drama">
        {similar(s).map((o) => <SeriesCard key={o.slug} series={o} />)}
      </ScrollRow>
    </main>
  );
}
