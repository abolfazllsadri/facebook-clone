"use client";

import { useState, useTransition } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { toast } from "sonner";
import { updatePost } from "@/actions/post";
import { MAX_CONTENT_LENGTH, validateEditedContent } from "@/lib/validation";
import { focusAtEnd } from "@/lib/utils";

type EditPostModalProps = {
  postId: string;
  initialContent: string;
  hasImage: boolean;
  onClose: () => void;
};

export default function EditPostModal({
  postId,
  initialContent,
  hasImage,
  onClose,
}: EditPostModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [content, setContent] = useState(initialContent);
  const [isPending, startTransition] = useTransition();

  const trimmed = content.trim();
  const unchanged = trimmed === initialContent.trim();

  function handleEdit() {
    const error = validateEditedContent(trimmed, hasImage);

    if (error) return setError(error);

    startTransition(async () => {
      const result = await updatePost(postId, content).catch(() => null);

      if (!result?.success) {
        setError(result?.error ?? "Couldn't save your changes.");
        return;
      }

      toast.success("Post updated");
      onClose();
    });
  }

  return (
    <Dialog
      open
      onClose={isPending ? () => {} : onClose}
      className="relative z-300"
    >
      <div aria-hidden className="fixed inset-0 bg-black/40" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="shadow-box bg-surface motion-safe:animate-fade-up w-full max-w-lg rounded-xl p-4">
          <DialogTitle className="mb-3 text-lg font-semibold text-gray-900">
            Edit post
          </DialogTitle>

          <textarea
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
              setError(null);
            }}
            rows={5}
            dir="auto"
            disabled={isPending}
            ref={focusAtEnd}
            maxLength={MAX_CONTENT_LENGTH}
            className="w-full resize-none rounded-lg border border-gray-200 bg-transparent p-3 text-gray-900"
          />

          <div className="mt-1 flex items-center justify-between text-xs">
            <p role="alert" className="text-red-600">
              {error}
            </p>

            <span className="text-gray-500">
              {content.length}/{MAX_CONTENT_LENGTH}
            </span>
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="btn-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleEdit}
              disabled={isPending || unchanged || !trimmed}
              className="btn-primary"
            >
              {isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
