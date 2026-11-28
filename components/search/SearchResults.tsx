"use client";

import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlassIcon as SearchIcon } from "@heroicons/react/24/outline";
import type { SearchPost } from "@/lib/types";

type SearchResultsProps = {
  query: string;
  results: SearchPost[];
  isLoading: boolean;
  failed: boolean;
  onSelect: () => void;
};

export default function SearchResults({
  query,
  results,
  isLoading,
  failed,
  onSelect,
}: SearchResultsProps) {
  if (failed)
    return (
      <p role="alert" className="px-3 py-6 text-center text-sm text-red-700">
        Something went wrong. Please try again.
      </p>
    );

  if (isLoading && results.length === 0) return <SkeletonLoading />;

  if (!results || results.length === 0)
    return (
      <p className="px-3 py-6 text-center text-sm text-gray-500">
        No posts found for “{query.trim()}”
      </p>
    );

  return (
    <ul className="space-y-0.5">
      {results.map((post) => (
        <li key={post.id}>
          <Link
            onClick={onSelect}
            href={`/?post=${post.id}`}
            className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-gray-100"
          >
            {post.imageId ? (
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                <Image
                  src={`/api/images/${post.imageId}`}
                  alt=""
                  fill
                  unoptimized
                  sizes="48px"
                  className="object-cover"
                />
              </div>
            ) : (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100">
                <SearchIcon className="h-4.5 w-4.5 stroke-3 text-gray-500" />
              </span>
            )}

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {post?.user?.name ?? "Unknown user"}
              </p>

              <p className="line-clamp-2 text-sm text-gray-600">
                <Highlight text={post.content} query={query} />
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SkeletonLoading() {
  return (
    <div role="status">
      <span className="sr-only">Searching posts...</span>

      <ul aria-hidden className="space-y-1 p-1">
        {Array.from({ length: 3 }, (_, i) => (
          <li
            key={i}
            className="flex animate-pulse items-center gap-3 rounded-lg p-2"
          >
            <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-gray-200" />
              <div className="h-3 w-4/5 rounded bg-gray-200" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Wrap matches in <mark>, case-insensitive
function Highlight({ text, query }: { text: string; query: string }) {
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!escaped) return <>{text}</>;

  const parts = text.split(new RegExp(`(${escaped})`, "gi"));

  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.trim().toLowerCase() ? (
          <mark
            key={i}
            className="rounded-sm bg-blue-100 text-inherit dark:bg-blue-500/30"
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
