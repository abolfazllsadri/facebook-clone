"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  MagnifyingGlassIcon as SearchIcon,
} from "@heroicons/react/24/outline";
import { MIN_SEARCH_LENGTH } from "@/lib/validation";
import Logo from "@/components/ui/Logo";
import SearchInput from "@/components/search/SearchInput";
import SearchResults from "@/components/search/SearchResults";
import RecentSearches from "@/components/search/RecentSearches";
import { useRecentSearches } from "@/components/search/useRecentSearches";
import type { SearchPost } from "@/lib/types";

type SearchResponse = { query: string; posts: SearchPost[]; failed: boolean };

export default function SearchBox({ userId }: { userId: string }) {
  const recent = useRecentSearches(userId);

  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  const queryValue = query.trim();
  const canSearch = queryValue.length >= MIN_SEARCH_LENGTH;

  // Only an answer for the current text counts
  const current = response?.query === queryValue ? response : null;

  // Derived, not stored: a valid query that has no answer yet
  const isLoading = canSearch && !current;

  function closeSearch() {
    setQuery("");
    setResponse(null);
    setIsSearchOpen(false);
  }

  useEffect(() => {
    if (!isSearchOpen || !canSearch) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(queryValue)}`,
          { signal: controller.signal },
        );

        if (!res.ok) throw new Error("Search request failed");

        const data: { posts: SearchPost[] } = await res.json();

        setResponse({ query: queryValue, posts: data.posts, failed: false });
      } catch {
        // An aborted request belongs to an older query, so it is ignored
        if (controller.signal.aborted) return;

        setResponse({ query: queryValue, posts: [], failed: true });
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [queryValue, canSearch, isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;

    function handleClickOutside(e: MouseEvent) {
      recent.add(query);

      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        closeSearch();
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSearchOpen, recent, query]);

  return (
    <div className="flex items-center gap-2">
      <Logo width={40} height={40} />

      {/* DESKTOP */}
      <button
        type="button"
        onClick={() => setIsSearchOpen(true)}
        className="hidden h-10 w-60 cursor-text items-center rounded-full bg-gray-200/60 px-3 text-[15px] text-gray-500 xl:flex"
      >
        <SearchIcon className="h-4.5 w-4.5 stroke-2 text-gray-500" />
        <span className="ml-1.5 pt-1 font-normal">Search Facebook</span>
      </button>

      {/* MOBILE */}
      <button
        type="button"
        aria-label="Search posts"
        onClick={() => setIsSearchOpen(true)}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-200/60 xl:hidden"
      >
        <SearchIcon className="h-4.5 w-4.5 stroke-2 text-gray-500" />
      </button>

      {isSearchOpen && (
        <div
          ref={searchRef}
          className="shadow-facebook bg-surface fixed top-0 left-0 z-300 w-full max-w-83 rounded-b-lg"
        >
          <div className="flex h-14 items-center gap-2 px-2">
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:bg-gray-100"
            >
              <ArrowLeftIcon className="h-4.5 w-4.5 stroke-3 text-gray-500" />
            </button>

            <SearchInput
              id="search-overlay"
              value={query}
              onChange={setQuery}
              autoFocus
              onClose={closeSearch}
              isFocused={isFocused}
              onIsFocused={setIsFocused}
            />
          </div>

          {isSearchOpen && (
            <div className="...your dropdown classes">
              {query.trim() === "" && (
                <RecentSearches
                  items={recent.items}
                  onPick={setQuery}
                  onRemove={recent.remove}
                  onClear={recent.clear}
                />
              )}

              {query.trim() !== "" && !canSearch && (
                <p className="px-3 py-6 text-center text-sm text-gray-500">
                  Type at least {MIN_SEARCH_LENGTH} characters
                </p>
              )}

              {canSearch && (
                <SearchResults
                  query={query}
                  results={current?.posts ?? []}
                  isLoading={isLoading}
                  failed={current?.failed ?? false}
                  onClose={closeSearch}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
