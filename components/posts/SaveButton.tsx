"use client";

import { useOptimistic, useTransition } from "react";
import { BookmarkIcon as BookmarkOutline } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolid } from "@heroicons/react/24/solid";
import { toast } from "sonner";
import { setSaved } from "@/actions/save";

type SaveButtonProps = {
  postId: string;
  saved: boolean; // real state from the server
};

export default function SaveButton({ postId, saved }: SaveButtonProps) {
  const [isSaving, startTransition] = useTransition();
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(saved);

  function handleSave() {
    const next = !optimisticSaved;

    startTransition(async () => {
      setOptimisticSaved(next);

      const result = await setSaved(postId, next).catch(() => null);

      if (!result?.success)
        toast.error(result?.error ?? "Couldn't update your saved posts.");
    });
  }

  const Icon = optimisticSaved ? BookmarkSolid : BookmarkOutline;

  return (
    <button
      type="button"
      disabled={isSaving}
      onClick={handleSave}
      data-ring-inset
      aria-pressed={optimisticSaved}
      aria-label={optimisticSaved ? "Remove from saved" : "Save post"}
      className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors not-disabled:hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 ${
        optimisticSaved ? "text-blue-600" : "text-gray-500"
      }`}
    >
      <Icon
        aria-hidden
        className="size-5 motion-safe:transition-transform motion-safe:active:scale-90"
      />

      <span className="hidden sm:inline">
        {optimisticSaved ? "Saved" : "Save"}
      </span>
    </button>
  );
}
