import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { episodeName, getAllSeries, getEpisode } from "@/lib/catalog";
import { resolveVideo } from "@/lib/video";
import { Player } from "@/components/Player";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeries().flatMap((s) =>
    s.episodes.map((e) => ({ slug: s.slug, ep: String(e.number) })),
  );
}

async function load(params: PageProps<"/watch/[slug]/[ep]">["params"]) {
  const { slug, ep } = await params;
  return getEpisode(slug, Number(ep));
}

export async function generateMetadata({ params }: PageProps<"/watch/[slug]/[ep]">): Promise<Metadata> {
  const data = await load(params);
  if (!data) return {};
  const title = `${data.series.title} · ${episodeName(data.episode)}`;
  return { title, description: data.episode.synopsis || data.series.tagline, openGraph: { title, description: data.episode.synopsis || data.series.tagline } };
}

export default async function WatchPage({ params }: PageProps<"/watch/[slug]/[ep]">) {
  const data = await load(params);
  if (!data) notFound();
  const { series, episode, next, prev } = data;

  return (
    <Player
      seriesSlug={series.slug}
      seriesTitle={series.title}
      palette={series.palette}
      episode={{
        number: episode.number,
        title: episode.title,
        synopsis: episode.synopsis,
        durationSec: episode.durationSec,
        free: episode.free,
        cliffhanger: episode.cliffhanger,
      }}
      totalEpisodes={series.episodes.length}
      episodes={series.episodes.map(({ number, title, free }) => ({ number, title, free }))}
      video={resolveVideo(episode.video)}
      next={next ? { number: next.number, title: next.title } : null}
      prevNumber={prev?.number ?? null}
    />
  );
}
