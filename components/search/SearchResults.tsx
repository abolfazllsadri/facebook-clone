"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon as SearchIcon } from "@heroicons/react/24/outline";
import { MIN_SEARCH_LENGTH } from "@/lib/validation";
import Spinner from "@/components/ui/Spinner";
import RelativeTime from "@/components/ui/RelativeTime";
import type { SearchPost } from "@/lib/types";
import RecentSearches from "@/components/search/RecentSearches";

type SearchResultsProps = {
  query: string;
  results: SearchPost[];
  isLoading: boolean;
  failed: boolean;
  onClose: () => void;
  recent: string[];
  onPickRecent: (query: string) => void;
  onRemoveRecent: (query: string) => void;
  onClearRecent: () => void;
};

export default function SearchResults({
  query,
  results,
  isLoading,
  failed,
  onClose,
  recent,
  onPickRecent,
  onRemoveRecent,
  onClearRecent,
}: SearchResultsProps) {
  const router = useRouter();

  function handlePostClick(id: string) {
    onClose();
    router.push(`/?post=${id}`);
  }

  if (query.length < MIN_SEARCH_LENGTH)
    return (
      <RecentSearches
        items={recent}
        onPick={onPickRecent}
        onRemove={onRemoveRecent}
        onClear={onClearRecent}
      />
    );

  return (
    <div className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto px-2 py-4">
      {isLoading && <Spinner />}

      {!isLoading && failed && (
        <Message>Couldn&apos;t search. Try again.</Message>
      )}

      {!isLoading && !failed && results.length === 0 && (
        <Message>No posts found</Message>
      )}

      {!isLoading && results.length > 0 && (
        <ul className="flex flex-col gap-1">
          {results.map(({ id, content, createdAt, user, imageId }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handlePostClick(id)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-left transition hover:bg-gray-200/60"
              >
                {imageId ? (
                  <Image
                    width={36}
                    height={36}
                    alt="Post image"
                    src={`/api/images/${imageId}`}
                    className="h-9 w-9 shrink-0 rounded-lg border-2 border-gray-200 object-cover"
                  />
                ) : (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    <SearchIcon className="h-4.5 w-4.5 stroke-3 text-gray-500" />
                  </span>
                )}

                <span className="flex min-w-0 flex-1 flex-col">
                  <span dir="auto" className="truncate text-sm font-semibold">
                    {user?.name ?? "Unknown user"}
                  </span>

                  <span className="flex items-center gap-1 text-xs text-gray-600">
                    <span dir="auto" className="truncate">
                      {content}
                    </span>

                    <span aria-hidden>·</span>

                    <span className="shrink-0">
                      <RelativeTime date={createdAt} showTooltip={false} />
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Message({ children }: { children: string }) {
  return (
    <p className="py-2 text-center text-[15px] text-gray-500">{children}</p>
  );
}
