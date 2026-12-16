import type { Metadata } from "next";
import { getAllSeries } from "@/lib/catalog";
import { MyListGrid } from "@/components/MyListGrid";

export const metadata: Metadata = { title: "Saved" };

export default function MyListPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-32 pt-6 md:px-8 md:pb-20">
      <h1 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">Saved</h1>
      <MyListGrid all={getAllSeries()} />
    </main>
  );
}
