"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

// Titled horizontal row with snap scrolling and desktop arrow buttons.
export function ScrollRow({
  title,
  kicker,
  moreHref,
  children,
}: {
  title: string;
  kicker?: string;
  moreHref?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <section className="group/row relative mt-8 first:mt-4">
      <div className="mx-auto flex max-w-7xl items-end justify-between px-4 md:px-8">
        <div>
          {kicker && <p className="text-xs text-white/50">{kicker}</p>}
          <h2 className="text-lg font-bold tracking-tight md:text-2xl">{title}</h2>
        </div>
        {moreHref && (
          <Link href={moreHref} className="flex items-center text-xs text-white/50 hover:text-white md:text-sm">
            View more <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div
          ref={ref}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 pt-3 md:scroll-px-8 md:gap-4 md:px-8"
        >
          {children}
        </div>
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute left-1 top-1/3 hidden rounded-full bg-black/70 p-2 opacity-0 transition group-hover/row:opacity-100 md:block"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute right-1 top-1/3 hidden rounded-full bg-black/70 p-2 opacity-0 transition group-hover/row:opacity-100 md:block"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
