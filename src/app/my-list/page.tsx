import type { Metadata } from "next";
import { getAllSeries } from "@/lib/catalog";
import { MyListGrid } from "@/components/MyListGrid";

export const metadata: Metadata = { title: "My List" };

export default function MyListPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-28 pt-4 md:px-8 md:pb-16">
      <h1 className="text-2xl font-black md:text-3xl">My List</h1>
      <MyListGrid all={getAllSeries()} />
    </main>
  );
}
