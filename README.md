# ReelShorts (working name)

A mobile-first website for watching short vertical drama series (60 to 90 second episodes).
Built with Next.js 16 (App Router) and Tailwind CSS. Deploys to Vercel with zero config.

## What's here

- **Home** (`/`): featured series, continue watching (saved in the browser), all series.
- **Series page** (`/series/[slug]`): synopsis and episode list, with free and premium badges.
- **Watch page** (`/watch/[slug]/[ep]`): full-screen 9:16 player. Tap to pause, swipe up or down
  (or arrow keys, or scroll) to change episode, auto-advance to the next episode after 5 seconds,
  and a premium gate for locked episodes.
- **Events** (`POST /api/events`): logs `episode_start`, `episode_progress_50`, `episode_complete`,
  `next_episode_click` and `locked_episode_view`, with `utm_source` from social links. On Vercel,
  read them in the project's Logs tab by searching `[event]`.

Episodes without video play a simulated placeholder so the whole flow can be tested today.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Adding episodes

Everything lives in `src/lib/catalog.ts`. Each episode has a `video` field:

```ts
video: { kind: "url", src: "/videos/lagos-vows/ep01.mp4" }          // file in /public (free on Vercel)
video: { kind: "url", src: "https://pub-xxxx.r2.dev/lagos-vows/ep01.mp4" } // Cloudflare R2 (free tier)
video: { kind: "stream", uid: "<cloudflare stream video id>" }        // Cloudflare Stream (paid)
video: { kind: "placeholder" }                                      // simulated playback
```

Encode vertical MP4s at 1080x1920 (or 720x1280 to save space), H.264 + AAC, with
`-movflags +faststart` so they start quickly:

```bash
ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart ep01.mp4
```

## Hosting on a $0 budget

| Need | Free option | Limit to watch |
| --- | --- | --- |
| Website | Vercel Hobby | Non-commercial use only, so move to Pro before charging money |
| Video files | `public/videos` in this repo, served by Vercel | 100 GB of bandwidth per month on Hobby; keep files small |
| Video files (more room) | Cloudflare R2 public bucket | 10 GB storage free per month, no egress fees |
| Domain | `*.vercel.app` subdomain | Custom domain costs money |

Cloudflare Stream has no free tier ($5 per 1,000 minutes stored plus $1 per 1,000 minutes
watched), so leave it for later. To use it, set `NEXT_PUBLIC_CF_STREAM_CUSTOMER_CODE` in Vercel.

## Deploy

1. Push this repo to GitHub.
2. On vercel.com, choose **Add New → Project**, import the repo, keep the defaults, and deploy.
3. Share links like `https://<project>.vercel.app/watch/lagos-vows/1?utm_source=tiktok` from social posts.
