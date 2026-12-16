import type { Metadata } from "next";
import { top10 } from "@/lib/catalog";
import { TheChart } from "@/components/TheChart";

export const metadata: Metadata = { title: "The Chart" };

export default function ChartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-32 pt-6 md:px-8 md:pb-20">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-hot">Updated daily</p>
      <h1 className="mt-1 font-display text-6xl font-black uppercase leading-none tracking-tight md:text-8xl">The Chart</h1>
      <p className="mt-2 max-w-md text-sm text-cream/60">The ten most watched series on ReelShorts today, and how far each one moved since yesterday.</p>
      <div className="mt-6">
        <TheChart items={top10()} />
      </div>
    </main>
  );
}
