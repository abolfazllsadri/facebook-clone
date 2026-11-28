"use client";

import { XMarkIcon as CloseIcon } from "@heroicons/react/24/outline";

type RecentSearchesProps = {
  items: string[];
  onPick: (query: string) => void;
  onRemove: (query: string) => void;
  onClear: () => void;
};

export default function RecentSearches({
  items,
  onPick,
  onRemove,
  onClear,
}: RecentSearchesProps) {
  if (items.length === 0)
    return (
      <p className="px-3 py-6 text-center text-sm text-gray-500">
        Your recent searches will appear here.
      </p>
    );

  return (
    <div>
      <div className="flex items-center justify-between px-2 pt-1 pb-2">
        <h2 className="text-sm font-semibold">Recent searches</h2>

        <button
          type="button"
          onClick={onClear}
          className="cursor-pointer rounded px-1 text-sm text-blue-700 hover:underline dark:text-blue-400"
        >
          Clear all
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center rounded-lg hover:bg-gray-100"
          >
            <button
              type="button"
              onClick={() => onPick(item)}
              className="min-w-0 flex-1 cursor-pointer truncate px-2 py-2.5 text-left text-sm"
            >
              {item}
            </button>

            <button
              type="button"
              onClick={() => onRemove(item)}
              aria-label={`Remove ${item} from recent searches`}
              className="mr-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 hover:bg-gray-200"
            >
              <CloseIcon className="size-4 stroke-current stroke-[2.5]" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
