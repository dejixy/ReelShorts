import type { Metadata } from "next";
import { getAllSeries } from "@/lib/catalog";
import { MyListGrid } from "@/components/MyListGrid";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = { title: "Saved" };

export default function MyListPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-6 pt-6 md:px-8">
      <Heading as="h1" size="page" title="Saved" kicker="Your list" />
      <MyListGrid all={getAllSeries()} />
    </main>
  );
}
