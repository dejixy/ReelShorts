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
    <section className="group/row relative mt-10 first:mt-4">
      <div className="mx-auto flex max-w-7xl items-end justify-between px-4 md:px-8">
        <div>
          <h2 className="font-display text-[1.7rem] font-black uppercase leading-none tracking-tight md:text-4xl">{title}</h2>
          {kicker && <p className="mt-1 text-xs text-cream/50 md:text-sm">{kicker}</p>}
        </div>
        {moreHref && (
          <Link href={moreHref} className="flex shrink-0 items-center text-xs font-semibold text-accent hover:underline md:text-sm">
            See all <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div
          ref={ref}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 pt-3 md:scroll-px-8 md:gap-5 md:px-8 md:[mask-image:linear-gradient(to_right,black_94%,transparent)]"
        >
          {children}
        </div>
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute left-1 top-1/3 hidden rounded-full bg-accent p-2 text-[#141019] opacity-0 transition group-hover/row:opacity-100 md:block"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute right-1 top-1/3 hidden rounded-full bg-accent p-2 text-[#141019] opacity-0 transition group-hover/row:opacity-100 md:block"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
