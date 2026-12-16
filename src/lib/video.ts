import type { VideoSource } from "./catalog";

// Cloudflare Stream customer subdomain code, e.g. the "abc123" in
// https://customer-abc123.cloudflarestream.com. Set in Vercel project env vars.
const STREAM_CUSTOMER = process.env.NEXT_PUBLIC_CF_STREAM_CUSTOMER_CODE;

export type ResolvedVideo =
  | { kind: "hls"; src: string; poster?: string }
  | { kind: "file"; src: string; mobileSrc?: string; poster?: string }
  | { kind: "placeholder" };

export function resolveVideo(v: VideoSource): ResolvedVideo {
  switch (v.kind) {
    case "stream": {
      if (!STREAM_CUSTOMER) return { kind: "placeholder" };
      const base = `https://customer-${STREAM_CUSTOMER}.cloudflarestream.com/${v.uid}`;
      return {
        kind: "hls",
        src: `${base}/manifest/video.m3u8`,
        poster: `${base}/thumbnails/thumbnail.jpg?time=1s&height=1280`,
      };
    }
    case "url":
      return v.src.endsWith(".m3u8")
        ? { kind: "hls", src: v.src, poster: v.poster }
        : { kind: "file", src: v.src, mobileSrc: v.mobileSrc, poster: v.poster };
    default:
      return { kind: "placeholder" };
  }
}
