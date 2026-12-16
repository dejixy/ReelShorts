"use client";

// Minimal event tracking for the pilot's key question:
// do viewers finish episode 1 and come back for episode 2?
// Events go to /api/events, which logs them (visible in Workers Logs).
// Swap for PostHog, Plausible or similar later.

export type TrackEvent =
  | "episode_start"
  | "episode_complete"
  | "episode_progress_50"
  | "next_episode_click"
  | "locked_episode_view"
  | "my_list_add";

export function track(event: TrackEvent, props: Record<string, string | number> = {}) {
  try {
    const params = new URLSearchParams(window.location.search);
    const body = JSON.stringify({
      event,
      ...props,
      utm_source: params.get("utm_source") ?? undefined,
      ts: Date.now(),
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/events", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/events", { method: "POST", body, keepalive: true });
    }
  } catch {
    // never let tracking break playback
  }
}
