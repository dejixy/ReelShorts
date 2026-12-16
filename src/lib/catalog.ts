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
    palette: ["#193829", "#836d32"],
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
    palette: ["#11151e", "#307d74"],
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
    palette: ["#301743", "#83325a"],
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
    palette: ["#592b2b", "#8b702a"],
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
    palette: ["#161514", "#8a522b"],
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
    genres: ["Secret Identity", "Second Chance"],
    tags: ["royalromance", "neighbours", "arrangedmarriage"],
    palette: ["#212036", "#442d88"],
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
    palette: ["#1f253b", "#2c568a"],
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
    palette: ["#2c1c10", "#89732c"],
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
    palette: ["#05070f", "#853030"],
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
    palette: ["#321134", "#85305d"],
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
    palette: ["#12262e", "#307a85"],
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
    genres: ["Second Chance", "Family Drama"],
    tags: ["romcom", "lagoslife", "opposites"],
    palette: ["#1d3a28", "#648233"],
    motif: "heart",
    font: "script",
    views: 540_000,
    releasedAt: "2026-12-13",
    episodes: placeholderEpisodes(8),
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
    font: "royal",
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
    font: "serif",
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
    font: "royal",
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
    font: "condensed",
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
    synopsis: "Betrayed and killed by her husband and her sister, Claire wakes up five years in the past, the night before she met him. This time she knows every move he'll make.",
    genres: ["Rebirth", "Revenge", "Billionaire"],
    tags: ["secondlife", "betrayal", "karmapayback", "coldCEO"],
    palette: ["#131a26", "#5d6f8a"],
    motif: "heart",
    font: "serif",
    views: 4_900_000,
    releasedAt: "2026-12-14",
    original: true,
    trending: true,
    recommended: true,
    episodes: placeholderEpisodes(16),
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
    font: "condensed",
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

// ---------- Curated lists for the home page ----------

const FEATURED = [
  "bride-price",
  "reborn-to-ruin-him",
  "moonbound",
  "the-vampire-kings-contract-bride",
  "from-weakest-hunter-to-shadow-king",
  "the-masked-heir",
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
