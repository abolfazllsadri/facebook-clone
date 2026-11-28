"use client";

import { useRef } from "react";
import { PhotoIcon } from "@heroicons/react/24/solid";

type PhotoButtonProps = {
  onSelect: (file: File) => void;
};

export default function PhotoButton({ onSelect }: PhotoButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) onSelect(file);

    e.target.value = "";
  }

  return (
    <>
      <button
        type="button"
        aria-label="Add a photo"
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-full p-1.5 hover:bg-gray-100"
      >
        <PhotoIcon className="h-7 w-7 text-green-500" />
      </button>

      <input
        hidden
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleChange}
      />
    </>
  );
}
