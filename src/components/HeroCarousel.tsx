"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { PlayButton } from "./PlayButton";
import { MyListButton } from "./MyListButton";
import { ChevronLeft, ChevronRight, EyeIcon } from "./icons";

// 3D cover-flow of featured posters with the active series' details below.
export function HeroCarousel({ items, ranks }: { items: Series[]; ranks: Record<string, number | null> }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = items.length;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);

  const s = items[active];
  const rank = ranks[s.slug];

  return (
    <section
      className="relative -mt-14 overflow-hidden pt-16 md:-mt-16 md:pt-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient backdrop in the active series' colours */}
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, ${s.palette[0]}cc 0%, transparent 65%), radial-gradient(ellipse at 80% 80%, ${s.palette[1]}33, transparent 60%)`,
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      {/* Cover flow */}
      <div
        className="relative mx-auto h-[330px] max-w-5xl [perspective:1200px] md:h-[440px]"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {items.map((item, i) => {
          let d = i - active;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const abs = Math.abs(d);
          const isActive = d === 0;
          const style: React.CSSProperties = {
            transform: `translateX(-50%) translateX(${d * 68}%) translateZ(${-abs * 140}px) rotateY(${-d * 28}deg) scale(${1 - abs * 0.06})`,
            zIndex: 10 - abs,
            opacity: abs > 2 ? 0 : 1 - abs * 0.18,
            filter: isActive ? "none" : `brightness(${1 - abs * 0.3})`,
            pointerEvents: abs > 2 ? "none" : "auto",
          };
          const inner = <Poster series={item} size="lg" className="h-full w-full" />;
          return (
            <div
              key={item.slug}
              className="absolute left-1/2 top-0 h-full w-[186px] transition-all duration-500 ease-out [transform-style:preserve-3d] md:w-[248px]"
              style={style}
            >
              {isActive ? (
                <Link href={`/series/${item.slug}`} className="block h-full rounded-xl ring-1 ring-white/20">
                  {inner}
                </Link>
              ) : (
                <button className="block h-full w-full" onClick={() => setActive(i)} aria-label={item.title}>
                  {inner}
                </button>
              )}
            </div>
          );
        })}

        <button
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/50 p-3 backdrop-blur hover:bg-black/70 md:block"
          aria-label="Previous"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/50 p-3 backdrop-blur hover:bg-black/70 md:block"
          aria-label="Next"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Details */}
      <div className="relative mx-auto mt-5 max-w-xl px-6 text-center">
        <div className="flex items-center justify-center gap-2 text-xs font-semibold">
          {rank && (
            <span className="flex items-center gap-1.5">
              <span className="rounded bg-accent px-1 py-0.5 text-[9px] font-black leading-none text-white">TOP<br />10</span>
              #{rank} on ReelShorts today
            </span>
          )}
          {!rank && s.original && <span className="text-gold">ReelShorts Original</span>}
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">{s.title}</h1>
        <p className="mx-auto mt-2 line-clamp-2 max-w-md text-sm text-white/70">{s.tagline}</p>
        <div className="mt-2 flex items-center justify-center gap-2 text-xs text-white/50">
          <span>{s.genres.join(" • ")}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)}</span>
          <span>·</span>
          <span>{s.episodes.length} eps</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <PlayButton slug={s.slug} total={s.episodes.length} />
          <MyListButton slug={s.slug} />
        </div>
        <div className="mt-5 flex justify-center gap-1.5">
          {items.map((it, i) => (
            <button
              key={it.slug}
              onClick={() => setActive(i)}
              aria-label={`Show ${it.title}`}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-accent" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
