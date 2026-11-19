"use client";

import { useEffect, useState } from "react";
import { getComments } from "@/lib/actions/comment";
import CommentForm from "@/components/comments/CommentForm";
import CommentItem from "@/components/comments/CommentItem";
import type { PostComment, User } from "@/lib/types";

type PostCommentsProps = {
  postId: string;
  currentUser: User;
};

export default function CommentSection({
  postId,
  currentUser,
}: PostCommentsProps) {
  // null means "still loading"
  const [comments, setComments] = useState<PostComment[] | null>(null);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // "attempt" changes when the user presses retry
  useEffect(() => {
    let cancelled = false;

    getComments(postId)
      .then((result) => {
        if (cancelled) return;

        if (result.success) setComments(result.comments);
        else setHasError(true);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [postId, attempt]);

  function retry() {
    setHasError(false);
    setAttempt((n) => n + 1);
  }

  const isLoading = comments === null && !hasError;

  return (
    <div className="border-t border-gray-200 px-4 py-3">
      <CommentForm
        postId={postId}
        currentUser={currentUser}
        onCreated={(comment) =>
          setComments((prev) => [comment, ...(prev ?? [])])
        }
      />

      <div className="mt-3 space-y-3">
        {isLoading &&
          [1, 2].map((item) => (
            <div aria-hidden key={item} className="flex gap-2">
              <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-gray-200" />
              <div className="h-12 w-2/3 animate-pulse rounded-2xl bg-gray-200" />
            </div>
          ))}

        {hasError && (
          <div className="py-2 text-center">
            <p className="mb-2 text-sm text-gray-500">
              Couldn&apos;t load comments.
            </p>

            <button
              type="button"
              onClick={retry}
              className="btn-secondary min-h-9 px-4 text-sm"
            >
              Try again
            </button>
          </div>
        )}

        {comments?.length === 0 && (
          <p className="py-2 text-center text-sm text-gray-500">
            No comments yet. Start the conversation.
          </p>
        )}

        {comments?.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            isOwn={comment.userId === currentUser?.id}
            onDeleted={(id) =>
              setComments(
                (comments) =>
                  comments?.filter((comment) => comment.id !== id) ?? null,
              )
            }
          />
        ))}
      </div>
    </div>
  );
}
