"use client";

import { useMemo, useSyncExternalStore } from "react";

const MAX_RECENT = 5;
const CHANGE_EVENT = "recent-searches-change";

// localStorage can be blocked (private mode, disabled storage), so never let it throw
function readRaw(key: string) {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);

    if (!Array.isArray(value)) return [];

    return value
      .filter((item): item is string => typeof item === "string")
      .slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

function write(key: string, list: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    // The "storage" event only fires in other tabs, so tell this tab ourselves
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Storage is full or blocked: recent searches are optional, so ignore
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Recent searches of one user, kept in this browser only
export function useRecentSearches(userId: string) {
  const key = `recent-searches:${userId}`;

  // Server and first render see "" (empty list), then the real value arrives
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => "",
  );

  const items = useMemo(() => parse(raw), [raw]);

  // Handlers read the latest stored list, so they are never stale
  function add(query: string) {
    const text = query.trim();

    if (!text) return;

    const current = parse(readRaw(key));
    const rest = current.filter(
      (item) => item.toLowerCase() !== text.toLowerCase(),
    );

    write(key, [text, ...rest].slice(0, MAX_RECENT));
  }

  function remove(query: string) {
    write(
      key,
      parse(readRaw(key)).filter((item) => item !== query),
    );
  }

  function clear() {
    write(key, []);
  }

  return { items, add, remove, clear };
}
