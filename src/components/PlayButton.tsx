"use client";

import Link from "next/link";
import { useProgress } from "@/lib/store";
import { PlayIcon } from "./icons";

// "Watch Ep 1 free" for new viewers, "Continue Ep N" for returning ones.
export function PlayButton({ slug, total, className = "" }: { slug: string; total: number; className?: string }) {
  const p = useProgress()[slug];
  let ep = 1;
  let label = "Watch Ep 1 free";
  if (p) {
    const done = p.watched?.includes(p.episode);
    ep = done ? Math.min(p.episode + 1, total) : p.episode;
    label = `Continue Ep ${ep}`;
  }
  return (
    <Link
      href={`/watch/${slug}/${ep}`}
      className={`flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-bold text-[#141019] shadow-[0_4px_0_var(--hot)] transition hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_var(--hot)] ${className}`}
    >
      <PlayIcon className="h-5 w-5" />
      {label}
    </Link>
  );
}
