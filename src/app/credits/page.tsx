import type { Metadata } from "next";
import { getSeries } from "@/lib/catalog";
import { Heading } from "@/components/Heading";

export const metadata: Metadata = { title: "Photo credits" };

// Placeholder poster photos, free under the Unsplash License
// (https://unsplash.com/license). Credit isn't required, but we give it.
const CREDITS: { slug: string; photographer: string }[] = [
  { slug: "bride-price", photographer: "Tope A. Asokere" },
  { slug: "the-billionaires-driver", photographer: "Oluwaferanmi Caleb" },
  { slug: "second-wife", photographer: "McFollis" },
  { slug: "the-ceos-fake-fiancee", photographer: "Everest Agomate" },
  { slug: "return-of-the-disowned-son", photographer: "Dwayne Joe" },
  { slug: "the-prince-next-door", photographer: "Gideon Hezekiah" },
  { slug: "ten-years-too-late", photographer: "Abraham Eli" },
  { slug: "queen-of-the-market", photographer: "Dennis Irorere" },
  { slug: "midnight-in-abuja", photographer: "Clout Africa" },
  { slug: "married-to-my-rivals-brother", photographer: "De'Andre Bush" },
  { slug: "the-twin-who-stayed", photographer: "Lisa Marie Theck" },
  { slug: "landlords-daughter", photographer: "Andrew Itaga" },
  { slug: "moonbound", photographer: "Julien Riedel" },
  { slug: "the-vampire-kings-contract-bride", photographer: "Florian Olivo" },
  { slug: "the-last-dragon-keeper", photographer: "Ghavam Cheraghali" },
  { slug: "from-weakest-hunter-to-shadow-king", photographer: "Bradley Pelish" },
  { slug: "reborn-to-ruin-him", photographer: "Tatsuya Moments" },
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
            <span className="font-semibold">{getSeries(c.slug)?.title}</span>
            <span className="text-cream/60">Photo by {c.photographer} on Unsplash</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
