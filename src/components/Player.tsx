"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResolvedVideo } from "@/lib/video";
import { track } from "@/lib/track";
import { markStarted, markWatched } from "@/lib/store";
import { MyListButton } from "./MyListButton";
import { EpisodeGrid } from "./EpisodeGrid";
import { ChevronLeft, GridIcon, PlayIcon, ShareIcon, VolumeIcon } from "./icons";

type Props = {
  seriesSlug: string;
  seriesTitle: string;
  palette: [string, string];
  episode: { number: number; title: string; synopsis: string; durationSec: number; free: boolean; cliffhanger?: string };
  totalEpisodes: number;
  episodes: { number: number; title: string; free: boolean }[];
  video: ResolvedVideo;
  next: { number: number; title: string } | null;
  prevNumber: number | null;
};

const AUTOPLAY_SECONDS = 5;

export function Player({
  seriesSlug,
  seriesTitle,
  palette,
  episode,
  totalEpisodes,
  episodes,
  video,
  next,
  prevNumber,
}: Props) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(episode.durationSec);
  const [ended, setEnded] = useState(false);
  const [countdown, setCountdown] = useState(AUTOPLAY_SECONDS);
  const [needsTap, setNeedsTap] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [copied, setCopied] = useState(false);
  const firedHalf = useRef(false);
  const finish = () => {
    setCountdown(AUTOPLAY_SECONDS);
    setEnded(true);
  };
  const started = useRef(false);

  const locked = !episode.free;
  const isPlaceholder = video.kind === "placeholder";
  const epProps = { series: seriesSlug, episode: episode.number };

  const goTo = useCallback(
    (n: number) => router.push(`/watch/${seriesSlug}/${n}`),
    [router, seriesSlug],
  );

  // ---------- Playback control (real video or placeholder timer) ----------
  const play = useCallback(async () => {
    if (locked) return;
    if (ended) {
      setEnded(false);
      setTime(0);
      if (videoRef.current) videoRef.current.currentTime = 0;
    }
    if (isPlaceholder) {
      setPlaying(true);
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    try {
      await el.play();
      setNeedsTap(false);
    } catch {
      // Autoplay with sound was blocked: retry muted and invite a tap for sound
      el.muted = true;
      setMuted(true);
      try {
        await el.play();
      } catch {
        setNeedsTap(true);
      }
    }
  }, [ended, isPlaceholder, locked]);

  const pause = useCallback(() => {
    if (isPlaceholder) setPlaying(false);
    else videoRef.current?.pause();
  }, [isPlaceholder]);

  const toggle = () => (playing ? pause() : play());

  // Attach source (HLS via hls.js where the browser lacks native support)
  useEffect(() => {
    if (locked || isPlaceholder) return;
    const el = videoRef.current;
    if (!el) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    if (video.kind === "hls" && !el.canPlayType("application/vnd.apple.mpegurl")) {
      import("hls.js").then(({ default: Hls }) => {
        if (cancelled || !Hls.isSupported()) return;
        const hls = new Hls({ capLevelToPlayerSize: true });
        hls.loadSource(video.src);
        hls.attachMedia(el);
        destroy = () => hls.destroy();
      });
    } else {
      el.src = video.src;
    }
    return () => {
      cancelled = true;
      el.pause();
      destroy?.();
    };
  }, [video, locked, isPlaceholder]);

  // Placeholder: simulate playback so the full flow (progress, end, next) is testable
  useEffect(() => {
    if (!isPlaceholder || !playing) return;
    const id = setInterval(() => {
      setTime((t) => {
        const nt = t + 0.25;
        if (nt >= duration) {
          setPlaying(false);
          finish();
          return duration;
        }
        return nt;
      });
    }, 250);
    return () => clearInterval(id);
       
  }, [isPlaceholder, playing, duration]);

  // Try to autoplay on load
  useEffect(() => {
    if (locked) {
      track("locked_episode_view", epProps);
      return;
    }
    const id = setTimeout(play, 0);
    return () => {
      clearTimeout(id);
      pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Tracking ----------
  useEffect(() => {
    if (playing && !started.current) {
      started.current = true;
      markStarted(seriesSlug, episode.number);
      track("episode_start", epProps);
    }
    if (!firedHalf.current && duration > 0 && time / duration >= 0.5) {
      firedHalf.current = true;
      track("episode_progress_50", epProps);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, time, duration]);

  useEffect(() => {
    if (!ended) return;
    track("episode_complete", epProps);
    markWatched(seriesSlug, episode.number);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended]);

  // ---------- Auto-advance countdown ----------
  useEffect(() => {
    if (!ended || !next) return;
    const id = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [ended, next]);

  useEffect(() => {
    if (ended && next && countdown === 0) goTo(next.number);
  }, [ended, next, countdown, goTo]);

  // ---------- Gestures: swipe / wheel / keys ----------
  const touchY = useRef<number | null>(null);
  const navLock = useRef(false);
  const navigate = useCallback(
    (dir: 1 | -1) => {
      if (navLock.current || sheet) return;
      const target = dir === 1 ? next?.number : prevNumber;
      if (!target) return;
      navLock.current = true;
      if (dir === 1) track("next_episode_click", { ...epProps, via: "gesture" });
      goTo(target);
      setTimeout(() => (navLock.current = false), 800);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [next, prevNumber, goTo, sheet],
  );

  const setMutedBoth = (m: boolean) => {
    setMuted(m);
    if (videoRef.current) videoRef.current.muted = m;
    if (!m) setNeedsTap(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowDown") navigate(1);
      else if (e.key === "ArrowUp") navigate(-1);
      else if (e.key === "m") setMutedBoth(!muted);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const t = ((e.clientX - rect.left) / rect.width) * duration;
    setTime(t);
    setEnded(false);
    if (videoRef.current) videoRef.current.currentTime = t;
  };

  const pct = duration ? Math.min(100, (time / duration) * 100) : 0;
  const [a, b] = palette;

  return (
    <main
      className="fixed inset-0 flex items-center justify-center bg-black select-none"
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchY.current === null) return;
        const dy = e.changedTouches[0].clientY - touchY.current;
        touchY.current = null;
        if (Math.abs(dy) > 70) navigate(dy < 0 ? 1 : -1);
      }}
      onWheel={(e) => {
        if (Math.abs(e.deltaY) > 40) navigate(e.deltaY > 0 ? 1 : -1);
      }}
    >
      {/* 9:16 stage: full screen on phones, centred column on desktop */}
      <div className="relative h-full w-full overflow-hidden sm:aspect-[9/16] sm:h-[100dvh] sm:w-auto">
        {/* Media layer */}
        <div className="absolute inset-0" onClick={toggle}>
          {isPlaceholder || locked ? (
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(170deg, ${a} 0%, #050505 60%, ${b} 150%)` }}
            >
              <div className="adire absolute inset-0 opacity-[0.06]" />
              <div className="absolute inset-0 bg-[#0a1424]/55 mix-blend-multiply" />
              <div
                className={`absolute -inset-1/3 opacity-25 blur-3xl ${playing ? "animate-drift" : ""}`}
                style={{ background: `radial-gradient(circle at 40% 35%, ${b}, transparent 50%)` }}
              />
              {!locked && (
                <div className="absolute inset-x-0 top-[20%] px-8 text-center">
                  <p className="font-display text-sm font-black uppercase tracking-[0.3em] text-accent">
                    Episode {episode.number}
                  </p>
                  <p className="mt-2 font-display text-[clamp(2rem,9vw,3rem)] font-black leading-[0.95] break-words text-balance">{episode.title}</p>
                  <p className="mt-4 text-xs text-cream/50">Video coming soon. Playback is simulated.</p>
                </div>
              )}
            </div>
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              playsInline
              preload="auto"
              muted={muted}
              poster={video.kind === "hls" ? video.poster : undefined}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || episode.durationSec)}
              onEnded={finish}
            />
          )}
        </div>

        {/* Top bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center gap-3 bg-gradient-to-b from-black/70 to-transparent p-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <Link
            href={`/series/${seriesSlug}`}
            className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-black/40 backdrop-blur"
            aria-label="Back to series"
          >
            <ChevronLeft />
          </Link>
          <div className="min-w-0">
            <div className="truncate font-display text-lg font-black uppercase leading-none">{seriesTitle}</div>
            <div className="text-xs text-white/60">
              Episode {episode.number} of {totalEpisodes}
            </div>
          </div>
        </div>

        {/* Centre play indicator */}
        {!playing && !ended && !locked && (
          <button
            onClick={toggle}
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/70 bg-black/40 backdrop-blur"
            aria-label="Play"
          >
            <PlayIcon className="ml-1 h-8 w-8" />
          </button>
        )}

        {needsTap && muted && !isPlaceholder && (
          <button
            onClick={() => setMutedBoth(false)}
            className="absolute left-1/2 top-20 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black"
          >
            🔇 Tap for sound
          </button>
        )}

        {/* Right rail */}
        <div className="absolute bottom-32 right-2 flex flex-col items-center gap-5 text-white drop-shadow-lg">
          <MyListButton slug={seriesSlug} variant="icon" className="flex flex-col items-center gap-1" />
          <button onClick={() => { pause(); setSheet(true); }} className="flex flex-col items-center gap-1" aria-label="Episodes">
            <GridIcon className="h-6 w-6" />
            <span className="text-[10px] font-semibold">Episodes</span>
          </button>
          {!isPlaceholder && !locked && (
            <button onClick={() => setMutedBoth(!muted)} className="flex flex-col items-center gap-1" aria-label={muted ? "Unmute" : "Mute"}>
              <VolumeIcon muted={muted} className="h-6 w-6" />
              <span className="text-[10px] font-semibold">{muted ? "Muted" : "Sound"}</span>
            </button>
          )}
          <button
            onClick={async () => {
              const url = `${location.origin}/watch/${seriesSlug}/${episode.number}`;
              try {
                if (navigator.share) await navigator.share({ title: seriesTitle, url });
                else {
                  await navigator.clipboard.writeText(url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }
              } catch {}
            }}
            className="flex flex-col items-center gap-1"
            aria-label="Share"
          >
            <ShareIcon className="h-6 w-6" />
            <span className="text-[10px] font-semibold">{copied ? "Copied" : "Share"}</span>
          </button>
        </div>

        {/* Bottom info + progress */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <h1 className="pr-14 text-lg font-bold leading-snug">
            Ep {episode.number}: {episode.title}
          </h1>
          <p className="mt-1 line-clamp-2 pr-14 text-sm text-white/70">{episode.synopsis}</p>
          {next && !locked && (
            <p className="mt-2 text-xs text-white/40">Swipe up for Episode {next.number}</p>
          )}
          <div className="mt-3 h-6 cursor-pointer py-2" onClick={seek} role="slider" aria-label="Seek" aria-valuenow={Math.round(pct)}>
            <div className="relative h-1.5 rounded-full bg-white/20">
              <div className="h-full rounded-full bg-accent transition-[width] duration-200" style={{ width: `${pct}%` }} />
              <div
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_3px_rgba(0,0,0,0.4)] transition-[left] duration-200"
                style={{ left: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* End of episode */}
        {ended && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/75 p-8 text-center backdrop-blur-sm">
            {next ? (
              <>
                {episode.cliffhanger && (
                  <>
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cream/50">Episode {episode.number} ended on</p>
                    <p className="max-w-xs font-serif text-2xl italic leading-snug text-cream">{episode.cliffhanger}</p>
                    <div className="my-2 h-px w-16 bg-cream/20" />
                  </>
                )}
                <p className="text-xs font-semibold uppercase tracking-widest text-cream/50">Up next in {countdown}</p>
                <p className="font-display text-4xl font-black uppercase leading-none">
                  Ep {next.number}: {next.title}
                </p>
                <button
                  onClick={() => {
                    track("next_episode_click", { ...epProps, via: "button" });
                    goTo(next.number);
                  }}
                  className="rounded-full bg-accent px-8 py-3 font-bold text-white shadow-[0_10px_30px_-10px_rgba(200,33,61,0.9)]"
                >
                  ▶ Play now
                </button>
                <button onClick={() => { setEnded(false); setTime(0); play(); }} className="text-sm text-white/60 underline">
                  Replay
                </button>
              </>
            ) : (
              <>
                <p className="text-2xl font-black">You finished {seriesTitle}</p>
                <p className="text-white/60">New series drop soon.</p>
                <Link href="/" className="rounded-full bg-accent px-8 py-3 font-bold text-white shadow-[0_10px_30px_-10px_rgba(200,33,61,0.9)]">
                  Browse more
                </Link>
              </>
            )}
          </div>
        )}

        {/* Locked / premium gate */}
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/60 p-8 text-center backdrop-blur-md">
            <span className="text-4xl">🔒</span>
            <p className="text-2xl font-black">Ep {episode.number}: {episode.title}</p>
            <p className="max-w-xs text-white/70">
              This is a premium episode. Unlocking is coming soon, so stay tuned for how the story ends.
            </p>
            {prevNumber && (
              <button onClick={() => goTo(prevNumber)} className="text-sm text-white/60 underline">
                Back to Episode {prevNumber}
              </button>
            )}
          </div>
        )}
        {/* Episodes sheet */}
        {sheet && (
          <div className="absolute inset-0 z-30 flex items-end bg-black/60" onClick={() => setSheet(false)}>
            <div
              className="animate-sheet max-h-[70%] w-full overflow-y-auto rounded-t-2xl bg-zinc-900 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
              <div className="mb-4 flex items-baseline justify-between">
                <h2 className="text-lg font-bold">{seriesTitle}</h2>
                <span className="text-xs text-white/50">{totalEpisodes} episodes</span>
              </div>
              <EpisodeGrid slug={seriesSlug} episodes={episodes} current={episode.number} onPick={() => setSheet(false)} compact />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
