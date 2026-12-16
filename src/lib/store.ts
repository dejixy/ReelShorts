"use client";

// Browser-only viewer state: watch progress and My List, kept in localStorage.
// Components read it with useProgress()/useMyList(), which re-render on change.

import { useSyncExternalStore } from "react";

export type SeriesProgress = { episode: number; at: number; watched: number[] };
type ProgressMap = Record<string, SeriesProgress>;

const PROGRESS_KEY = "rs:progress";
const LIST_KEY = "rs:mylist";
const EVENT = "rs:store";

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function parse<T>(raw: string, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// ---------- Progress ----------

export function useProgress(): ProgressMap {
  const raw = useSyncExternalStore(subscribe, () => read(PROGRESS_KEY), () => "");
  return parse<ProgressMap>(raw, {});
}

export function markStarted(slug: string, episode: number) {
  const all = parse<ProgressMap>(read(PROGRESS_KEY), {});
  const prev = all[slug] ?? { episode, at: 0, watched: [] };
  all[slug] = { ...prev, episode, at: Date.now() };
  write(PROGRESS_KEY, all);
}

export function markWatched(slug: string, episode: number) {
  const all = parse<ProgressMap>(read(PROGRESS_KEY), {});
  const prev = all[slug] ?? { episode, at: Date.now(), watched: [] };
  const watched = Array.from(new Set([...(prev.watched ?? []), episode])).sort((a, b) => a - b);
  all[slug] = { ...prev, watched };
  write(PROGRESS_KEY, all);
}

// ---------- My List ----------

export function useMyList(): string[] {
  const raw = useSyncExternalStore(subscribe, () => read(LIST_KEY), () => "");
  return parse<string[]>(raw, []);
}

export function toggleMyList(slug: string) {
  const list = parse<string[]>(read(LIST_KEY), []);
  write(LIST_KEY, list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list]);
}
