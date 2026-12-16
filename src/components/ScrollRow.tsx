"use client";

import { Heading } from "./Heading";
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
    <section className="group/row relative mt-14 first:mt-6">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Heading title={title} kicker={kicker} href={moreHref} />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <div
          ref={ref}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 pt-5 md:scroll-px-8 md:gap-5 md:px-8 md:[mask-image:linear-gradient(to_right,black_94%,transparent)]"
        >
          {children}
        </div>
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute left-1 top-1/3 hidden rounded-full bg-black/70 p-2 text-white opacity-0 ring-1 ring-white/15 backdrop-blur transition hover:bg-black/90 group-hover/row:opacity-100 md:block"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute right-1 top-1/3 hidden rounded-full bg-black/70 p-2 text-white opacity-0 ring-1 ring-white/15 backdrop-blur transition hover:bg-black/90 group-hover/row:opacity-100 md:block"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
