"use client";

import { useEffect, useState } from "react";
import { MIN_SEARCH_LENGTH } from "@/lib/validation";
import type { SearchPost } from "@/lib/types";

const DEBOUNCE_MS = 250;

type SearchState = { query: string; posts: SearchPost[]; failed: boolean };

export function useSearch(query: string) {
  const text = query.trim();
  const canSearch = text.length >= MIN_SEARCH_LENGTH;

  const [state, setState] = useState<SearchState | null>(null);
  const [debounced, setDebounced] = useState(text);

  // Wait until the user pauses typing
  useEffect(() => {
    const id = setTimeout(() => setDebounced(text), DEBOUNCE_MS);

    return () => clearTimeout(id);
  }, [text]);

  useEffect(() => {
    if (debounced.length < MIN_SEARCH_LENGTH) return;

    const controller = new AbortController();

    async function searchPosts(): Promise<void> {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(debounced)}`,
          { signal: controller.signal },
        );

        if (!res.ok) throw new Error("Search failed");

        const data = (await res.json()) as { posts: SearchPost[] };

        setState({
          query: debounced,
          posts: data.posts,
          failed: false,
        });
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") return;

        setState({
          query: debounced,
          posts: [],
          failed: true,
        });
      }
    }

    searchPosts();

    // Cancel the previous request when the query changes
    return () => controller.abort();
  }, [debounced]);

  const current =
    canSearch && text === debounced && state?.query === text ? state : null;
  const isLoading = canSearch && (debounced !== text || current === null);

  return { canSearch, current, isLoading };
}
