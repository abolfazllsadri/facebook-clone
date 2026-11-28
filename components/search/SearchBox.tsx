"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  MagnifyingGlassIcon as SearchIcon,
} from "@heroicons/react/24/outline";
import { MIN_SEARCH_LENGTH } from "@/lib/validation";
import Logo from "@/components/ui/Logo";
import RecentSearches from "@/components/search/RecentSearches";
import SearchInput from "@/components/search/SearchInput";
import SearchResults from "@/components/search/SearchResults";
import { useRecentSearches } from "@/components/search/useRecentSearches";
import { useSearch } from "@/components/search/useSearch";

export default function SearchBox({ userId }: { userId: string }) {
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  const recent = useRecentSearches(userId);
  const { canSearch, current, isLoading } = useSearch(query);

  function closeSearch() {
    setQuery("");
    setIsSearchOpen(false);
  }

  function handleSelect() {
    recent.add(query);
    closeSearch();
  }

  // Close on outside click
  useEffect(() => {
    if (!isSearchOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (!searchRef.current?.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isSearchOpen]);

  const trimmed = query.trim();

  return (
    <div className="flex items-center gap-2">
      <Logo width={40} height={40} />

      {/* DESKTOP trigger */}
      <button
        type="button"
        onClick={() => setIsSearchOpen(true)}
        aria-expanded={isSearchOpen}
        aria-controls="search-panel"
        className="hidden h-10 w-60 cursor-text items-center gap-1.5 rounded-full bg-gray-200/60 px-3 text-[15px] text-gray-600 xl:flex"
      >
        <SearchIcon className="size-4.5 shrink-0 stroke-2" />
        <span className="leading-none">Search Facebook</span>
      </button>

      {/* MOBILE trigger */}
      <button
        type="button"
        aria-label="Search posts"
        onClick={() => setIsSearchOpen(true)}
        aria-expanded={isSearchOpen}
        aria-controls="search-panel"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gray-200/60 xl:hidden"
      >
        <SearchIcon className="size-4.5 stroke-2 text-gray-600" />
      </button>

      {isSearchOpen && (
        <div
          ref={searchRef}
          id="search-panel"
          className="shadow-facebook bg-surface fixed top-0 left-0 z-300 w-full max-w-83 rounded-b-lg"
        >
          <div className="flex h-14 items-center gap-2 px-2">
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:bg-gray-100"
            >
              <ArrowLeftIcon className="h-4.5 w-4.5 stroke-3 text-gray-600" />
            </button>

            <SearchInput
              id="search-overlay"
              value={query}
              onChange={setQuery}
              onClose={closeSearch}
              autoFocus
            />
          </div>

          {/* Dropdown body: scrolls on its own when results are long */}
          <div className="max-h-[calc(100dvh-4.5rem)] scrollbar-thin overflow-y-auto overscroll-contain border-t border-gray-200 p-2">
            {trimmed === "" && (
              <RecentSearches
                items={recent.items}
                onPick={setQuery}
                onRemove={recent.remove}
                onClear={recent.clear}
              />
            )}

            {trimmed !== "" && !canSearch && (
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
                onSelect={handleSelect}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
