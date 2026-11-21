import { MagnifyingGlassIcon as SearchIcon } from "@heroicons/react/24/outline";

type SearchInputProps = {
  id: string;
  value: string;
  isFocused: boolean;
  autoFocus?: boolean;
  onClose: () => void;
  onChange: (value: string) => void;
  onIsFocused: (isFocus: boolean) => void;
};

export default function SearchInput({
  id,
  value,
  onChange,
  isFocused,
  onIsFocused,
  autoFocus = false,
}: SearchInputProps) {
  return (
    <label
      htmlFor={id}
      className="focus-within:bg-surface flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-gray-100 px-3 transition focus-within:ring-2 focus-within:ring-blue-500/40"
    >
      {!isFocused && <SearchIcon className="size-5 shrink-0 text-gray-500" />}

      <input
        id={id}
        name={id}
        type="search"
        data-no-ring
        value={value}
        autoFocus={autoFocus}
        placeholder="Search Facebook"
        onBlur={() => onIsFocused(false)}
        onFocus={() => onIsFocused(true)}
        onChange={(e) => onChange(e.target.value)}
        className="h-full min-w-0 flex-1 border-none bg-transparent py-0 pt-1 text-sm outline-none sm:text-[15px]"
      />
    </label>
  );
}
