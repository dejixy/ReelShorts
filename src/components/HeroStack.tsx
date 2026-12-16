"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatViews, type Series } from "@/lib/catalog";
import { Poster } from "./Poster";
import { PlayButton } from "./PlayButton";
import { MyListButton } from "./MyListButton";
import { ChevronLeft, ChevronRight, EyeIcon } from "./icons";

// Resting pose of the top three cards: a hand-dealt pile, not a carousel.
const POSE = [
  { x: 0, y: 0, r: -2, s: 1 },
  { x: 26, y: 10, r: 5, s: 0.95 },
  { x: -22, y: 18, r: -8, s: 0.9 },
];

// "Tonight's pick": a stack of posters you flick away, with the hook line beside it.
export function HeroStack({ items, ranks }: { items: Series[]; ranks: Record<string, number | null> }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState<{ x: number; start: number } | null>(null);
  const [flying, setFlying] = useState<0 | 1 | -1>(0);
  const [paused, setPaused] = useState(false);
  const moved = useRef(false);

  const advance = (dir: 1 | -1) => {
    if (flying) return;
    setFlying(dir);
    setTimeout(() => {
      setActive((a) => (a + (dir === 1 ? 1 : -1) + n) % n);
      setFlying(0);
    }, 260);
  };

  useEffect(() => {
    if (paused || drag) return;
    const id = setInterval(() => advance(1), 7000);
    return () => clearInterval(id);
  });

  const s = items[active];
  const rank = ranks[s.slug];
  const visible = [0, 1, 2].map((k) => items[(active + k) % n]);

  return (
    <section
      className="relative mx-auto max-w-7xl md:px-8 md:pt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden bg-[#0b0f16] md:rounded-[28px]">
        {/* adire ground + the active series' colour bleeding in */}
        {s.poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.slug} src={s.poster} alt="" className="animate-rise absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-3xl" />
        )}
        <div className="absolute inset-0 bg-[#0b0f16]/85" />
        <div className="adire absolute inset-0 opacity-[0.05]" />
        <div
          className="absolute inset-0 transition-[background] duration-700"
          style={{ background: `radial-gradient(ellipse at 78% 40%, ${s.palette[0]}99 0%, transparent 60%), linear-gradient(180deg, transparent 60%, #07090c 100%)` }}
        />

        <div className="relative grid items-center gap-6 px-5 pb-8 pt-7 md:grid-cols-[1.1fr_1fr] md:gap-4 md:px-14 md:py-14">
          {/* Stack */}
          <div
            className="relative mx-auto h-[240px] w-[135px] touch-pan-y select-none md:order-2 md:h-[420px] md:w-[236px]"
            onPointerDown={(e) => {
              moved.current = false;
              setPaused(true);
              setDrag({ x: 0, start: e.clientX });
              (e.target as Element).setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!drag) return;
              const x = e.clientX - drag.start;
              if (Math.abs(x) > 6) moved.current = true;
              setDrag({ ...drag, x });
            }}
            onPointerUp={() => {
              if (drag && Math.abs(drag.x) > 70) advance(drag.x < 0 ? 1 : -1);
              setDrag(null);
            }}
            onPointerCancel={() => setDrag(null)}
          >
            {visible
              .map((item, k) => {
                const p = POSE[k];
                const isTop = k === 0;
                let transform = `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg) scale(${p.s})`;
                let transition = "transform 0.45s cubic-bezier(.2,.8,.2,1), opacity 0.3s";
                if (isTop && drag) {
                  transform = `translate(${drag.x}px, ${Math.abs(drag.x) * 0.08}px) rotate(${p.r + drag.x * 0.06}deg)`;
                  transition = "none";
                }
                if (isTop && flying) {
                  transform = `translate(${flying * -140}%, 40px) rotate(${flying * -18}deg)`;
                }
                return (
                  <div
                    key={item.slug}
                    className="absolute inset-0"
                    style={{ transform, transition, zIndex: 3 - k, opacity: isTop && flying ? 0 : 1 }}
                  >
                    <Link
                      href={`/series/${item.slug}`}
                      draggable={false}
                      onClick={(e) => {
                        if (!isTop || moved.current) e.preventDefault();
                      }}
                      className="block h-full"
                    >
                      <Poster series={item} size="lg" className="h-full w-full shadow-2xl shadow-black/60" />
                    </Link>
                  </div>
                );
              })
              .reverse()}
          </div>

          {/* Details */}
          <div key={s.slug} className="animate-rise text-center md:order-1 md:text-left">
            <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cream/70 md:justify-start">
              <span className="animate-live h-1.5 w-1.5 rounded-full bg-accent" />
              Tonight&apos;s pick
              {rank && <span className="text-accent">· #{rank} on The Chart</span>}
            </p>
            <h1 className="mt-3 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
              {s.title}
            </h1>
            <blockquote className="mx-auto mt-3 max-w-md font-serif text-xl italic leading-snug text-cream md:mx-0 md:text-2xl">
              {s.hook}
            </blockquote>
            <p className="mx-auto mt-3 hidden max-w-md text-sm text-cream/65 md:mx-0 md:block">{s.tagline}</p>
            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-cream/50 md:justify-start">
              <span>{s.genres.join(" / ")}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><EyeIcon /> {formatViews(s.views)}</span>
              <span>·</span>
              <span>{s.episodes.length} episodes</span>
            </div>
            <div className="mx-auto mt-5 grid max-w-sm grid-cols-[1.4fr_1fr] gap-3 md:mx-0">
              <PlayButton slug={s.slug} total={s.episodes.length} />
              <MyListButton slug={s.slug} />
            </div>
            <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
              <button onClick={() => advance(-1)} aria-label="Previous pick" className="rounded-full border border-white/15 p-2 hover:bg-white/10">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-display text-sm font-bold tabular-nums text-cream/60">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <button onClick={() => advance(1)} aria-label="Next pick" className="rounded-full border border-white/15 p-2 hover:bg-white/10">
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="hidden text-xs text-cream/40 md:inline">or flick the top card</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
