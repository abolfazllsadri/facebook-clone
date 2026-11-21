import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { deleteComment } from "@/lib/actions/comment";
import { profileHref } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import RelativeTime from "@/components/ui/RelativeTime";
import type { PostComment } from "@/lib/types";

type CommentItemProps = {
  comment: PostComment;
  isOwn: boolean;
  onDeleted: (commentId: string) => void;
};

export default function CommentItem({
  comment,
  isOwn,
  onDeleted,
}: CommentItemProps) {
  const { author } = comment;
  const [isDeleting, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      try {
        const result = await deleteComment(comment.id);

        if (result.success === false) {
          toast.error(result.error);
          return;
        }

        onDeleted(comment.id);
      } catch {
        toast.error("Couldn't delete the comment.");
      }
    });
  }

  return (
    <div className="flex gap-2">
      <div className="shrink-0">
        <Avatar user={author} size="sm" />
      </div>

      <div className="min-w-0">
        <div className="space-y-1 rounded-2xl bg-gray-200/60 px-3 py-2">
          <p className="text-[13px] font-semibold text-gray-900">
            {author ? (
              <Link href={profileHref(author.id)} className="hover:underline">
                {author.name ?? "Unknown user"}
              </Link>
            ) : (
              "Unknown user"
            )}
          </p>

          <p
            dir="auto"
            className="text-xs leading-5 wrap-break-word whitespace-pre-wrap text-gray-900"
          >
            {comment.content}
          </p>
        </div>

        <div className="flex items-center gap-3 px-3 pt-0.5 text-xs text-gray-500">
          <RelativeTime date={comment.createdAt} />

          {isOwn && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="cursor-pointer font-semibold not-disabled:hover:underline disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
