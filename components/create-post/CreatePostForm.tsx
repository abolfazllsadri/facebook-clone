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

  const preview = useMemo(
    () => (imageFile ? URL.createObjectURL(imageFile) : null),
    [imageFile],
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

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
            className="my-2 mt-3 inline-block w-full resize-none scrollbar-thin overflow-x-hidden bg-transparent text-2xl placeholder:text-[22px] focus:outline-none"
          />

          {preview && (
            <div className="relative mt-3 flex justify-center">
              <Image
                src={preview}
                width={470}
                height={300}
                alt="Selected image"
                unoptimized
                className="max-h-80 w-auto rounded-lg object-contain"
              />

              <button
                type="button"
                aria-label="Remove image"
                onClick={() => setImageFile(null)}
                className="bg-surface absolute top-3 right-3 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-gray-600 shadow-md transition hover:bg-gray-100"
              >
                <CloseIcon className="h-4.5 w-4.5 stroke-2" />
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
