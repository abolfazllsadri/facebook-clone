"use client";

import {
  MagnifyingGlassIcon as SearchIcon,
  XMarkIcon as CloseIcon,
} from "@heroicons/react/24/outline";

type SearchInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  autoFocus?: boolean;
};

export default function SearchInput({
  id,
  value,
  onChange,
  onClose,
  autoFocus,
}: SearchInputProps) {
  return (
    <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-gray-200/60 px-3 focus-within:ring-2 focus-within:ring-blue-500">
      <SearchIcon className="size-4.5 shrink-0 stroke-2 text-gray-500" />

      <input
        id={id}
        data-no-ring
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        autoFocus={autoFocus}
        aria-label="Search posts"
        placeholder="Search Facebook"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="h-full min-w-0 flex-1 bg-transparent text-sm leading-none outline-none placeholder:text-gray-500"
      />

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-400/60 text-white transition hover:bg-gray-500/70"
        >
          <CloseIcon className="size-3 stroke-3" />
        </button>
      )}
    </div>
  );
}
