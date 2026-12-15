// Catalog of series and episodes.
// For now this is a static file. When real episodes exist, either keep editing
// this file or swap `getAllSeries`/`getSeries` to read from a CMS or database.

export type VideoSource =
  // Cloudflare Stream video id (preferred: adaptive HLS, thumbnails, analytics)
  | { kind: "stream"; uid: string }
  // Any direct MP4/HLS URL, e.g. a public Cloudflare R2 object
  | { kind: "url"; src: string }
  // No video yet: the player shows a timed placeholder so the flow can be tested
  | { kind: "placeholder" };

export type Episode = {
  number: number;
  title: string;
  synopsis: string;
  durationSec: number;
  free: boolean;
  video: VideoSource;
};

export type Series = {
  slug: string;
  title: string;
  tagline: string;
  synopsis: string;
  genres: string[];
  status: "streaming" | "coming-soon";
  // Two colours for the generated poster until real artwork exists
  palette: [string, string];
  // Optional real poster image (9:16), e.g. /posters/lagos-vows.jpg
  poster?: string;
  episodes: Episode[];
};

const ph = { kind: "placeholder" } as const;

const series: Series[] = [
  {
    slug: "lagos-vows",
    title: "Lagos Vows",
    tagline: "She planned the perfect wedding. Then she planned his downfall.",
    synopsis:
      "Adaeze is Lagos's most sought-after wedding planner. Three weeks before her own wedding, she finds out her fiancé Tunde and her best friend have been stealing from her business. She smiles, says nothing, and starts planning a very different kind of event.",
    genres: ["Romance", "Revenge", "Drama"],
    status: "streaming",
    palette: ["#7c1d3f", "#f59e0b"],
    episodes: [
      { number: 1, title: "The Proposal", synopsis: "A dream proposal on Lekki beach, and a bank alert that does not add up.", durationSec: 75, free: true, video: ph },
      { number: 2, title: "Receipts", synopsis: "Adaeze finds the second phone, and the name saved on it.", durationSec: 80, free: true, video: ph },
      { number: 3, title: "Best Friend", synopsis: "Kemi helps pick the aso-ebi, and Adaeze watches every move she makes.", durationSec: 70, free: true, video: ph },
      { number: 4, title: "The Stranger", synopsis: "A quiet accountant named Femi offers to help, for reasons of his own.", durationSec: 85, free: true, video: ph },
      { number: 5, title: "Engagement Party", synopsis: "Toasts, jollof and a secret recording that nobody knows exists.", durationSec: 90, free: true, video: ph },
      { number: 6, title: "Cracks", synopsis: "Tunde's mother arrives early and senses something is wrong.", durationSec: 75, free: true, video: ph },
      { number: 7, title: "The Ledger", synopsis: "Femi uncovers how deep the theft goes, and who else is involved.", durationSec: 80, free: true, video: ph },
      { number: 8, title: "Cold Feet", synopsis: "Adaeze nearly gives up the plan, until Kemi makes one mistake too many.", durationSec: 85, free: true, video: ph },
      { number: 9, title: "Rehearsal Dinner", synopsis: "Every guest is in place, and every lie is about to surface.", durationSec: 90, free: false, video: ph },
      { number: 10, title: "I Don't", synopsis: "The wedding of the year becomes the scandal of the year.", durationSec: 90, free: false, video: ph },
    ],
  },
  {
    slug: "the-billionaires-driver",
    title: "The Billionaire's Driver",
    tagline: "He drives her every day. She has no idea who he really is.",
    synopsis:
      "An heiress fires driver after driver until Obinna, who never flinches. What she does not know is that he is the son of the man her father ruined.",
    genres: ["Romance", "Secret identity"],
    status: "coming-soon",
    palette: ["#0f172a", "#14b8a6"],
    episodes: [],
  },
  {
    slug: "second-wife",
    title: "Second Wife",
    tagline: "The new wife moved in. The first wife moved her pieces.",
    synopsis:
      "When Chief brings home a young second wife, Mama Ngozi refuses to fight her. Instead she makes her an ally, and together they come for him.",
    genres: ["Family drama", "Revenge"],
    status: "coming-soon",
    palette: ["#3b0764", "#ec4899"],
    episodes: [],
  },
];

export function getAllSeries(): Series[] {
  return series;
}

export function getSeries(slug: string): Series | undefined {
  return series.find((s) => s.slug === slug);
}

export function getEpisode(slug: string, number: number) {
  const s = getSeries(slug);
  const episode = s?.episodes.find((e) => e.number === number);
  if (!s || !episode) return undefined;
  const next = s.episodes.find((e) => e.number === number + 1);
  const prev = s.episodes.find((e) => e.number === number - 1);
  return { series: s, episode, next, prev };
}

export function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
