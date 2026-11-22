"use client";

import { useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";
import {
  LinkIcon,
  ChatBubbleOvalLeftIcon as CommentIcon,
} from "@heroicons/react/24/outline";
import { HandThumbUpIcon as LikeIcon } from "@heroicons/react/24/solid";
import { setLike } from "@/lib/actions/like";
import CommentSection from "@/components/posts/CommentSection";
import SaveButton from "@/components/posts/SaveButton";
import type { Post, User } from "@/lib/types";

type PostActionsProps = {
  post: Post;
  currentUser?: User;
};

const buttonClasses =
  "flex min-h-11 flex-1 transition cursor-pointer items-center justify-center gap-2 rounded-sm px-2.5 not-disabled:hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60";

export default function PostActions({ post, currentUser }: PostActionsProps) {
  const { id, likeCount, likedByMe, commentCount } = post;

  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const [optimisticLike, setOptimisticLike] = useOptimistic(
    { liked: likedByMe, count: likeCount },
    (current, liked: boolean) => ({
      liked,
      count: current.count + (liked ? 1 : -1),
    }),
  );

  function handleLike() {
    const next = !optimisticLike.liked;

    startTransition(async () => {
      setOptimisticLike(next);

      try {
        const result = await setLike(id, next);

        if (result.success === false) toast.error(result.error);
      } catch {
        toast.error("Couldn't update your like.");
      }
    });
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/?post=${id}`,
      );

      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link.");
    }
  }

  return (
    <>
      <div className="flex items-stretch">
        <button
          type="button"
          data-ring-inset
          onClick={handleLike}
          disabled={isPending}
          aria-pressed={optimisticLike.liked}
          className={`${buttonClasses} ${optimisticLike.liked ? "text-blue-600" : "text-gray-500"}`}
        >
          <LikeIcon
            className={`h-5.5 w-5.5 shrink-0 stroke-2 transition ${optimisticLike.liked ? "motion-safe:animate-pop fill-blue-600 stroke-transparent" : "fill-transparent stroke-gray-500"}`}
          />

          <span className="truncate text-xs font-semibold">
            {optimisticLike.count > 0 ? optimisticLike.count : "Like"}
          </span>
        </button>

        <button
          type="button"
          data-ring-inset
          aria-expanded={isCommentsOpen}
          onClick={() => setIsCommentsOpen((open) => !open)}
          className={`${buttonClasses} ${isCommentsOpen ? "text-blue-600" : "text-gray-500"}`}
        >
          <CommentIcon className="h-5.5 w-5.5 shrink-0 stroke-2" />

          <span className="truncate text-xs font-semibold">
            {commentCount > 0 ? commentCount : "Comment"}
          </span>
        </button>

        <button
          type="button"
          data-ring-inset
          onClick={handleCopyLink}
          className={`${buttonClasses} text-gray-500`}
        >
          <LinkIcon className="h-5.5 w-5.5 shrink-0 stroke-2" />
          <span className="truncate text-xs font-semibold">Copy link</span>
        </button>

        <SaveButton postId={post.id} saved={post.savedByMe} />
      </div>

      {isCommentsOpen && currentUser && (
        <CommentSection postId={id} currentUser={currentUser} />
      )}
    </>
  );
}
