# ReelShorts (working name)

A mobile-first website for watching short vertical drama series (60 to 90 second episodes).
Built with Next.js 16 (App Router) and Tailwind CSS. Hosted on Cloudflare Workers.

## What's here

- **Home** (`/`): featured series, continue watching (saved in the browser), all series.
- **Series page** (`/series/[slug]`): synopsis and episode list, with free and premium badges.
- **Watch page** (`/watch/[slug]/[ep]`): full-screen 9:16 player. Tap to pause, swipe up or down
  (or arrow keys, or scroll) to change episode, auto-advance to the next episode after 5 seconds,
  and a premium gate for locked episodes.
- **Events** (`POST /api/events`): logs `episode_start`, `episode_progress_50`, `episode_complete`,
  `next_episode_click` and `locked_episode_view`, with `utm_source` from social links. On Cloudflare,
  read them under the Worker's Observability → Logs by searching `[event]`.

Episodes without video play a simulated placeholder so the whole flow can be tested today.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Adding episodes

Everything lives in `src/lib/catalog.ts`. Each episode has a `video` field:

```ts
video: { kind: "url", src: "/videos/lagos-vows/ep01.mp4" }          // file in /public (under 25 MiB)
video: { kind: "url", src: "https://pub-xxxx.r2.dev/lagos-vows/ep01.mp4" } // Cloudflare R2 (free tier)
video: { kind: "stream", uid: "<cloudflare stream video id>" }        // Cloudflare Stream (paid)
video: { kind: "placeholder" }                                      // simulated playback
```

Encode vertical MP4s at 1080x1920 (or 720x1280 to save space), H.264 + AAC, with
`-movflags +faststart` so they start quickly:

```bash
ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart ep01.mp4
```

## Hosting on a $0 budget (Cloudflare Workers)

The site runs on Cloudflare Workers through the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare).

| Need | Free option | Limit to watch |
| --- | --- | --- |
| Website | Cloudflare Workers free plan | 100,000 requests a day; static files (pages, JS, CSS, images) don't count |
| Video files | Cloudflare R2 public bucket | 10 GB storage free per month, no egress fees |
| Small test videos | `public/videos` in this repo | Each file must be under 25 MiB to be served as a Worker asset |
| Domain | `reelshorts.<your-subdomain>.workers.dev` | Custom domain costs money |
| Event logs | Workers Logs (enabled in `wrangler.jsonc`) | 200,000 log lines a day on the free plan |

Cloudflare Stream has no free tier ($5 per 1,000 minutes stored plus $1 per 1,000 minutes
watched), so leave it for later. To use it, set `NEXT_PUBLIC_CF_STREAM_CUSTOMER_CODE` as a
**build** variable, since `NEXT_PUBLIC_` values are baked in at build time.

Next.js Cache Components is switched off because the adapter doesn't fully support it yet.

## Deploy to Cloudflare (from GitHub, no terminal needed)

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Import a repository**.
2. Connect GitHub and pick `ReelShorts`.
3. Keep the project name `reelshorts` (it must match `name` in `wrangler.jsonc`).
4. Set **Build command** to `npx opennextjs-cloudflare build` and **Deploy command** to
   `npx opennextjs-cloudflare deploy`.
5. Deploy. Every push to `main` redeploys automatically.

Or from a terminal: `npx wrangler login`, then `npm run deploy`.

Preview the Worker locally with `npm run preview` (http://localhost:8787).

Share links like `https://reelshorts.<subdomain>.workers.dev/watch/lagos-vows/1?utm_source=tiktok`
from social posts. Read events under the Worker's **Observability → Logs**, searching `[event]`.

The site also still deploys to Vercel unchanged if you ever want that instead.
