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
  | { kind: "url"; src: string }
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
export type TitleFont = "serif" | "script" | "condensed" | "royal";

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
  font: TitleFont;
  // Optional real poster image (9:16), e.g. /posters/bride-price.jpg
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
  "Billionaire",
  "Secret Identity",
  "Contract Marriage",
  "Family Drama",
  "Second Chance",
  "Underdog Rise",
  "Thriller",
  "Royalty",
  "Comedy",
] as const;
export type Genre = (typeof GENRES)[number];

export function genreSlug(g: string) {
  return g.toLowerCase().replace(/[^a-z0-9]+/g, "-");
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
    synopsis: "Placeholder episode. The story for this one is still being written.",
    durationSec: 60 + ((i * 7) % 31),
    free: i < freeCount,
    video: ph,
  }));
}

const series: Series[] = [
  {
    slug: "bride-price",
    poster: "/posters/bride-price.jpg",
    title: "Bride Price",
    tagline: "Jilted at her own introduction. Hired to plan his wedding. Ready to take it all back.",
    hook: "“Oh, and the company is mine too.”",
    synopsis:
      "Humiliated at her own engagement when her fiancé chooses her best friend, Lagos wedding planner Ada takes the job of planning their wedding, and uses every guest list, contract and slideshow to take back the company they stole.",
    genres: ["Revenge", "Billionaire", "Second Chance"],
    tags: ["owambe", "lagos", "enemiestolovers", "weddingplanner"],
    palette: ["#0f5132", "#d4a017"],
    motif: "ring",
    font: "serif",
    views: 2_400_000,
    releasedAt: "2026-12-15",
    original: true,
    trending: true,
    episodes: [
      { number: 1, title: "The Introduction", synopsis: "At Ada's introduction ceremony, Mama Bakare rejects the bride price and Tobi announces he is marrying Kemi.", durationSec: 73, free: true, cliffhanger: "Kemi holds up the share transfer: “The company is mine too.”", video: ph },
      { number: 2, title: "Viral", synopsis: "The ceremony trends as #BridePriceBabe. Then Kemi calls to hire Ada to plan her wedding.", durationSec: 68, free: true, cliffhanger: "Ada, eyes dry, answers the phone: “Send the contract.”", video: ph },
      { number: 3, title: "The Contract", synopsis: "Ada walks into her old Lekki office as Kemi's employee, and meets Dayo, the wedding's cold sponsor.", durationSec: 72, free: true, cliffhanger: "Alone, Dayo opens a file with Ada’s photo in it: “She’s perfect.”", video: ph },
      { number: 4, title: "Seating Chart", synopsis: "Ada maps Kemi's vendors while Chidi copies the forged transfer file. Tobi corners Ada.", durationSec: 75, free: true, cliffhanger: "Kemi sees Tobi and Ada through the glass.", video: ph },
      { number: 5, title: "Owambe", synopsis: "Kemi spills red wine on Ada in front of everyone. Dayo cuts in and asks her to dance.", durationSec: 80, free: true, cliffhanger: "Dayo whispers: “I know who forged your signature. Meet me tomorrow.”", video: ph },
      { number: 6, title: "The Offer", synopsis: "Dayo reveals Tobi moved ₦2 billion out of his company, and proposes a partnership.", durationSec: 78, free: true, cliffhanger: "Ada finds Dayo’s file on her: “You used me too?”", video: ph },
      { number: 7, title: "Cold Feet", synopsis: "Ada walks away from Dayo. Kemi has Chidi arrested on a false charge.", durationSec: 74, free: true, cliffhanger: "Kemi: “Drop it, or your brother stays inside.”", video: ph },
      { number: 8, title: "Aso Ebi", synopsis: "Ada pretends to give up. On Dayo's rooftop, they finally kiss.", durationSec: 82, free: true, cliffhanger: "Tobi finds the evidence folder in Ada’s bag and photographs it.", video: ph },
      { number: 9, title: "Rehearsal", synopsis: "Tobi offers to turn on Kemi if Ada takes him back, and Ada plays along.", durationSec: 85, free: false, cliffhanger: "Kemi swaps the wedding slideshow file.", video: ph },
      { number: 10, title: "The Wedding", synopsis: "At the Eko Grand, the slideshow plays, and every lie comes out.", durationSec: 90, free: false, cliffhanger: "An unknown number: “Ask him how he really met her.”", video: ph },
    ],
  },
  {
    slug: "the-billionaires-driver",
    poster: "/posters/the-billionaires-driver.jpg",
    title: "The Billionaire's Driver",
    tagline: "He drives her every day. She has no idea who he really is.",
    hook: "“Your father knew my name once. He’ll remember it soon.”",
    chartMove: 3,
    synopsis: "An heiress fires driver after driver until Obinna, who never flinches. What she doesn't know is that he's the son of the man her father ruined.",
    genres: ["Billionaire", "Secret Identity"],
    tags: ["slowburn", "classdivide", "hiddenidentity"],
    palette: ["#0f172a", "#14b8a6"],
    motif: "key",
    font: "condensed",
    views: 1_850_000,
    releasedAt: "2026-12-10",
    trending: true,
    recommended: true,
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "second-wife",
    poster: "/posters/second-wife.jpg",
    title: "Second Wife",
    tagline: "The new wife moved in. The first wife moved her pieces.",
    hook: "“She’s not my rival. She’s my weapon.”",
    chartMove: 0,
    synopsis: "When Chief brings home a young second wife, Mama Ngozi refuses to fight her. Instead she makes her an ally, and together they come for him.",
    genres: ["Family Drama", "Revenge"],
    tags: ["polygamy", "karmapayback", "strongwomen"],
    palette: ["#3b0764", "#ec4899"],
    motif: "mask",
    font: "serif",
    views: 3_100_000,
    releasedAt: "2026-11-20",
    original: true,
    trending: true,
    episodes: placeholderEpisodes(10),
  },
  {
    slug: "the-ceos-fake-fiancee",
    poster: "/posters/the-ceos-fake-fiancee.jpg",
    title: "The CEO's Fake Fiancée",
    tagline: "Six months. One contract. Absolutely no feelings.",
    hook: "“Rule number one: you don’t fall in love with me.”",
    chartMove: 1,
    synopsis: "A broke nurse signs a contract to play a billionaire's fiancée for his dying grandmother. The contract has rules. They break every one.",
    genres: ["Contract Marriage", "Billionaire"],
    tags: ["fakedating", "grumpysunshine", "contractlovers"],
    palette: ["#7f1d1d", "#fbbf24"],
    motif: "heart",
    font: "script",
    views: 4_600_000,
    releasedAt: "2026-10-30",
    recommended: true,
    episodes: placeholderEpisodes(14),
  },
  {
    slug: "return-of-the-disowned-son",
    poster: "/posters/return-of-the-disowned-son.jpg",
    title: "Return of the Disowned Son",
    tagline: "They threw him out with nothing. He came back owning the building.",
    hook: "“You sold the house to the wrong buyer, Father.”",
    chartMove: -2,
    synopsis: "Cut off by his family for marrying for love, Femi returns ten years later as the investor they're begging to save the family business.",
    genres: ["Underdog Rise", "Revenge", "Family Drama"],
    tags: ["karmapayback", "allTooLate", "comeback"],
    palette: ["#1c1917", "#f97316"],
    motif: "flame",
    font: "condensed",
    views: 2_950_000,
    releasedAt: "2026-11-05",
    trending: true,
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "the-prince-next-door",
    poster: "/posters/the-prince-next-door.jpg",
    title: "The Prince Next Door",
    tagline: "Her noisy new neighbour is heir to a throne. He forgot to mention it.",
    hook: "“Abeg, which kind musician has bodyguards?”",
    synopsis: "Zainab thinks the man in the flat next door is a jobless musician. He's actually a crown prince hiding from an arranged marriage.",
    genres: ["Royalty", "Secret Identity", "Comedy"],
    tags: ["royalromance", "neighbours", "arrangedmarriage"],
    palette: ["#1e1b4b", "#a78bfa"],
    motif: "crown",
    font: "royal",
    views: 980_000,
    releasedAt: "2026-12-12",
    original: true,
    recommended: true,
    episodes: placeholderEpisodes(10),
  },
  {
    slug: "ten-years-too-late",
    poster: "/posters/ten-years-too-late.jpg",
    title: "Ten Years Too Late",
    tagline: "He left for London and promised to come back. He did, on her wedding day.",
    hook: "“I wrote to you every week. She burned every letter.”",
    chartMove: 2,
    synopsis: "Ten years after he vanished, Kunle walks into Funmi's wedding with the letter he never sent. Now she has to choose.",
    genres: ["Second Chance"],
    tags: ["firstlove", "lovetriangle", "diaspora"],
    palette: ["#172554", "#60a5fa"],
    motif: "moon",
    font: "script",
    views: 1_320_000,
    releasedAt: "2026-12-08",
    recommended: true,
    episodes: placeholderEpisodes(8),
  },
  {
    slug: "queen-of-the-market",
    poster: "/posters/queen-of-the-market.jpg",
    title: "Queen of the Market",
    tagline: "From one tray of akara to the richest woman in Balogun.",
    hook: "“Write their names down. All of them.”",
    chartMove: -1,
    synopsis: "When her husband's family seizes everything after his death, Iya Bose starts over with one tray of akara, and a list of everyone who wronged her.",
    genres: ["Underdog Rise", "Family Drama"],
    tags: ["ragstoriches", "widow", "business"],
    palette: ["#422006", "#eab308"],
    motif: "star",
    font: "royal",
    views: 2_210_000,
    releasedAt: "2026-11-12",
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "midnight-in-abuja",
    poster: "/posters/midnight-in-abuja.jpg",
    title: "Midnight in Abuja",
    tagline: "One wrong hotel room. One dead senator. One night to clear her name.",
    hook: "“If I killed him, why is my key card still in his pocket?”",
    synopsis: "A journalist wakes up in the wrong suite next to a body, and the only person who believes her is the detective who arrested her brother.",
    genres: ["Thriller"],
    tags: ["mystery", "framed", "enemiestolovers"],
    palette: ["#020617", "#ef4444"],
    motif: "key",
    font: "condensed",
    views: 760_000,
    releasedAt: "2026-12-14",
    original: true,
    episodes: placeholderEpisodes(10),
  },
  {
    slug: "married-to-my-rivals-brother",
    poster: "/posters/married-to-my-rivals-brother.jpg",
    title: "Married to My Rival's Brother",
    tagline: "The fastest way to ruin her? Become her sister-in-law.",
    hook: "“Welcome to the family, sister.”",
    chartMove: 4,
    synopsis: "Nneka marries the quiet younger brother of the woman who stole her career. It was meant to be strategy. It turns into something else.",
    genres: ["Contract Marriage", "Revenge"],
    tags: ["marriageofconvenience", "rivals", "slowburn"],
    palette: ["#4a044e", "#f472b6"],
    motif: "rose",
    font: "serif",
    views: 1_640_000,
    releasedAt: "2026-11-28",
    trending: true,
    episodes: placeholderEpisodes(12),
  },
  {
    slug: "the-twin-who-stayed",
    poster: "/posters/the-twin-who-stayed.jpg",
    title: "The Twin Who Stayed",
    tagline: "Her sister vanished. She took her place. Nobody noticed, except him.",
    hook: "“You’re not my wife. So where is she?”",
    chartMove: -3,
    synopsis: "After her rich twin disappears, Kamsi steps into her life to find out what happened, and her sister's husband starts falling for the wrong woman.",
    genres: ["Secret Identity", "Thriller"],
    tags: ["twins", "identityswap", "mystery"],
    palette: ["#083344", "#22d3ee"],
    motif: "mask",
    font: "serif",
    views: 1_090_000,
    releasedAt: "2026-12-05",
    recommended: true,
    episodes: placeholderEpisodes(10),
  },
  {
    slug: "landlords-daughter",
    poster: "/posters/landlords-daughter.jpg",
    title: "The Landlord's Daughter",
    tagline: "He's three months behind on rent. She's the one sent to collect.",
    hook: "“Daddy said evict you. He didn’t say today.”",
    synopsis: "A strict landlord sends his daughter to evict the broke comedian in Flat 4. He makes her laugh instead. Her father is not amused.",
    genres: ["Comedy", "Second Chance"],
    tags: ["romcom", "lagoslife", "opposites"],
    palette: ["#14532d", "#a3e635"],
    motif: "heart",
    font: "script",
    views: 540_000,
    releasedAt: "2026-12-13",
    episodes: placeholderEpisodes(8),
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

// ---------- Curated lists for the home page ----------

export function featured(): Series[] {
  const lead = getSeries("bride-price")!;
  return [lead, ...series.filter((s) => s !== lead && (s.original || s.trending)).slice(0, 5)];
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
