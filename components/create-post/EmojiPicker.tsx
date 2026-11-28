"use client";

import Tooltip from "@/components/ui/Tooltip";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { FaceSmileIcon as EmojiIcon } from "@heroicons/react/24/outline";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import type { Theme } from "emoji-picker-react";

const EmojiPickerLib = dynamic(() => import("emoji-picker-react"), {
  ssr: false,
});

type EmojiPickerProps = {
  onEmojiSelect: (emoji: string) => void;
};

export default function EmojiPicker({ onEmojiSelect }: EmojiPickerProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Popover className="relative">
      <Tooltip content="Emoji" position="top">
        <PopoverButton
          type="button"
          className="cursor-pointer rounded-full transition active:scale-[0.97]"
        >
          <EmojiIcon className="h-7.5 w-7.5 text-gray-500 hover:text-gray-500/90" />
        </PopoverButton>
      </Tooltip>

      <PopoverPanel anchor="bottom end" className="z-50 mt-2">
        <EmojiPickerLib
          width={350}
          height={320}
          skinTonesDisabled
          previewConfig={{ showPreview: false }}
          onEmojiClick={(emojiData) => onEmojiSelect(emojiData.emoji)}
          theme={(resolvedTheme === "dark" ? "dark" : "light") as Theme}
        />
      </PopoverPanel>
    </Popover>
  );
}
