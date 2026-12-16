// Catalog of series and episodes.
// Static for now. When real episodes exist, edit this file or swap the getters
// below to read from a CMS or database.
//
// NOTE: `views`, `rank` and the extra series are demo data so the browsing UI
// can be tested. Replace them with real numbers and real series before launch.

export type VideoSource =
  // Cloudflare Stream video id (adaptive HLS; paid, no free tier)
  | { kind: "stream"; uid: string }
  // Any direct MP4/HLS URL, e.g. a public Cloudflare R2 object or /videos/... in /public
  // `mobileSrc` is an optional lighter encode (e.g. 720p) that phones play instead
  | { kind: "url"; src: string; mobileSrc?: string; poster?: string }
  // No video yet: the player shows a timed placeholder so the flow can be tested
  | { kind: "placeholder" };

export type Episode = {
  number: number;
  title: string;
  synopsis: string;
  durationSec: number;
  free: boolean;
  // Final line of the episode, shown on the end screen
  cliffhanger?: string;
  video: VideoSource;
};

export type Motif = "ring" | "crown" | "rose" | "flame" | "moon" | "key" | "heart" | "mask" | "star";

export type Series = {
  slug: string;
  title: string;
  tagline: string;
  // The line that ends the latest episode. Micro-drama sells on the hook,
  // so it's shown on cards, in the hero and on the end-of-episode screen.
  hook: string;
  // Movement in The Chart since yesterday (demo); undefined means new entry
  chartMove?: number;
  synopsis: string;
  genres: Genre[];
  tags: string[];
  // Generated poster styling until real artwork exists
  palette: [string, string];
  motif: Motif;
  // Optional real poster image (9:16), e.g. /posters/moonbound.jpg
  poster?: string;
  // CSS object-position for the photo, e.g. "50% 20%" to keep faces in frame
  posterFocus?: string;
  views: number;
  releasedAt: string; // ISO date, drives "New Releases"
  original?: boolean; // ReelShorts Original
  trending?: boolean;
  recommended?: boolean;
  episodes: Episode[];
};

export const GENRES = [
  "Revenge",
  "Fantasy",
  "Werewolf & Vampire",
  "Billionaire",
  "Mafia",
  "Rebirth",
  "Secret Identity",
  "Contract Marriage",
  "Thriller",
  "Family Drama",
  "Underdog Rise",
  "Second Chance",
] as const;
export type Genre = (typeof GENRES)[number];

export function genreSlug(g: string) {
  return g.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
}
export function genreFromSlug(slug: string): Genre | undefined {
  return GENRES.find((g) => genreSlug(g) === slug);
}

const ph = { kind: "placeholder" } as const;

// Fills a series with generic placeholder episodes so every row is playable.
function placeholderEpisodes(count: number, freeCount = 6): Episode[] {
  return Array.from({ length: count }, (_, i) => ({
    number: i + 1,
    title: `Episode ${i + 1}`,
    synopsis: "",
    durationSec: 60 + ((i * 7) % 31),
    free: i < freeCount,
    video: ph,
  }));
}

