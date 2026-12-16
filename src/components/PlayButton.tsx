"use client";

import Link from "next/link";
import { useProgress } from "@/lib/store";
import { PlayIcon } from "./icons";

// "Play" for new viewers, "Continue Ep N" for returning ones.
export function PlayButton({ slug, total, className = "" }: { slug: string; total: number; className?: string }) {
  const p = useProgress()[slug];
  let ep = 1;
  let label = "Play";
  if (p) {
    const done = p.watched?.includes(p.episode);
    ep = done ? Math.min(p.episode + 1, total) : p.episode;
    label = `Continue Ep ${ep}`;
  }
  return (
    <Link
      href={`/watch/${slug}/${ep}`}
      className={`flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-black transition hover:bg-white/85 ${className}`}
    >
      <PlayIcon className="h-5 w-5" />
      {label}
    </Link>
  );
}
