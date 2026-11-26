import { ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";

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
    <div className="py-1">
      <div className="flex items-center justify-between px-3 py-1">
        <h3 className="text-sm font-semibold text-gray-900">Recent</h3>

        <button
          type="button"
          onClick={onClear}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear all
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item} className="flex items-center gap-1 px-1">
            <button
              type="button"
              onClick={() => onPick(item)}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-gray-100"
            >
              <ClockIcon className="size-5 shrink-0 text-gray-500" />

              <span dir="auto" className="truncate text-gray-900">
                {item}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onRemove(item)}
              aria-label={`Remove ${item} from recent searches`}
              className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
            >
              <XMarkIcon className="size-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