const series: Series[] = [
  {
    slug: "the-ceo-who-forgot-me",
    poster: "/posters/the-ceo-who-forgot-me.jpg",
    posterFocus: "60% 30%",
    title: "The CEO Who Forgot Me",
    tagline: "He signed the divorce. Then the crash erased her from his memory.",
    hook: "“Who are you?” he asked his wife of five years.",
    chartMove: 3,
    synopsis: "The day Ivy's husband signs their divorce papers, a car crash wipes his memory of her. His family wants her gone before he remembers. Ivy wants to know why he signed.",
    genres: ["Billionaire", "Second Chance"],
    tags: ["amnesia", "coldCEO", "divorce", "slowburn"],
    palette: ["#10151d", "#4f5d73"],
    motif: "ring",
    views: 3_600_000,
    releasedAt: "2026-12-12",
    trending: true,
    episodes: placeholderEpisodes(14),
  },
  {
    slug: "the-dons-last-wife",
    poster: "/posters/the-dons-last-wife.jpg",
    posterFocus: "50% 40%",
    title: "The Don's Last Wife",
    tagline: "Three wives before her. None of them left the house alive.",
    hook: "“Three wives before me. None of them left this house.”",
    chartMove: 2,
    synopsis: "Sofia marries the head of the Moretti family to pay her brother's debt. Every room in the villa holds a clue to what happened to the women before her.",
    genres: ["Mafia", "Thriller", "Contract Marriage"],
    tags: ["mafia", "darkromance", "mystery", "forcedmarriage"],
    palette: ["#1c0d10", "#7a2433"],
    motif: "rose",
    views: 4_400_000,
    releasedAt: "2026-12-08",
    original: true,
    trending: true,
    episodes: placeholderEpisodes(16),
  },
  {
    slug: "divorced-at-the-gala",
    poster: "/posters/divorced-at-the-gala.jpg",
    posterFocus: "50% 25%",
    title: "Divorced at the Gala",
    tagline: "He humiliated her in front of the city. She owns the building he did it in.",
    hook: "“He announced our divorce on stage. I announced who bought his company.”",
    chartMove: -2,
    synopsis: "Naomi's husband ends their marriage at his company's gala, with his mistress at his side. By midnight, the room learns who quietly owns every share he thought was his.",
    genres: ["Revenge", "Billionaire"],
    tags: ["karmapayback", "hiddenheiress", "divorce", "cheating"],
    palette: ["#12131a", "#6b5a3a"],
    motif: "crown",
    views: 2_900_000,
    releasedAt: "2026-12-15",
    original: true,
    recommended: true,
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "her-sisters-face",
    poster: "/posters/her-sisters-face.jpg",
    posterFocus: "50% 30%",
    title: "Her Sister's Face",
    tagline: "Her twin was murdered. She took her name to find the killer.",
    hook: "“My sister died. I took her name, her husband, and her killer's trust.”",
    chartMove: 4,
    synopsis: "When her identical twin is found dead, Anna steps into her life: her house, her marriage, her friends. One of them knows she isn't who she says she is.",
    genres: ["Thriller", "Secret Identity", "Revenge"],
    tags: ["twins", "hiddenidentity", "whodunit", "psychological"],
    palette: ["#111214", "#5a5f66"],
    motif: "mask",
    views: 3_100_000,
    releasedAt: "2026-12-10",
    original: true,
    recommended: true,
    episodes: placeholderEpisodes(14),
  },
  {
    slug: "obituary-for-the-living",
    poster: "/posters/obituary-for-the-living.jpg",
    posterFocus: "45% 55%",
    title: "Obituary for the Living",
    tagline: "Her obituary ran this morning. She's still alive, for now.",
    hook: "“I read my own obituary this morning. I'm not dead yet.”",
    synopsis: "A journalist finds her own death notice in the morning paper, dated three days from now. Every name in it is someone she trusts.",
    genres: ["Thriller", "Family Drama"],
    tags: ["mystery", "countdown", "betrayal", "noir"],
    palette: ["#1a0f0e", "#73302a"],
    motif: "key",
    views: 1_800_000,
    releasedAt: "2026-12-16",
    episodes: placeholderEpisodes(10),
  },
  {
    slug: "ten-years-too-late",
    poster: "/posters/ten-years-too-late.jpg",
    posterFocus: "30% 40%",
    title: "Ten Years Too Late",
    tagline: "He left without a word. He came back to find a son with his eyes.",
    hook: "“He came back for the girl he left. She has his son, and his rival's ring.”",
    chartMove: -1,
    synopsis: "Ten years after he vanished on the eve of their wedding, Luca returns as the richest man in the city. Grace is engaged to his oldest enemy, and raising a boy who looks just like him.",
    genres: ["Second Chance", "Billionaire", "Family Drama"],
    tags: ["secretbaby", "exlovers", "returnoftheCEO", "slowburn"],
    palette: ["#0f1218", "#55607a"],
    motif: "heart",
    views: 2_400_000,
    releasedAt: "2026-12-04",
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "moonbound",
    poster: "/posters/moonbound.jpg",
    title: "Moonbound: The Alpha's Rejected Mate",
    tagline: "He rejected her in front of the whole pack. The moon had other plans.",
    hook: "“I, Kael of Blackwood, reject you as my mate.”",
    chartMove: 2,
    synopsis: "On the night of her first shift, Lyra is publicly rejected by the alpha she was fated to. Exiled to the border woods, she discovers why the moon chose her, and why every pack now wants her back.",
    genres: ["Werewolf & Vampire", "Fantasy", "Revenge"],
    tags: ["rejectedmate", "alpha", "fatedmates", "shifter"],
    palette: ["#14212b", "#5f7a8f"],
    motif: "moon",
    views: 5_200_000,
    releasedAt: "2026-11-30",
    trending: true,
    episodes: placeholderEpisodes(16),
  },
  {
    slug: "the-vampire-kings-contract-bride",
    poster: "/posters/the-vampire-kings-contract-bride.jpg",
    title: "The Vampire King's Contract Bride",
    tagline: "One year as his bride. Her family lives. She just can't fall for him.",
    hook: "“Sign in blood, and I'll keep your family alive.”",
    chartMove: 5,
    synopsis: "To save her debt-ridden family, Elena signs a marriage contract with the immortal who rules the city's night. The contract forbids love. His enemies would kill for it.",
    genres: ["Werewolf & Vampire", "Contract Marriage", "Billionaire"],
    tags: ["vampire", "contractlovers", "darkromance", "immortal"],
    palette: ["#2a0e15", "#7a2433"],
    motif: "rose",
    views: 3_800_000,
    releasedAt: "2026-12-09",
    original: true,
    trending: true,
    episodes: placeholderEpisodes(14),
  },
  {
    slug: "the-last-dragon-keeper",
    poster: "/posters/the-last-dragon-keeper.jpg",
    title: "The Last Dragon Keeper",
    tagline: "The empire burned every dragon. It missed one egg, and one girl.",
    hook: "“The egg hatched in her hands. The empire wants it back.”",
    synopsis: "A servant girl hides the last dragon egg in the palace kitchens. When it hatches, she becomes the most hunted person in the empire, and its only hope.",
    genres: ["Fantasy", "Underdog Rise"],
    tags: ["dragons", "chosenone", "empire", "slowburn"],
    palette: ["#16211c", "#58705f"],
    motif: "flame",
    views: 2_700_000,
    releasedAt: "2026-12-11",
    recommended: true,
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "from-weakest-hunter-to-shadow-king",
    poster: "/posters/from-weakest-hunter-to-shadow-king.jpg",
    title: "From Weakest Hunter to Shadow King",
    tagline: "The guild called him useless. The dungeon called him master.",
    hook: "“Rank F. Zero power. Then the system spoke.”",
    chartMove: 6,
    synopsis: "The lowest-ranked hunter in the guild is left to die in a sealed dungeon. He walks out with a power nobody has seen, and a list of everyone who left him there.",
    genres: ["Fantasy", "Underdog Rise", "Revenge"],
    tags: ["system", "levelup", "dungeon", "karmapayback"],
    palette: ["#12151b", "#59627a"],
    motif: "star",
    views: 4_100_000,
    releasedAt: "2026-11-24",
    trending: true,
    episodes: placeholderEpisodes(18),
  },
  {
    slug: "reborn-to-ruin-him",
    poster: "/posters/reborn-to-ruin-him.jpg",
    title: "Reborn to Ruin Him",
    tagline: "He took everything in her first life. In her second, she's taking it back.",
    hook: "“I died on our anniversary. I woke up five years earlier.”",
    chartMove: 1,
    synopsis: "Betrayed and killed by her husband and her sister, Elena wakes up five years in the past, the day before she signs everything over to him. This time she knows every move he'll make.",
    genres: ["Rebirth", "Revenge", "Billionaire"],
    tags: ["secondlife", "betrayal", "karmapayback", "coldCEO"],
    palette: ["#131a26", "#5d6f8a"],
    motif: "heart",
    views: 4_900_000,
    releasedAt: "2026-12-14",
    original: true,
    trending: true,
    recommended: true,
    episodes: [
      {
        number: 1,
        title: "The Anniversary",
        synopsis: "On their fifth anniversary, Julian raises a toast to Elena. By the end of the night she's dead, and he's holding Vivian's hand. Then she opens her eyes five years earlier.",
        durationSec: 40,
        free: true,
        cliffhanger: "“Ready to sign, my love?”",
        // Static asset served by Workers (19 MiB, under the 25 MiB per-file limit)
        video: {
          kind: "url",
          src: "/videos/reborn-to-ruin-him/ep1.mp4",
          // 720p ~1.8 Mbps (9 MB): starts faster and decodes lighter on phones
          mobileSrc: "/videos/reborn-to-ruin-him/ep1-720.mp4",
          poster: "/videos/reborn-to-ruin-him/ep1-poster.jpg",
        },
      },
      ...placeholderEpisodes(16).slice(1),
    ],
  },
  {
    slug: "the-masked-heir",
    poster: "/posters/the-masked-heir.jpg",
    title: "The Masked Heir",
    tagline: "No one has seen the mafia heir's face. His new wife is about to.",
    hook: "“Nobody has seen the heir's face. She married him anyway.”",
    chartMove: -1,
    synopsis: "Forced into a marriage to settle her father's debts, Mira weds the masked heir of the city's most feared family. Behind the mask is a man she already knows.",
    genres: ["Mafia", "Secret Identity", "Contract Marriage"],
    tags: ["mafia", "arrangedmarriage", "darkromance", "hiddenidentity"],
    palette: ["#141414", "#5c1f29"],
    motif: "mask",
    views: 3_300_000,
    releasedAt: "2026-12-02",
    recommended: true,
    episodes: placeholderEpisodes(14),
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

// "Ep 3: The Contract", or just "Episode 3" while the title is still a placeholder.
export function isPlaceholderTitle(e: Pick<Episode, "number" | "title">) {
  return e.title === `Episode ${e.number}`;
}
export function episodeName(e: Pick<Episode, "number" | "title">) {
  return isPlaceholderTitle(e) ? `Episode ${e.number}` : `Ep ${e.number}: ${e.title}`;
}

// ---------- Curated lists for the home page ----------

const FEATURED = [
  "reborn-to-ruin-him",
  "the-dons-last-wife",
  "moonbound",
  "the-vampire-kings-contract-bride",
  "from-weakest-hunter-to-shadow-king",
  "the-ceo-who-forgot-me",
];
export function featured(): Series[] {
  return FEATURED.map((slug) => getSeries(slug)!).filter(Boolean);
}
export function trending() {
  return series.filter((s) => s.trending);
}
export function newReleases() {
  return [...series].sort((a, b) => b.releasedAt.localeCompare(a.releasedAt)).slice(0, 10);
}
export function top10() {
  return [...series].sort((a, b) => b.views - a.views).slice(0, 10);
}
export function recommended() {
  return series.filter((s) => s.recommended);
}
export function originals() {
  return series.filter((s) => s.original);
}
export function byGenre(g: Genre) {
  return series.filter((s) => s.genres.includes(g)).sort((a, b) => b.views - a.views);
}
export function rankOf(slug: string) {
  const i = top10().findIndex((s) => s.slug === slug);
  return i === -1 ? null : i + 1;
}
export function isNew(s: Series) {
  return newReleases().slice(0, 4).includes(s);
}
export function similar(s: Series) {
  return series
    .filter((o) => o !== s && o.genres.some((g) => s.genres.includes(g)))
    .slice(0, 10);
}

// ---------- Formatting ----------

export function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatViews(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}
