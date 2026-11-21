"use client";

import { useState, useTransition } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import { toast } from "sonner";
import { MAX_COMMENT_LENGTH, validateComment } from "@/lib/validation";
import { createComment } from "@/lib/actions/comment";
import Avatar from "@/components/ui/Avatar";
import Tooltip from "@/components/ui/Tooltip";
import type { PostComment, User } from "@/lib/types";

type CommentFormProps = {
  postId: string;
  currentUser: User;
  onCreated: (comment: PostComment) => void;
};

export default function CommentForm({
  postId,
  currentUser,
  onCreated,
}: CommentFormProps) {
  const [text, setText] = useState("");
  const [isCommenting, startTransition] = useTransition();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const content = text.trim();
    const validationError = validateComment(content);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    startTransition(async () => {
      try {
        const result = await createComment(postId, content);

        if (result.success === false) {
          toast.error(result.error);
          return;
        }

        onCreated(result.comment);
        setText("");
      } catch {
        toast.error("Couldn't post your comment.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="shrink-0">
        <Avatar user={currentUser} size="sm" />
      </div>

      <input
        dir="auto"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={isCommenting}
        maxLength={MAX_COMMENT_LENGTH}
        aria-label="Write a comment"
        placeholder="Write a comment..."
        className="min-h-10 min-w-0 flex-1 rounded-full bg-gray-200/60 px-4 pt-1 text-[15px] transition-colors outline-none placeholder:text-gray-500 focus:bg-gray-200 disabled:opacity-60"
      />

      <Tooltip content="Post comment" position="top">
        <button
          type="submit"
          disabled={isCommenting || !text.trim()}
          className="min-h-10 cursor-pointer rounded-full bg-gray-100 px-3 py-1 text-sm text-blue-600 transition not-disabled:hover:bg-gray-200/80 not-disabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <PaperAirplaneIcon
            className={`size-5 -rotate-45 ${isCommenting ? "text-gray-500" : "text-current"}`}
          />
        </button>
      </Tooltip>
    </form>
  );
}
