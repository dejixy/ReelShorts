import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDuration, getAllSeries, getSeries } from "@/lib/catalog";
import { Header } from "@/components/Header";
import { Poster } from "@/components/Poster";

export function generateStaticParams() {
  return getAllSeries().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/series/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSeries(slug);
  if (!s) return {};
  return { title: s.title, description: s.tagline, openGraph: { title: s.title, description: s.tagline } };
}

export default async function SeriesPage({ params }: PageProps<"/series/[slug]">) {
  const { slug } = await params;
  const s = getSeries(slug);
  if (!s) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl pb-16">
      <Header />
      <section className="grid gap-6 px-4 pt-2 sm:grid-cols-[220px_1fr]">
        <div className="mx-auto w-48 sm:w-full">
          <Poster series={s} large />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">{s.title}</h1>
          <p className="mt-2 text-white/80">{s.tagline}</p>
          <p className="mt-1 text-sm text-white/50">{s.genres.join(" · ")}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{s.synopsis}</p>
          {s.episodes.length > 0 && (
            <Link
              href={`/watch/${s.slug}/1`}
              className="mt-5 inline-block rounded-full bg-accent px-6 py-3 font-bold text-black hover:brightness-110"
            >
              ▶ Start watching
            </Link>
          )}
        </div>
      </section>

      <section className="px-4 pt-8">
        {s.episodes.length === 0 ? (
          <p className="rounded-xl bg-white/5 p-6 text-center text-white/60">
            Episodes are in production. Check back soon.
          </p>
        ) : (
          <>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
              {s.episodes.length} episodes
            </h2>
            <ol className="divide-y divide-white/5 overflow-hidden rounded-xl bg-white/5">
              {s.episodes.map((e) => (
                <li key={e.number}>
                  <Link
                    href={`/watch/${s.slug}/${e.number}`}
                    className="flex items-center gap-4 p-4 hover:bg-white/5"
                  >
                    <span className="w-8 text-center text-2xl font-black text-white/30">{e.number}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-semibold">{e.title}</span>
                        {!e.free && (
                          <span className="shrink-0 rounded bg-accent/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-accent">
                            Premium
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-sm text-white/55">{e.synopsis}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-white/40">{formatDuration(e.durationSec)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </div>
  );
}
