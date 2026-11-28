"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "recent-searches";
const MAX_RECENT = 6;
const CHANGE_EVENT = "recent-searches-change";
const EMPTY = "[]";

type ChangeDetail = { key: string };

// Read data from localStorage
function readRaw(key: string): string {
  try {
    return localStorage.getItem(key) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

// Convert JSON string to a valid string array
function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);

    if (!Array.isArray(value)) return [];

    const seen = new Set<string>();

    return value
      .filter((item): item is string => {
        if (typeof item !== "string") return false;

        const normalized = item.toLowerCase();

        if (seen.has(normalized)) return false;

        seen.add(normalized);
        return true;
      })
      .slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

// Save data and notify subscribers in the current tab
function write(key: string, items: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<ChangeDetail>(CHANGE_EVENT, { detail: { key } }),
  );
}

// Subscribe to changes in the current tab and other tabs
function subscribe(key: string, callback: () => void) {
  const handleLocalChange = (event: Event) => {
    const changedKey = (event as CustomEvent<ChangeDetail>).detail?.key;

    if (changedKey === key) callback();
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) callback();
  };

  window.addEventListener(CHANGE_EVENT, handleLocalChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(CHANGE_EVENT, handleLocalChange);
    window.removeEventListener("storage", handleStorage);
  };
}

// Server snapshot for SSR and hydration
const getServerSnapshot = () => EMPTY;

/** Recent searches of one user, kept in this browser only */
export function useRecentSearches(userId: string | null | undefined) {
  const key = userId ? `${STORAGE_KEY}:${userId}` : null;

  // Keep the subscription function stable
  const subscribeToKey = (callback: () => void) => {
    if (!key) return () => {};
    return subscribe(key, callback);
  };

  // Read the latest snapshot
  const getSnapshot = () => (key ? readRaw(key) : EMPTY);

  const raw = useSyncExternalStore(
    subscribeToKey,
    getSnapshot,
    getServerSnapshot,
  );

  const items = parse(raw);

  /** Add a new search to history */
  const add = (query: string) => {
    if (!key) return;

    const text = query.trim();
    if (!text) return;

    const curItems = parse(readRaw(key));
    const filterItems = curItems.filter(
      (item) => item.toLowerCase() !== text.toLowerCase(),
    );

    const next = [text, ...filterItems].slice(0, MAX_RECENT);

    write(key, next);
  };

  /** Remove a search from history */
  const remove = (query: string) => {
    if (!key) return;

    const text = query.trim().toLowerCase();
    if (!text) return;

    const curItems = parse(readRaw(key));
    const filterItems = curItems.filter(
      (item) => item.toLowerCase() !== text.toLowerCase(),
    );

    write(key, filterItems);
  };

  /** Clear all search history */
  const clear = () => {
    if (!key) return;
    write(key, []);
  };

  return { items, add, remove, clear };
}
