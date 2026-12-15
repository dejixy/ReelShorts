"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResolvedVideo } from "@/lib/video";
import { saveProgress, track } from "@/lib/track";

type Props = {
  seriesSlug: string;
  seriesTitle: string;
  palette: [string, string];
  episode: { number: number; title: string; synopsis: string; durationSec: number; free: boolean };
  totalEpisodes: number;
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
      saveProgress(seriesSlug, episode.number);
      track("episode_start", epProps);
    }
    if (!firedHalf.current && duration > 0 && time / duration >= 0.5) {
      firedHalf.current = true;
      track("episode_progress_50", epProps);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, time, duration]);

  useEffect(() => {
    if (ended) track("episode_complete", epProps);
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
      if (navLock.current) return;
      const target = dir === 1 ? next?.number : prevNumber;
      if (!target) return;
      navLock.current = true;
      if (dir === 1) track("next_episode_click", { ...epProps, via: "gesture" });
      goTo(target);
      setTimeout(() => (navLock.current = false), 800);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [next, prevNumber, goTo],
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
              <div
                className={`absolute -inset-1/3 opacity-40 blur-3xl ${playing ? "animate-drift" : ""}`}
                style={{ background: `radial-gradient(circle at 40% 35%, ${b}, transparent 50%)` }}
              />
              {!locked && (
                <div className="absolute inset-x-0 top-1/3 px-8 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
                    Placeholder episode
                  </p>
                  <p className="mt-3 text-2xl font-black leading-tight">{episode.title}</p>
                  <p className="mt-2 text-sm text-white/60">Video coming soon. Playback is simulated.</p>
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
            className="pointer-events-auto rounded-full bg-black/40 px-3 py-1.5 text-sm backdrop-blur"
            aria-label="Back to series"
          >
            ←
          </Link>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold">{seriesTitle}</div>
            <div className="text-xs text-white/60">
              Episode {episode.number} of {totalEpisodes}
            </div>
          </div>
        </div>

        {/* Centre play indicator */}
        {!playing && !ended && !locked && (
          <button
            onClick={toggle}
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-3xl backdrop-blur"
            aria-label="Play"
          >
            ▶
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
        <div className="absolute bottom-28 right-3 flex flex-col items-center gap-4">
          {!isPlaceholder && !locked && (
            <button
              onClick={() => setMutedBoth(!muted)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-lg backdrop-blur"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? "🔇" : "🔊"}
            </button>
          )}
          <Link
            href={`/series/${seriesSlug}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-lg backdrop-blur"
            aria-label="All episodes"
          >
            ☰
          </Link>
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
            <div className="h-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full bg-accent transition-[width] duration-200" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* End of episode */}
        {ended && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/75 p-8 text-center backdrop-blur-sm">
            {next ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Up next in {countdown}</p>
                <p className="text-2xl font-black">
                  Ep {next.number}: {next.title}
                </p>
                <button
                  onClick={() => {
                    track("next_episode_click", { ...epProps, via: "button" });
                    goTo(next.number);
                  }}
                  className="rounded-full bg-accent px-8 py-3 font-bold text-black"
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
                <Link href="/" className="rounded-full bg-accent px-8 py-3 font-bold text-black">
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
      </div>
    </main>
  );
}
