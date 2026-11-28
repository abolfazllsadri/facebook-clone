"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useTransition } from "react";
import { XMarkIcon as CloseIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

import { createPost } from "@/actions/post";
import { validateImage, validatePostInput } from "@/lib/validation";
import UserInfo from "@/components/ui/UserInfo";
import EmojiPicker from "@/components/create-post/EmojiPicker";
import PostingOverlay from "@/components/create-post/PostingOverlay";
import PhotoButton from "@/components/create-post/PhotoButton";
import type { User } from "@/lib/types";

type CreatePostFormProps = {
  user: User;
  onClose: () => void;
};

export default function CreatePostForm({ user, onClose }: CreatePostFormProps) {
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const previewUrl = useMemo(
    () => (imageFile ? URL.createObjectURL(imageFile) : null),
    [imageFile],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const username = user?.name?.split(" ")[0];

  function handleSelectImage(file: File) {
    const imageError = validateImage(file);

    if (imageError) {
      setError(imageError);
      return;
    }

    setError(null);
    setImageFile(file);
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmed = content.trim();

    // Quick check on the client; the server checks again
    const validationError = validatePostInput(trimmed, imageFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    const formData = new FormData();
    formData.append("content", trimmed);
    if (imageFile) formData.append("image", imageFile);

    startTransition(async () => {
      try {
        const result = await createPost(formData);

        if (result.success === false) {
          setError(result.error);
          return;
        }

        toast.success("Post published");
        onClose();
      } catch {
        setError("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <>
      {isPending && <PostingOverlay />}

      <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="min-h-0 flex-1 scrollbar-thin overflow-y-auto p-4">
          <UserInfo user={user} />

          <textarea
            rows={3}
            autoFocus
            dir="auto"
            data-no-ring
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`What's on your mind, ${username}?`}
            className="my-2 mt-3 inline-block field-sizing-content max-h-48 min-h-28 w-full resize-none overflow-x-hidden bg-transparent text-2xl placeholder:text-[22px] focus:outline-none"
          />

          {previewUrl && (
            <div className="relative mt-3 overflow-hidden rounded-xl bg-gray-100">
              {/* Plain img: a blob URL cannot go through the optimizer */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Selected photo preview"
                className="mx-auto max-h-72 w-auto object-contain"
              />

              <button
                type="button"
                aria-label="Remove photo"
                onClick={() => setImageFile(null)}
                className="bg-surface/90 hover:bg-surface absolute top-2 right-2 z-10 cursor-pointer rounded-full p-1.5 shadow transition-colors"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>
          )}
        </div>

        <footer className="flex shrink-0 flex-col gap-3 p-4">
          <div className="flex items-center gap-1">
            <PhotoButton onSelect={handleSelectImage} />

            <EmojiPicker
              onEmojiSelect={(emoji) => setContent((prev) => prev + emoji)}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={(!content.trim() && !imageFile) || isPending}
          >
            {isPending ? "Posting..." : "Post"}
          </button>
        </footer>
      </form>
    </>
  );
}
