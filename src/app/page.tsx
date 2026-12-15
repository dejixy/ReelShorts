import Link from "next/link";
import { getAllSeries } from "@/lib/catalog";
import { Header } from "@/components/Header";
import { Poster } from "@/components/Poster";
import { ContinueWatching } from "@/components/ContinueWatching";

export default function Home() {
  const all = getAllSeries();
  const featured = all.find((s) => s.status === "streaming") ?? all[0];

  return (
    <div className="mx-auto w-full max-w-5xl pb-16">
      <Header />

      {/* Featured series */}
      <section className="grid items-center gap-6 px-4 pt-2 pb-8 sm:grid-cols-[minmax(0,260px)_1fr]">
        <Link href={`/series/${featured.slug}`} className="mx-auto block w-56 sm:w-full">
          <Poster series={featured} large />
        </Link>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">New series</p>
          <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">{featured.title}</h1>
          <p className="mt-3 text-lg text-white/80">{featured.tagline}</p>
          <p className="mt-2 text-sm text-white/50">
            {featured.genres.join(" · ")} · {featured.episodes.length} episodes
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/watch/${featured.slug}/1`}
              className="rounded-full bg-accent px-6 py-3 font-bold text-black hover:brightness-110"
            >
              ▶ Watch Episode 1 free
            </Link>
            <Link
              href={`/series/${featured.slug}`}
              className="rounded-full bg-white/10 px-6 py-3 font-semibold hover:bg-white/15"
            >
              All episodes
            </Link>
          </div>
        </div>
      </section>

      <ContinueWatching
        series={all.map((s) => ({ slug: s.slug, title: s.title, total: s.episodes.length }))}
      />

      <section id="all" className="px-4 pt-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">All series</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {all.map((s) => (
            <Link key={s.slug} href={`/series/${s.slug}`} className="transition hover:scale-[1.02]">
              <Poster series={s} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
