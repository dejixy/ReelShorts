import type { Metadata } from "next";
import { getSeries } from "@/lib/catalog";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = { title: "Photo credits" };

// Placeholder poster photos, free under the Unsplash License
// (https://unsplash.com/license). Credit isn't required, but we give it.
const CREDITS: { slug: string; photographer: string }[] = [
  { slug: "reborn-to-ruin-him", photographer: "Tatsuya Moments" },
  { slug: "the-dons-last-wife", photographer: "FOTOGRAFÍA EDITORIAL" },
  { slug: "the-ceo-who-forgot-me", photographer: "HACA Wedding Film" },
  { slug: "divorced-at-the-gala", photographer: "sadiq abdulmalik" },
  { slug: "her-sisters-face", photographer: "Georgi Rusev" },
  { slug: "obituary-for-the-living", photographer: "FOTOGRAFÍA EDITORIAL" },
  { slug: "ten-years-too-late", photographer: "Laszlo Barta" },
  { slug: "moonbound", photographer: "Julien Riedel" },
  { slug: "the-vampire-kings-contract-bride", photographer: "Florian Olivo" },
  { slug: "the-last-dragon-keeper", photographer: "Ghavam Cheraghali" },
  { slug: "from-weakest-hunter-to-shadow-king", photographer: "Bradley Pelish" },
  { slug: "the-masked-heir", photographer: "Sara Kurfeß" },
];

export default function CreditsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-6 pt-6 md:px-8">
      <Heading as="h1" size="page" title="Photo credits" kicker="Thank you" />
      <p className="mt-3 text-sm text-cream/60">
        Placeholder poster photos come from Unsplash and are free to use under the{" "}
        <a href="https://unsplash.com/license" className="text-accent underline">Unsplash License</a>. They stand in
        until each series has its own key art.
      </p>
      <ul className="mt-6 divide-y divide-white/[0.07]">
        {CREDITS.map((c) => (
          <li key={c.slug} className="flex justify-between gap-4 py-3 text-sm">
            <span className="t-display text-lg">{getSeries(c.slug)?.title}</span>
            <span className="text-cream/60">Photo by {c.photographer} on Unsplash</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
