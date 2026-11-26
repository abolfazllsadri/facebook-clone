"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { deletePost } from "@/actions/post";
import EditPostModal from "@/components/posts/EditPostModal";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  EllipsisHorizontalIcon as DotsIcon,
  TrashIcon,
  PencilIcon,
} from "@heroicons/react/24/outline";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

type PostMenuProps = { postId: string; hasImage: boolean; content: string };

export default function PostMenu({ postId, hasImage, content }: PostMenuProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deletePost(postId).catch(() => null);

      if (!result?.success) {
        toast.error(
          result?.error ?? "Couldn't delete the post. Please try again.",
        );
        setIsDeleteOpen(false);
        return;
      }

      toast.success("Post deleted successfully!");
    });
  }

  return (
    <>
      {isEditOpen && (
        <EditPostModal
          postId={postId}
          initialContent={content}
          hasImage={hasImage}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      <Menu as="div" className="relative inline-block text-left">
        <MenuButton
          aria-label="Post options"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-500 focus:outline-none disabled:opacity-50"
        >
          <DotsIcon className="h-6.5 w-6.5 stroke-2 text-gray-500" />
        </MenuButton>

        <MenuItems
          anchor="bottom end"
          className="bg-surface absolute z-50 w-40 origin-top-right rounded-lg shadow-lg ring-1 ring-black/5 focus:outline-none sm:w-44"
        >
          <MenuItem>
            {({ focus }) => (
              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                className={`flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 transition-colors ${focus ? "bg-blue-50" : ""}`}
              >
                <PencilIcon className="size-4" />
                <span>Edit</span>
              </button>
            )}
          </MenuItem>

          <MenuItem>
            {({ focus }) => (
              <button
                disabled={isPending}
                onClick={() => setIsDeleteOpen(true)}
                className={`flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 transition-colors disabled:cursor-not-allowed disabled:opacity-70 data-focus:bg-red-50 ${focus ? "not-disabled:bg-red-50" : ""}`}
              >
                <TrashIcon className="size-4" />
                <span>{isPending ? "Deleting..." : "Delete post"}</span>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Menu>

      <ConfirmDialog
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Delete this post?"
        description="This also removes its photo, likes and comments. You can't undo it."
        confirmLabel="Delete"
        icon={<TrashIcon className="size-6" />}
        destructive
        pending={isPending}
        onConfirm={handleDelete}
      />
    </>
  );
}
