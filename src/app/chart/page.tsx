import type { Metadata } from "next";
import { top10 } from "@/lib/catalog";
import { TheChart } from "@/components/TheChart";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = { title: "The Chart" };

export default function ChartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-6 pt-6 md:px-8">
      <Heading as="h1" size="page" title="The Chart" kicker="Updated daily" />
      <p className="mt-3 max-w-md text-sm text-cream/60">The ten most watched series on ReelShorts today, and how far each one moved since yesterday.</p>
      <div className="mt-6">
        <TheChart items={top10()} />
      </div>
    </main>
  );
}
